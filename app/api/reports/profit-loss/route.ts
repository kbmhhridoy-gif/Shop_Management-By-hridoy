import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const month = searchParams.get('month') || new Date().toISOString().slice(0, 7);
    
    const [year, monthNum] = month.split('-');
    const startDate = `${year}-${monthNum}-01`;
    // Get last day of the month (monthNum is 1-indexed, Date months are 0-indexed)
    const endDate = new Date(parseInt(year), parseInt(monthNum), 0).toISOString().split('T')[0];

    // Revenue
    const salesResult = await query(
      'SELECT COALESCE(SUM(total_amount), 0) as total, COUNT(*) as count FROM sales WHERE date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    const depositsResult = await query(
      'SELECT COALESCE(SUM(amount), 0) as total, COUNT(*) as count FROM deposits WHERE date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    // Expenses
    const inventoryPurchaseResult = await query(
      `SELECT COALESCE(SUM(quantity * price), 0) as total, COUNT(*) as count 
       FROM inventory_logs 
       WHERE type = 'IN' AND date BETWEEN $1 AND $2`,
      [startDate, endDate]
    );

    const salaryResult = await query(
      'SELECT COALESCE(SUM(amount), 0) as total, COUNT(*) as count FROM salary_payments WHERE payment_date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    const expensesResult = await query(
      'SELECT category, COALESCE(SUM(amount), 0) as total, COUNT(*) as count FROM expenses WHERE date BETWEEN $1 AND $2 GROUP BY category',
      [startDate, endDate]
    );

    const totalExpensesResult = await query(
      'SELECT COALESCE(SUM(amount), 0) as total FROM expenses WHERE date BETWEEN $1 AND $2',
      [startDate, endDate]
    );

    // Calculate totals
    const totalRevenue = parseFloat(salesResult.rows[0].total) + parseFloat(depositsResult.rows[0].total);
    const totalCosts = parseFloat(inventoryPurchaseResult.rows[0].total) + 
                      parseFloat(salaryResult.rows[0].total) + 
                      parseFloat(totalExpensesResult.rows[0].total);
    const profit = totalRevenue - totalCosts;
    const profitMargin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;

    return NextResponse.json({
      month,
      revenue: {
        sales: {
          amount: parseFloat(salesResult.rows[0].total),
          count: parseInt(salesResult.rows[0].count),
        },
        deposits: {
          amount: parseFloat(depositsResult.rows[0].total),
          count: parseInt(depositsResult.rows[0].count),
        },
        total: totalRevenue,
      },
      costs: {
        inventoryPurchase: {
          amount: parseFloat(inventoryPurchaseResult.rows[0].total),
          count: parseInt(inventoryPurchaseResult.rows[0].count),
        },
        salaries: {
          amount: parseFloat(salaryResult.rows[0].total),
          count: parseInt(salaryResult.rows[0].count),
        },
        otherExpenses: expensesResult.rows.map(row => ({
          category: row.category,
          amount: parseFloat(row.total),
          count: parseInt(row.count),
        })),
        otherExpensesTotal: parseFloat(totalExpensesResult.rows[0].total),
        total: totalCosts,
      },
      profit: {
        amount: profit,
        margin: profitMargin,
      },
    });
  } catch (error) {
    console.error('Get profit/loss report error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
