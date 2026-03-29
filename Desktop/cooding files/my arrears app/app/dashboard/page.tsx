'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../../lib/supabase-client';
import Link from 'next/link';
import type { Arrear } from '../../models/Arrear';

export default function Dashboard() {
  const [arrears, setArrears] = useState<Arrear[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const { data: { user: authUser }, error } = await supabase.auth.getUser();
      if (error || !authUser) {
        router.push('/login');
        return;
      }
      setUser(authUser);
      fetchArrears();
    };

    checkAuth();
  }, [router]);

  const fetchArrears = async () => {
    const response = await fetch('/api/arrears');
    if (response.ok) {
      const data = await response.json();
      setArrears(data || []);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Arrears Dashboard</h1>
            <div className="flex space-x-4">
              <Link href="/arrears/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add Arrear
              </Link>
              <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {arrears.length === 0 ? (
            <div className="bg-white shadow rounded-lg p-6 text-center">
              <p className="text-gray-500">No arrears found. Start by adding a new one.</p>
            </div>
          ) : (
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {arrears.map((arrear) => (
                  <li key={arrear.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{arrear.debtor_name}</p>
                          <p className="text-sm text-gray-500">Amount: ${arrear.amount}</p>
                          <p className="text-sm text-gray-500">Due: {new Date(arrear.due_date).toLocaleDateString()}</p>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            arrear.status === 'paid' ? 'bg-green-100 text-green-800' :
                            arrear.status === 'overdue' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {arrear.status}
                          </span>
                        </div>
                        <div className="flex space-x-2">
                          <Link href={`/arrears/${arrear.id}/edit`} className="text-blue-600 hover:text-blue-900">
                            Edit
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}