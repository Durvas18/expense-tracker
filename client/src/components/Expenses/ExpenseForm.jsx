import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { X } from 'lucide-react';

const ExpenseForm = ({ onClose, onRefresh, expenseToEdit }) => {
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Other',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        note: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Salary', 'Investment', 'Other'];

    useEffect(() => {
        if (expenseToEdit) {
            setFormData({
                title: expenseToEdit.title,
                amount: expenseToEdit.amount,
                category: expenseToEdit.category,
                type: expenseToEdit.type,
                // postgres returns date as string, format for input type="date"
                date: new Date(expenseToEdit.date).toISOString().split('T')[0],
                note: expenseToEdit.note || ''
            });
        }
    }, [expenseToEdit]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!formData.title || !formData.amount || !formData.category || !formData.type || !formData.date) {
            setError('Please fill in all required fields.');
            return;
        }

        setLoading(true);
        try {
            if (expenseToEdit) {
                await api.put(`/api/expenses/${expenseToEdit.id}`, formData);
            } else {
                await api.post('/api/expenses', formData);
            }
            onRefresh();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save transaction.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-darkCard w-full max-w-lg rounded-2xl shadow-2xl border border-slate-700 overflow-hidden scale-in duration-200">
                <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-slate-900/50">
                    <h2 className="text-xl font-semibold text-white">
                        {expenseToEdit ? 'Edit Transaction' : 'New Transaction'}
                    </h2>
                    <button 
                        onClick={onClose}
                        className="text-slate-400 hover:text-white hover:bg-slate-800 rounded-full p-1 transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6">
                    {error && <div className="bg-red-500/10 text-red-500 p-3 rounded-lg mb-4 text-sm">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="flex gap-4 p-1 bg-slate-800 rounded-xl mb-4">
                            <button
                                type="button"
                                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                                    formData.type === 'expense' 
                                    ? 'bg-rose-500 text-white shadow-md' 
                                    : 'text-slate-400 hover:text-white'
                                }`}
                                onClick={() => setFormData({ ...formData, type: 'expense' })}
                            >
                                Expense
                            </button>
                            <button
                                type="button"
                                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                                    formData.type === 'income' 
                                    ? 'bg-emerald-500 text-white shadow-md' 
                                    : 'text-slate-400 hover:text-white'
                                }`}
                                onClick={() => setFormData({ ...formData, type: 'income' })}
                            >
                                Income
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1 md:col-span-2">
                                <label className="text-sm font-medium text-slate-400">Title <span className="text-rose-500">*</span></label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                    placeholder="e.g. Groceries"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-400">Amount <span className="text-rose-500">*</span></label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <span className="text-slate-500">₹</span>
                                    </div>
                                    <input
                                        type="number"
                                        name="amount"
                                        step="0.01"
                                        min="0"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-8 pr-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-400">Date <span className="text-rose-500">*</span></label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                />
                            </div>

                            <div className="space-y-1 md:col-span-2">
                                <label className="text-sm font-medium text-slate-400">Category <span className="text-rose-500">*</span></label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1 md:col-span-2">
                                <label className="text-sm font-medium text-slate-400">Note (Optional)</label>
                                <textarea
                                    name="note"
                                    value={formData.note}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                                    placeholder="Add details about this transaction..."
                                ></textarea>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-4 border-t border-slate-800 mt-6">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-4 py-2.5 bg-transparent border border-slate-600 text-slate-300 hover:bg-slate-800 rounded-xl font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 px-4 py-2.5 bg-primary hover:bg-primaryHover text-white rounded-xl font-medium shadow-lg hover:shadow-primary/25 transition-all focus:ring-4 focus:ring-primary/50 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Saving...' : 'Save Transaction'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ExpenseForm;
