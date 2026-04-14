import React from 'react';
import { TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';

const Summary = ({ expenses }) => {
    const totalIncome = expenses
        .filter(exp => exp.type === 'income')
        .reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

    const totalExpense = expenses
        .filter(exp => exp.type === 'expense')
        .reduce((acc, curr) => acc + parseFloat(curr.amount), 0);

    const balance = totalIncome - totalExpense;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Balance Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg shadow-blue-900/20 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <div className="absolute -right-6 -top-6 text-white/10 group-hover:scale-110 transition-transform">
                    <IndianRupee size={120} />
                </div>
                <div className="relative z-10">
                    <p className="text-blue-200 font-medium mb-1">Total Balance</p>
                    <h3 className="text-4xl font-bold tracking-tight">
                        ₹{balance.toFixed(2)}
                    </h3>
                </div>
            </div>

            {/* Income Card */}
            <div className="bg-darkCard border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform">
               <div className="absolute top-0 right-0 p-6 flex justify-end">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center">
                        <TrendingUp className="text-emerald-500" size={24} />
                    </div>
                </div>
                <div>
                    <p className="text-slate-400 font-medium mb-1">Total Income</p>
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                        ₹{totalIncome.toFixed(2)}
                    </h3>
                </div>
            </div>

            {/* Expense Card */}
            <div className="bg-darkCard border border-slate-800 rounded-2xl p-6 shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform">
                 <div className="absolute top-0 right-0 p-6 flex justify-end">
                    <div className="w-12 h-12 bg-rose-500/10 rounded-full flex items-center justify-center">
                        <TrendingDown className="text-rose-500" size={24} />
                    </div>
                </div>
                <div>
                    <p className="text-slate-400 font-medium mb-1">Total Expense</p>
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                        ₹{totalExpense.toFixed(2)}
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default Summary;
