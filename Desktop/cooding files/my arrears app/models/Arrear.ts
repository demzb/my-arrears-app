export interface Arrear {
  id: string;
  debtor_name: string;
  amount: number;
  due_date: string;
  status: 'pending' | 'paid' | 'overdue';
  description?: string;
  recorded_by: string; // user id
  created_at: string;
  updated_at: string;
}