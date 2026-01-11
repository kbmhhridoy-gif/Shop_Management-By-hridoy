import { NextRequest, NextResponse } from 'next/server';
import { query, getClient } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

// GET sales
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = (page - 1) * limit;

    let queryText = `
      SELECT s.*, u.name as created_by_name,
        (SELECT COUNT(*) FROM sale_items WHERE sale_id = s.id) as item_count
      FROM sales s
      LEFT JOIN users u ON s.created_by = u.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (startDate) {
      params.push(startDate);
      queryText += ` AND s.date >= $${params.length}`;
    }

    if (endDate) {
      params.push(endDate);
      queryText += ` AND s.date <= $${params.length}`;
    }

    // Count total
    const countResult = await query(
      queryText.replace('s.*, u.name as created_by_name, (SELECT COUNT(*) FROM sale_items WHERE sale_id = s.id) as item_count', 'COUNT(*)'),
      params
    );
    const total = parseInt(countResult.rows[0].count);

    // Get paginated results
    queryText += ` ORDER BY s.date DESC, s.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await query(queryText, params);

    return NextResponse.json({
      sales: result.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get sales error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create sale
export async function POST(request: NextRequest) {
  const client = await getClient();
  
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { date, payment_method, customer_name, items } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'At least one item is required' },
        { status: 400 }
      );
    }

    await client.query('BEGIN');

    // Calculate total
    let totalAmount = 0;
    for (const item of items) {
      totalAmount += item.quantity * item.price;
    }

    // Create sale
    const saleResult = await client.query(
      `INSERT INTO sales (date, total_amount, payment_method, customer_name, created_by)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [date || new Date().toISOString().split('T')[0], totalAmount, payment_method || 'cash', customer_name, user.userId]
    );

    const saleId = saleResult.rows[0].id;

    // Create sale items and update stock
    for (const item of items) {
      // Check stock availability
      const stockCheck = await client.query(
        'SELECT stock_quantity FROM products WHERE id = $1',
        [item.product_id]
      );

      if (stockCheck.rows.length === 0) {
        throw new Error(`Product ${item.product_id} not found`);
      }

      if (stockCheck.rows[0].stock_quantity < item.quantity) {
        throw new Error(`Insufficient stock for product ${item.product_id}`);
      }

      // Create sale item
      await client.query(
        `INSERT INTO sale_items (sale_id, product_id, quantity, price, total)
         VALUES ($1, $2, $3, $4, $5)`,
        [saleId, item.product_id, item.quantity, item.price, item.quantity * item.price]
      );

      // Update product stock
      await client.query(
        `UPDATE products 
         SET stock_quantity = stock_quantity - $1, updated_at = CURRENT_TIMESTAMP
         WHERE id = $2`,
        [item.quantity, item.product_id]
      );

      // Create inventory log
      await client.query(
        `INSERT INTO inventory_logs (product_id, type, quantity, price, note, created_by)
         VALUES ($1, 'OUT', $2, $3, $4, $5)`,
        [item.product_id, item.quantity, item.price, `Sale #${saleId}`, user.userId]
      );
    }

    await client.query('COMMIT');
    
    // Get complete sale with items using the same client
    const completeSale = await client.query(
      `SELECT s.*, 
        json_agg(json_build_object(
          'id', si.id,
          'product_id', si.product_id,
          'product_name', p.name,
          'quantity', si.quantity,
          'price', si.price,
          'total', si.total
        )) as items
       FROM sales s
       LEFT JOIN sale_items si ON si.sale_id = s.id
       LEFT JOIN products p ON si.product_id = p.id
       WHERE s.id = $1
       GROUP BY s.id`,
      [saleId]
    );

    return NextResponse.json({ sale: completeSale.rows[0] }, { status: 201 });
  } catch (error: any) {
    await client.query('ROLLBACK').catch(() => {}); // Ignore rollback errors
    console.error('Create sale error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  } finally {
    client.release();
  }
}
