import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ExpenseCard from '../components/Expenses/ExpenseCard';
import ExpenseForm from '../components/Expenses/ExpenseForm';
import { Plus, Filter } from 'lucide-react';

const ExpensesPage = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);

    // Filters
    const [filterType, setFilterType] = useState('all');
    const [filterCategory, setFilterCategory] = useState('all');

    const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Health', 'Salary', 'Investment', 'Other'];

    useEffect(() => {
        fetchExpenses();
    }, []);

    const fetchExpenses = async () => {
        try {
            const res = await api.get('/api/expenses');
            setExpenses(res.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch expenses.');
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingExpense(null);
        setIsFormOpen(true);
    };

    const handleEdit = (expense) => {
        setEditingExpense(expense);
        setIsFormOpen(true);
    };

    const closeForm = () => {
        setIsFormOpen(false);
        setEditingExpense(null);
    };

    // Filter Logic
    const filteredExpenses = expenses.filter(exp => {
        if (filterType !== 'all' && exp.type !== filterType) return false;
        if (filterCategory !== 'all' && exp.category !== filterCategory) return false;
        return true;
    });

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Transactions</h1>
                    <p className="text-slate-400 mt-1">Manage all your incomes and expenses.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="flex items-center gap-2 bg-primary hover:bg-primaryHover text-white px-5 py-2.5 rounded-xl transition-all shadow-lg hover:shadow-primary/25 font-medium whitespace-nowrap"
                >
                    <Plus size={20} /> Add New
                </button>
            </div>

            {/* Filters */}
            <div className="bg-darkCard p-4 rounded-xl border border-slate-800 flex flex-wrap items-center gap-4 shadow-sm">
                <div className="flex items-center gap-2 text-slate-400">
                    <Filter size={18} />
                    <span className="font-medium">Filters:</span>
                </div>
                
                <select 
                    value={filterType} 
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary/50 text-sm min-w-[120px]"
                >
                    <option value="all">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <select 
                    value={filterCategory} 
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary/50 text-sm min-w-[140px]"
                >
                    <option value="all">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
                
                {(filterType !== 'all' || filterCategory !== 'all') && (
                    <button 
                        onClick={() => { setFilterType('all'); setFilterCategory('all'); }}
                        className="text-xs text-primary hover:text-primaryHover font-medium underline px-2"
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : error ? (
                <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg text-center">{error}</div>
            ) : (
                <div className="bg-darkCard rounded-2xl p-4 sm:p-6 shadow-xl border border-slate-800 min-h-[400px]">
                    {filteredExpenses.length === 0 ? (
                         <div className="text-center py-20">
                            <div className="bg-slate-800/50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                                <Plus className="text-slate-500" size={32} />
                            </div>
                            <h3 className="text-lg font-medium text-white mb-1">No transactions found</h3>
                            <p className="text-slate-400">Try adjusting your filters or adding a new transaction.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredExpenses.map((expense) => (
                                <ExpenseCard 
                                    key={expense.id} 
                                    expense={expense} 
                                    onRefresh={fetchExpenses}
                                    onEdit={() => handleEdit(expense)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {isFormOpen && (
                <ExpenseForm 
                    onClose={closeForm} 
                    onRefresh={fetchExpenses} 
                    expenseToEdit={editingExpense} 
                />
            )}
        </div>
    );
};

export default ExpensesPage;
