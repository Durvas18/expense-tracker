import React, { useState } from 'react';
import { Edit2, Trash2, Tag, Calendar, MessageSquare, AlertCircle } from 'lucide-react';
import api from '../../api/axios';

const ExpenseCard = ({ expense, onRefresh, onEdit, readOnly = false }) => {
    const isIncome = expense.type === 'income';
    const amountClass = isIncome ? 'text-emerald-400' : 'text-rose-400';
    const amountPrefix = isIncome ? '+' : '-';
    
    const [isDeleting, setIsDeleting] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            await api.delete(`/api/expenses/${expense.id}`);
            onRefresh();
        } catch (error) {
            console.error("Failed to delete", error);
            setIsDeleting(false);
            setShowDeleteConfirm(false);
            alert("Failed to delete item");
        }
    };

    return (
        <div className="group relative bg-slate-800/40 hover:bg-slate-800/80 border border-slate-700 hover:border-slate-600 rounded-xl p-4 transition-all duration-200">
            <div className="flex justify-between items-start md:items-center sm:flex-row flex-col gap-4">
                
                {/* Left side info */}
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-white">{expense.title}</h3>
                        <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${
                            isIncome 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        }`}>
                            {expense.type}
                        </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400">
                        <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-md">
                            <Tag size={12} className="text-slate-500" />
                            {expense.category}
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar size={14} className="text-slate-500" />
                            {formatDate(expense.date)}
                        </div>
                        {expense.note && (
                            <div className="flex items-center gap-1 group-hover:text-slate-300 transition-colors" title={expense.note}>
                                <MessageSquare size={14} className="text-slate-500" />
                                <span className="truncate max-w-[150px] sm:max-w-[200px] inline-block align-bottom">
                                    {expense.note}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right side amount and actions */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                    <div className={`text-xl font-bold tracking-tight ${amountClass}`}>
                        {amountPrefix}₹{parseFloat(expense.amount).toFixed(2)}
                    </div>

                    {!readOnly && (
                        <div className="flex items-center gap-1">
                            <button
                                onClick={onEdit}
                                disabled={isDeleting}
                                className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50"
                                title="Edit"
                            >
                                <Edit2 size={18} />
                            </button>
                            
                            {showDeleteConfirm ? (
                                <div className="flex items-center gap-1 bg-rose-500/10 p-1 rounded-lg border border-rose-500/20">
                                    <button 
                                        onClick={handleDelete}
                                        disabled={isDeleting}
                                        className="px-2 py-1 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-500/20 rounded transition-colors"
                                    >
                                        Sure?
                                    </button>
                                    <button 
                                        onClick={() => setShowDeleteConfirm(false)}
                                        className="p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setShowDeleteConfirm(true)}
                                    disabled={isDeleting}
                                    className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors disabled:opacity-50"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
            
            {/* Delete Overlay loader */}
            {isDeleting && (
                <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px] rounded-xl flex items-center justify-center z-10">
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}
        </div>
    );
};

// Re-export X icon for inner use
import { X } from 'lucide-react';

export default ExpenseCard;
