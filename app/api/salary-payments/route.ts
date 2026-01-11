import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

// GET salary payments
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const employeeId = searchParams.get('employeeId');
    const month = searchParams.get('month');

    let queryText = `
      SELECT sp.*, e.name as employee_name, e.role as employee_role
      FROM salary_payments sp
      LEFT JOIN employees e ON sp.employee_id = e.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (employeeId) {
      params.push(employeeId);
      queryText += ` AND sp.employee_id = $${params.length}`;
    }

    if (month) {
      params.push(month);
      queryText += ` AND sp.month = $${params.length}`;
    }

    queryText += ' ORDER BY sp.payment_date DESC, sp.created_at DESC';

    const result = await query(queryText, params);

    return NextResponse.json({ payments: result.rows });
  } catch (error) {
    console.error('Get salary payments error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create salary payment
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromToken();
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { employee_id, month, amount, payment_date, note } = await request.json();

    if (!employee_id || !month || !amount) {
      return NextResponse.json(
        { error: 'Employee ID, month, and amount are required' },
        { status: 400 }
      );
    }

    // Check if payment already exists for this employee and month
    const existingPayment = await query(
      'SELECT id FROM salary_payments WHERE employee_id = $1 AND month = $2',
      [employee_id, month]
    );

    if (existingPayment.rows.length > 0) {
      return NextResponse.json(
        { error: 'Payment for this employee and month already exists' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO salary_payments (employee_id, month, amount, payment_date, note, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [employee_id, month, amount, payment_date || new Date().toISOString().split('T')[0], note, user.userId]
    );

    return NextResponse.json({ payment: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('Create salary payment error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
