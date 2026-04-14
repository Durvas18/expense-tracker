import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="border-b border-slate-800 bg-darkCard/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="p-2 bg-primary/20 rounded-lg">
                            <Wallet className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                            ExpenseTracker
                        </span>
                    </Link>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex space-x-4">
                            <Link to="/dashboard" className="text-slate-300 hover:text-white transition-colors">Dashboard</Link>
                            <Link to="/expenses" className="text-slate-300 hover:text-white transition-colors">Expenses</Link>
                        </div>
                        
                        <div className="flex items-center gap-4 pl-4 border-l border-slate-700">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-medium">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <span className="hidden sm:block text-sm font-medium text-slate-200">
                                    {user?.name}
                                </span>
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                title="Logout"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Mobile nav links */}
            <div className="md:hidden flex border-t border-slate-800 bg-darkCard/50 backdrop-blur-sm">
                 <Link to="/dashboard" className="flex-1 text-center py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50">Dashboard</Link>
                 <Link to="/expenses" className="flex-1 text-center py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 border-l border-slate-800">Expenses</Link>
            </div>
        </nav>
    );
};

export default Navbar;
