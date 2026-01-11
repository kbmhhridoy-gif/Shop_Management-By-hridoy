import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getUserFromToken } from '@/lib/auth';

// GET deposits
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let queryText = `
      SELECT d.*, u.name as created_by_name
      FROM deposits d
      LEFT JOIN users u ON d.created_by = u.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (startDate) {
      params.push(startDate);
      queryText += ` AND d.date >= $${params.length}`;
    }

    if (endDate) {
      params.push(endDate);
      queryText += ` AND d.date <= $${params.length}`;
    }

    queryText += ' ORDER BY d.date DESC, d.created_at DESC';

    const result = await query(queryText, params);

    return NextResponse.json({ deposits: result.rows });
  } catch (error) {
    console.error('Get deposits error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create deposit
export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromToken();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { date, amount, method, source, note } = await request.json();

    if (!amount) {
      return NextResponse.json(
        { error: 'Amount is required' },
        { status: 400 }
      );
    }

    const result = await query(
      `INSERT INTO deposits (date, amount, method, source, note, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [date || new Date().toISOString().split('T')[0], amount, method || 'cash', source, note, user.userId]
    );

    return NextResponse.json({ deposit: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error('Create deposit error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
