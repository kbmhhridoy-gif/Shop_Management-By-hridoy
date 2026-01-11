import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate') || new Date(new Date().setDate(1)).toISOString().split('T')[0];
    const endDate = searchParams.get('endDate') || new Date().toISOString().split('T')[0];

    // Total Sales
    const salesResult = await query(
      'SELECT COALESCE(SUM(total_amount), 0) as total FROM sales WHERE date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    // Total Deposits
    const depositsResult = await query(
      'SELECT COALESCE(SUM(amount), 0) as total FROM deposits WHERE date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    // Total Expenses (including inventory purchases)
    const expensesResult = await query(
      'SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    // Inventory Purchase Cost (IN transactions)
    const inventoryCostResult = await query(
      `SELECT COALESCE(SUM(quantity * price), 0) as total 
       FROM inventory_logs 
       WHERE type = 'IN' AND date BETWEEN $1 AND $2`,
      [startDate, endDate]
    );

    // Salary Payments
    const salaryResult = await query(
      `SELECT COALESCE(SUM(amount), 0) as total 
       FROM salary_payments 
       WHERE payment_date BETWEEN $1 AND $2`,
      [startDate, endDate]
    );

    // Total Inventory Value
    const inventoryValueResult = await query(
      'SELECT COALESCE(SUM(stock_quantity * purchase_price), 0) as total FROM products'
    );

    // Low Stock Products
    const lowStockResult = await query(
      'SELECT COUNT(*) as count FROM products WHERE stock_quantity <= low_stock_threshold'
    );

    // Daily Sales Chart Data (last 30 days)
    const dailySalesResult = await query(
      `SELECT date, COALESCE(SUM(total_amount), 0) as total
       FROM sales
       WHERE date >= CURRENT_DATE - INTERVAL '30 days'
       GROUP BY date
       ORDER BY date DESC
       LIMIT 30`
    );

    // Top Selling Products (current month)
    const topProductsResult = await query(
      `SELECT p.name, p.category, SUM(si.quantity) as total_quantity, SUM(si.total) as total_sales
       FROM sale_items si
       JOIN products p ON si.product_id = p.id
       JOIN sales s ON si.sale_id = s.id
       WHERE s.date >= DATE_TRUNC('month', CURRENT_DATE)
       GROUP BY p.id, p.name, p.category
       ORDER BY total_sales DESC
       LIMIT 10`
    );

    const totalRevenue = parseFloat(salesResult.rows[0].total) + parseFloat(depositsResult.rows[0].total);
    const totalExpenses = parseFloat(expensesResult.rows[0].total) + 
                         parseFloat(inventoryCostResult.rows[0].total) + 
                         parseFloat(salaryResult.rows[0].total);
    const profit = totalRevenue - totalExpenses;

    return NextResponse.json({
      summary: {
        totalSales: parseFloat(salesResult.rows[0].total),
        totalDeposits: parseFloat(depositsResult.rows[0].total),
        totalExpenses: parseFloat(expensesResult.rows[0].total),
        inventoryCost: parseFloat(inventoryCostResult.rows[0].total),
        salaryPayments: parseFloat(salaryResult.rows[0].total),
        totalRevenue,
        totalCosts: totalExpenses,
        profit,
        inventoryValue: parseFloat(inventoryValueResult.rows[0].total),
        lowStockCount: parseInt(lowStockResult.rows[0].count),
      },
      dailySales: dailySalesResult.rows,
      topProducts: topProductsResult.rows,
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
