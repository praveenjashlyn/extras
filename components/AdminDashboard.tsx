import React, { useState, useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from './Button';
import { analyzeInventory } from '../services/geminiService';
import { Plus, Minus, TrendingUp, AlertCircle, Package, History, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const AdminDashboard: React.FC = () => {
  const { items, students, addStock, issueItem, transactions, logout } = useStore();
  const [view, setView] = useState<'inventory' | 'issue' | 'history'>('inventory');
  const [issueForm, setIssueForm] = useState({ studentId: '', itemId: '', quantity: 1 });
  const [successMsg, setSuccessMsg] = useState('');
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const handleGenerateInsights = useCallback(async () => {
    setLoadingAi(true);
    const result = await analyzeInventory(items, transactions);
    setAiInsight(result);
    setLoadingAi(false);
  }, [items, transactions]);

  const handleIssueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await issueItem(issueForm.studentId, issueForm.itemId, issueForm.quantity);
      setSuccessMsg(`Successfully issued to ${issueForm.studentId}`);
      setIssueForm({ ...issueForm, quantity: 1 }); // Reset qty only
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const lowStockItems = items.filter(i => i.quantity < 20);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Package className="text-indigo-600" /> Admin Dashboard
          </h1>
          <div className="flex gap-4">
            <Button onClick={logout} variant="secondary" className="text-sm">Logout</Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                <Package size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Items Types</p>
                <p className="text-2xl font-bold text-gray-900">{items.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-100 text-red-600 rounded-lg">
                <AlertCircle size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Low Stock Alert</p>
                <p className="text-2xl font-bold text-gray-900">{lowStockItems.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Transactions</p>
                <p className="text-2xl font-bold text-gray-900">{transactions.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights Section */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <Sparkles size={20} /> Gemini Smart Inventory
              </h2>
              <p className="text-indigo-100 text-sm mt-1">Get real-time insights on consumption trends and stock needs.</p>
            </div>
            <button 
              onClick={handleGenerateInsights} 
              disabled={loadingAi}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition backdrop-blur-sm"
            >
              {loadingAi ? 'Analyzing...' : 'Generate Report'}
            </button>
          </div>
          {aiInsight && (
            <div className="mt-4 bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10">
               <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{aiInsight}</pre>
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b mb-6">
          <button
            onClick={() => setView('inventory')}
            className={`pb-4 px-6 text-sm font-medium transition-colors ${view === 'inventory' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Inventory & Stock
          </button>
          <button
            onClick={() => setView('issue')}
            className={`pb-4 px-6 text-sm font-medium transition-colors ${view === 'issue' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Issue Extras (Outgoing)
          </button>
           <button
            onClick={() => setView('history')}
            className={`pb-4 px-6 text-sm font-medium transition-colors ${view === 'history' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Transaction History
          </button>
        </div>

        {/* View Content */}
        {view === 'inventory' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b">
              <h3 className="text-lg font-medium">Current Stock Levels</h3>
            </div>
            
            {/* Chart */}
            <div className="h-64 w-full p-4 bg-gray-50 border-b">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={items}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="quantity" fill="#6366f1" name="Stock Qty" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-900 font-medium border-b">
                  <tr>
                    <th className="px-6 py-3">Item Name</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Stock</th>
                    <th className="px-6 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {items.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-3">
                         <img src={item.image} alt="" className="w-8 h-8 rounded bg-gray-200 object-cover" />
                         {item.name}
                      </td>
                      <td className="px-6 py-4">{item.category}</td>
                      <td className="px-6 py-4">₹{item.price}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.quantity < 15 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                          {item.quantity}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => addStock(item.id, 10)}
                          className="text-indigo-600 hover:text-indigo-900 font-medium text-xs border border-indigo-200 px-3 py-1 rounded hover:bg-indigo-50"
                        >
                          + Add 10 Stock
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === 'issue' && (
          <div className="max-w-2xl mx-auto">
             <div className="bg-white rounded-xl shadow-md overflow-hidden">
               <div className="bg-gray-900 p-6">
                 <h3 className="text-lg font-bold text-white">Issue Item to Student</h3>
                 <p className="text-gray-400 text-sm">Record a new outgoing transaction</p>
               </div>
               
               <div className="p-8">
                 <form onSubmit={handleIssueSubmit} className="space-y-6">
                   {successMsg && (
                     <div className="bg-green-50 text-green-700 p-4 rounded-lg flex items-center gap-2">
                       <span className="text-xl">✓</span> {successMsg}
                     </div>
                   )}
                   
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Select Student</label>
                     <select 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                        value={issueForm.studentId}
                        onChange={e => setIssueForm({...issueForm, studentId: e.target.value})}
                      >
                        <option value="">-- Choose Student --</option>
                        {students.map(s => (
                          <option key={s.id} value={s.id}>{s.id} - {s.name} ({s.roomNumber})</option>
                        ))}
                      </select>
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Select Item</label>
                     <select 
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                        value={issueForm.itemId}
                        onChange={e => setIssueForm({...issueForm, itemId: e.target.value})}
                      >
                        <option value="">-- Choose Item --</option>
                        {items.map(i => (
                          <option key={i.id} value={i.id} disabled={i.quantity === 0}>
                            {i.name} (Qty: {i.quantity}) - ₹{i.price}
                          </option>
                        ))}
                      </select>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                      <div className="flex items-center border border-gray-300 rounded-lg w-32">
                        <button 
                          type="button"
                          className="px-3 py-3 text-gray-600 hover:bg-gray-100 border-r"
                          onClick={() => setIssueForm(prev => ({...prev, quantity: Math.max(1, prev.quantity - 1)}))}
                        >
                          <Minus size={16} />
                        </button>
                        <input 
                          type="number" 
                          min="1"
                          className="w-full text-center focus:outline-none p-2"
                          value={issueForm.quantity}
                          onChange={e => setIssueForm(prev => ({...prev, quantity: parseInt(e.target.value) || 1}))}
                        />
                         <button 
                          type="button"
                          className="px-3 py-3 text-gray-600 hover:bg-gray-100 border-l"
                          onClick={() => setIssueForm(prev => ({...prev, quantity: prev.quantity + 1}))}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                   </div>

                   <Button type="submit" fullWidth disabled={!issueForm.studentId || !issueForm.itemId}>
                     Confirm Transaction
                   </Button>
                 </form>
               </div>
             </div>
          </div>
        )}

        {view === 'history' && (
           <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-900 font-medium border-b">
                <tr>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Student ID</th>
                  <th className="px-6 py-3">Item</th>
                  <th className="px-6 py-3">Qty</th>
                  <th className="px-6 py-3">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {transactions.length === 0 ? (
                  <tr><td colSpan={5} className="p-8 text-center text-gray-400">No transactions yet</td></tr>
                ) : (
                  transactions.map(t => (
                    <tr key={t.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{new Date(t.date).toLocaleDateString()} {new Date(t.date).toLocaleTimeString()}</td>
                      <td className="px-6 py-4 font-medium text-indigo-600">{t.studentId}</td>
                      <td className="px-6 py-4">{t.itemName}</td>
                      <td className="px-6 py-4">{t.quantity}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">₹{t.totalCost}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
           </div>
        )}
      </main>
    </div>
  );
};
