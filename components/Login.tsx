import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { UserRole } from '../types';
import { Button } from './Button';
import { User, ShieldCheck } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useStore();
  const [activeTab, setActiveTab] = useState<'student' | 'admin'>('student');
  const [hostelId, setHostelId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (activeTab === 'admin') {
      if (password === 'admin') {
        login(UserRole.ADMIN);
      } else {
        setError('Invalid Admin Password (hint: admin)');
      }
    } else {
      const success = login(UserRole.STUDENT, hostelId);
      if (!success) {
        setError('Student ID not found (Try H101, H102...)');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-indigo-600 p-6 text-center">
          <h1 className="text-2xl font-bold text-white">Hostel Extras Mess</h1>
          <p className="text-indigo-200 text-sm mt-1">Manage your cravings</p>
        </div>

        <div className="flex border-b">
          <button
            className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === 'student' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('student')}
          >
            <User size={18} /> Student Login
          </button>
          <button
            className={`flex-1 py-4 text-sm font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === 'admin' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('admin')}
          >
            <ShieldCheck size={18} /> Admin Login
          </button>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {activeTab === 'student' ? (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hostel ID</label>
                <input
                  type="text"
                  value={hostelId}
                  onChange={(e) => setHostelId(e.target.value.toUpperCase())}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g., H101"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="••••••"
                  required
                />
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">
                {error}
              </div>
            )}

            <Button type="submit" fullWidth>
              {activeTab === 'student' ? 'Check My Bill' : 'Access Dashboard'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
