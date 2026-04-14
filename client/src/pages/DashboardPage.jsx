import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import Summary from '../components/Dashboard/Summary';
import ExpenseCard from '../components/Expenses/ExpenseCard';
import { Link } from 'react-router-dom';
import { ArrowRight, Receipt } from 'lucide-react';

const DashboardPage = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return <div className="text-red-500 text-center p-4 bg-red-500/10 rounded-lg">{error}</div>;
    }

    const recentExpenses = expenses.slice(0, 5);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
                <p className="text-slate-400 mt-1">Here is a summary of your finances.</p>
            </div>

            <Summary expenses={expenses} />

            <div className="bg-darkCard rounded-2xl p-6 shadow-xl border border-slate-800">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                        <Receipt className="text-primary" size={20} />
                        Recent Transactions
                    </h2>
                    <Link to="/expenses" className="text-sm text-primary hover:text-primaryHover flex items-center gap-1 font-medium transition-colors">
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                {recentExpenses.length === 0 ? (
                    <div className="text-center py-10">
                        <div className="bg-slate-800/50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                            <Receipt className="text-slate-500" size={24} />
                        </div>
                        <p className="text-slate-400">No transactions found.</p>
                        <Link to="/expenses" className="text-primary hover:underline mt-2 inline-block">Add your first expense</Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {recentExpenses.map(expense => (
                            <ExpenseCard 
                                key={expense.id} 
                                expense={expense} 
                                onRefresh={fetchExpenses} // Allow delete from dashboard too
                                readOnly={true} // Simplified view for dashboard
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;
