import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '../../../lib/supabase';
import type { Arrear } from '../../../models/Arrear';

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const debtor_name = searchParams.get('debtorName');

  let query = supabase.from('arrears').select('*, users(name)');

  if (status) {
    query = query.eq('status', status);
  }
  if (debtor_name) {
    query = query.ilike('debtor_name', `%${debtor_name}%`);
  }

  const { data: arrears, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(arrears);
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { debtorName, amount, dueDate, description } = await request.json();

  if (!debtorName || !amount || !dueDate) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const { data, error } = await supabase
    .from('arrears')
    .insert({
      debtor_name: debtorName,
      amount,
      due_date: dueDate,
      description,
      recorded_by: user.id,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}