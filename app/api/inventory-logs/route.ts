import { NextRequest, NextResponse } from 'next/server';
import { query, getClient } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

// GET inventory logs
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = (page - 1) * limit;

    let queryText = `
      SELECT il.*, p.name as product_name, u.name as created_by_name
      FROM inventory_logs il
      LEFT JOIN products p ON il.product_id = p.id
      LEFT JOIN users u ON il.created_by = u.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (productId) {
      params.push(productId);
      queryText += ` AND il.product_id = $${params.length}`;
    }

    // Count total
    const countResult = await query(
      queryText.replace('il.*, p.name as product_name, u.name as created_by_name', 'COUNT(*)'),
      params
    );
    const total = parseInt(countResult.rows[0].count);

    // Get paginated results
    queryText += ` ORDER BY il.date DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await query(queryText, params);

    return NextResponse.json({
      logs: result.rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get inventory logs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create inventory log (stock IN/OUT)
export async function POST(request: NextRequest) {
  const client = await getClient();
  
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { product_id, type, quantity, price, note } = await request.json();

    if (!product_id || !type || !quantity || !price) {
      return NextResponse.json(
        { error: 'Product ID, type, quantity, and price are required' },
        { status: 400 }
      );
    }

    if (!['IN', 'OUT'].includes(type)) {
      return NextResponse.json(
        { error: 'Type must be IN or OUT' },
        { status: 400 }
      );
    }

    await client.query('BEGIN');

    // Create log
    const logResult = await client.query(
      `INSERT INTO inventory_logs (product_id, type, quantity, price, note, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [product_id, type, quantity, price, note, user.userId]
    );

    // Update product stock
    const stockChange = type === 'IN' ? quantity : -quantity;
    await client.query(
      `UPDATE products 
       SET stock_quantity = stock_quantity + $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2`,
      [stockChange, product_id]
    );

    await client.query('COMMIT');

    return NextResponse.json({ log: logResult.rows[0] }, { status: 201 });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Create inventory log error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  } finally {
    client.release();
  }
}
