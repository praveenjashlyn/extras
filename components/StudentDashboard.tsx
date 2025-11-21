import React from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from './Button';
import { Receipt, Clock, ShoppingBag } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { currentUser, getStudentBill, getStudentTransactions, logout } = useStore();

  if (!currentUser || !currentUser.id) return null;

  const totalBill = getStudentBill(currentUser.id);
  const myTransactions = getStudentTransactions(currentUser.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-indigo-600 text-white pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold">
              {currentUser.name?.charAt(0)}
            </div>
            <div>
              <h1 className="text-sm font-medium text-indigo-100">Welcome back,</h1>
              <p className="font-bold">{currentUser.name} ({currentUser.id})</p>
            </div>
          </div>
          <button onClick={logout} className="text-sm bg-indigo-700 hover:bg-indigo-800 px-4 py-2 rounded-lg transition">
            Logout
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bill Card */}
          <div className="md:col-span-1">
             <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 sticky top-6">
               <div className="flex items-center justify-between mb-4">
                 <h2 className="text-gray-500 font-medium">Total Due</h2>
                 <Receipt className="text-indigo-500" />
               </div>
               <div className="text-4xl font-bold text-gray-900 mb-2">
                 ₹{totalBill}
               </div>
               <p className="text-xs text-gray-400">For current month</p>
               
               <div className="mt-6 pt-6 border-t">
                 <h3 className="text-sm font-medium text-gray-900 mb-4">Quick Stats</h3>
                 <div className="space-y-3">
                   <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Items Purchased</span>
                     <span className="font-medium">{myTransactions.reduce((acc, t) => acc + t.quantity, 0)}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Last Purchase</span>
                     <span className="font-medium">
                       {myTransactions.length > 0 
                         ? new Date(myTransactions[0].date).toLocaleDateString() 
                         : '-'}
                     </span>
                   </div>
                 </div>
               </div>
             </div>
          </div>

          {/* History List */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              <div className="p-6 border-b flex items-center gap-2">
                <Clock size={20} className="text-gray-400" />
                <h2 className="font-bold text-gray-900">Purchase History</h2>
              </div>
              
              {myTransactions.length === 0 ? (
                <div className="p-12 text-center text-gray-400 flex flex-col items-center">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p>No extras purchased yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {myTransactions.map((t) => (
                    <div key={t.id} className="p-6 hover:bg-gray-50 transition flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                           {t.quantity}x
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{t.itemName}</h3>
                          <p className="text-xs text-gray-500">
                            {new Date(t.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {new Date(t.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{t.totalCost}</p>
                        <p className="text-xs text-gray-400">₹{t.itemPrice} / unit</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
