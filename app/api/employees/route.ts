import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

// GET employees
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'active';

    let queryText = 'SELECT * FROM employees WHERE 1=1';
    const params: any[] = [];

    if (status && status !== 'all') {
      params.push(status);
      queryText += ` AND status = $${params.length}`;
    }

    queryText += ' ORDER BY name ASC';

    const result = await query(queryText, params);

    return NextResponse.json({ employees: result.rows });
  } catch (error) {
    console.error('Get employees error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create employee
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromToken();
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { name, role, salary, phone, email, join_date } = await request.json();

    if (!name || !salary) {
      return NextResponse.json(
        { error: 'Name and salary are required' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO employees (name, role, salary, phone, email, join_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, role, salary, phone, email, join_date || new Date().toISOString().split('T')[0]]
    );

    return NextResponse.json({ employee: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('Create employee error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
