import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    // Total Inventory Summary
    const inventorySummaryResult = await query(
      `SELECT 
        COUNT(*) as total_products,
        COALESCE(SUM(stock_quantity), 0) as total_stock_quantity,
        COALESCE(SUM(stock_quantity * purchase_price), 0) as total_valuation,
        COALESCE(SUM(stock_quantity * selling_price), 0) as potential_revenue,
        COUNT(CASE WHEN stock_quantity <= low_stock_threshold THEN 1 END) as low_stock_count
       FROM products`
    );

    // Inventory by Category
    const categoryResult = await query(
      `SELECT 
        COALESCE(category, 'Uncategorized') as category,
        COUNT(*) as product_count,
        COALESCE(SUM(stock_quantity), 0) as total_stock,
        COALESCE(SUM(stock_quantity * purchase_price), 0) as valuation
       FROM products
       GROUP BY COALESCE(category, 'Uncategorized')
       ORDER BY valuation DESC`
    );

    // Low Stock Products
    const lowStockResult = await query(
      `SELECT 
        id,
        name,
        category,
        stock_quantity,
        low_stock_threshold,
        purchase_price,
        selling_price,
        (stock_quantity * purchase_price) as valuation
       FROM products
       WHERE stock_quantity <= low_stock_threshold
       ORDER BY stock_quantity ASC`
    );

    // Out of Stock Products
    const outOfStockResult = await query(
      `SELECT 
        id,
        name,
        category,
        purchase_price,
        selling_price
       FROM products
       WHERE stock_quantity = 0
       ORDER BY name ASC`
    );

    // Top Valued Products (by purchase price valuation)
    const topValuedResult = await query(
      `SELECT 
        id,
        name,
        category,
        stock_quantity,
        purchase_price,
        selling_price,
        (stock_quantity * purchase_price) as valuation,
        (stock_quantity * selling_price) as potential_revenue
       FROM products
       WHERE stock_quantity > 0
       ORDER BY valuation DESC
       LIMIT 20`
    );

    // Inventory Movement Summary (last 30 days)
    const movementResult = await query(
      `SELECT 
        type,
        COUNT(*) as transaction_count,
        COALESCE(SUM(quantity), 0) as total_quantity,
        COALESCE(SUM(quantity * price), 0) as total_value
       FROM inventory_logs
       WHERE date >= CURRENT_DATE - INTERVAL '30 days'
       GROUP BY type
       ORDER BY type`
    );

    const summary = inventorySummaryResult.rows[0];
    const potentialProfit = parseFloat(summary.potential_revenue) - parseFloat(summary.total_valuation);

    return NextResponse.json({
      summary: {
        totalProducts: parseInt(summary.total_products),
        totalStockQuantity: parseInt(summary.total_stock_quantity),
        totalValuation: parseFloat(summary.total_valuation),
        potentialRevenue: parseFloat(summary.potential_revenue),
        potentialProfit: potentialProfit,
        lowStockCount: parseInt(summary.low_stock_count),
      },
      byCategory: categoryResult.rows.map(row => ({
        category: row.category,
        productCount: parseInt(row.product_count),
        totalStock: parseInt(row.total_stock),
        valuation: parseFloat(row.valuation),
      })),
      lowStock: lowStockResult.rows.map(row => ({
        id: row.id,
        name: row.name,
        category: row.category,
        stockQuantity: parseInt(row.stock_quantity),
        lowStockThreshold: parseInt(row.low_stock_threshold),
        purchasePrice: parseFloat(row.purchase_price),
        sellingPrice: parseFloat(row.selling_price),
        valuation: parseFloat(row.valuation),
      })),
      outOfStock: outOfStockResult.rows.map(row => ({
        id: row.id,
        name: row.name,
        category: row.category,
        purchasePrice: parseFloat(row.purchase_price),
        sellingPrice: parseFloat(row.selling_price),
      })),
      topValued: topValuedResult.rows.map(row => ({
        id: row.id,
        name: row.name,
        category: row.category,
        stockQuantity: parseInt(row.stock_quantity),
        purchasePrice: parseFloat(row.purchase_price),
        sellingPrice: parseFloat(row.selling_price),
        valuation: parseFloat(row.valuation),
        potentialRevenue: parseFloat(row.potential_revenue),
      })),
      movements: movementResult.rows.map(row => ({
        type: row.type,
        transactionCount: parseInt(row.transaction_count),
        totalQuantity: parseInt(row.total_quantity),
        totalValue: parseFloat(row.total_value),
      })),
    });
  } catch (error) {
    console.error('Get inventory report error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
