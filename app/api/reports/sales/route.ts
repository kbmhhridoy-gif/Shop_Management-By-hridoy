import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate') || new Date(new Date().setDate(1)).toISOString().split('T')[0];
    const endDate = searchParams.get('endDate') || new Date().toISOString().split('T')[0];

    // Total Sales Summary
    const salesSummaryResult = await query(
      `SELECT 
        COUNT(*) as total_transactions,
        COALESCE(SUM(total_amount), 0) as total_revenue,
        COALESCE(AVG(total_amount), 0) as average_sale,
        COALESCE(MAX(total_amount), 0) as max_sale,
        COALESCE(MIN(total_amount), 0) as min_sale
       FROM sales 
       WHERE date BETWEEN $1 AND $2`,
      [startDate, endDate]
    );

    // Sales by Payment Method
    const paymentMethodResult = await query(
      `SELECT 
        payment_method,
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
       FROM sales 
       WHERE date BETWEEN $1 AND $2
       GROUP BY payment_method
       ORDER BY total DESC`,
      [startDate, endDate]
    );

    // Daily Sales Breakdown
    const dailySalesResult = await query(
      `SELECT 
        date,
        COUNT(*) as transaction_count,
        COALESCE(SUM(total_amount), 0) as total_amount
       FROM sales 
       WHERE date BETWEEN $1 AND $2
       GROUP BY date
       ORDER BY date DESC`,
      [startDate, endDate]
    );

    // Top Selling Products
    const topProductsResult = await query(
      `SELECT 
        p.id,
        p.name,
        p.category,
        SUM(si.quantity) as total_quantity_sold,
        SUM(si.total) as total_revenue,
        COUNT(DISTINCT si.sale_id) as sale_count
       FROM sale_items si
       JOIN products p ON si.product_id = p.id
       JOIN sales s ON si.sale_id = s.id
       WHERE s.date BETWEEN $1 AND $2
       GROUP BY p.id, p.name, p.category
       ORDER BY total_revenue DESC
       LIMIT 20`,
      [startDate, endDate]
    );

    // Sales by Customer (if customer_name is provided)
    const customerSalesResult = await query(
      `SELECT 
        COALESCE(customer_name, 'Walk-in') as customer_type,
        COUNT(*) as count,
        COALESCE(SUM(total_amount), 0) as total
       FROM sales 
       WHERE date BETWEEN $1 AND $2
       GROUP BY COALESCE(customer_name, 'Walk-in')
       ORDER BY total DESC`,
      [startDate, endDate]
    );

    const summary = salesSummaryResult.rows[0];

    return NextResponse.json({
      period: {
        startDate,
        endDate,
      },
      summary: {
        totalTransactions: parseInt(summary.total_transactions),
        totalRevenue: parseFloat(summary.total_revenue),
        averageSale: parseFloat(summary.average_sale),
        maxSale: parseFloat(summary.max_sale),
        minSale: parseFloat(summary.min_sale),
      },
      byPaymentMethod: paymentMethodResult.rows.map(row => ({
        method: row.payment_method,
        count: parseInt(row.count),
        total: parseFloat(row.total),
      })),
      dailySales: dailySalesResult.rows.map(row => ({
        date: row.date,
        transactionCount: parseInt(row.transaction_count),
        totalAmount: parseFloat(row.total_amount),
      })),
      topProducts: topProductsResult.rows.map(row => ({
        id: row.id,
        name: row.name,
        category: row.category,
        totalQuantitySold: parseInt(row.total_quantity_sold),
        totalRevenue: parseFloat(row.total_revenue),
        saleCount: parseInt(row.sale_count),
      })),
      byCustomer: customerSalesResult.rows.map(row => ({
        customerType: row.customer_type,
        count: parseInt(row.count),
        total: parseFloat(row.total),
      })),
    });
  } catch (error) {
    console.error('Get sales report error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
