import { supabase } from './supabase';

const PAGE_SIZE = 1000;

export async function fetchAllTransactions(
  applyFilters?: (query: any) => any
) {
  const allTransactions: any[] = [];
  let from = 0;

  while (true) {
    let query = supabase
      .from('transactions')
      .select('*')
      .order('transaction_date', { ascending: false })
      .order('id', { ascending: false });

    if (applyFilters) {
      query = applyFilters(query);
    }

    const { data, error } = await query.range(
      from,
      from + PAGE_SIZE - 1
    );

    if (error) {
      throw error;
    }

    const page = data || [];

    allTransactions.push(...page);

    if (page.length < PAGE_SIZE) {
      break;
    }

    from += PAGE_SIZE;
  }

  return allTransactions;
}
