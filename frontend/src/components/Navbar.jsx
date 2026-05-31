import React, { useState, useRef, useEffect } from 'react';
import { Package, Bell, Search, CheckCircle, AlertTriangle, Trash2, Edit2, PlusCircle } from 'lucide-react';

const Navbar = ({ searchQuery, onSearchChange, notifications = [], onClearNotifications }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <nav className="bg-white/70 backdrop-blur-lg shadow-sm border-b border-slate-200/50 sticky top-0 z-30 transition-all">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2 text-primary-600">
              <Package size={28} className="stroke-[2.5]" />
              <span className="font-bold text-xl tracking-tight text-slate-900">Manajemen Produk</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative text-slate-400 focus-within:text-slate-600">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} />
              </div>
              <input
                type="text"
                value={searchQuery || ''}
                onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm transition-colors"
                placeholder="Search products..."
              />
            </div>
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => {
                  setShowDropdown(!showDropdown);
                  if (!showDropdown && onClearNotifications) onClearNotifications();
                }}
                className="p-2 rounded-full text-slate-400 hover:text-slate-500 hover:bg-slate-100 transition-colors relative"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-white"></span>
                  </span>
                )}
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg shadow-slate-200/50 border border-slate-100 py-2 z-50 transform origin-top-right transition-all">
                  <div className="px-4 py-2 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-semibold text-slate-800">Notifikasi Aktifitas</h3>
                    {unreadCount > 0 && (
                      <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        {unreadCount} Baru
                      </span>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-8 text-center text-slate-500 text-sm flex flex-col items-center gap-2">
                        <Bell size={24} className="text-slate-300" />
                        <p>Belum ada aktifitas terbaru</p>
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className={`px-4 py-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 ${notif.unread ? 'bg-slate-50/50' : ''}`}>
                          <div className="flex gap-3">
                            <div className="mt-0.5">
                              {notif.type === 'add' && <PlusCircle size={16} className="text-emerald-500" />}
                              {notif.type === 'edit' && <Edit2 size={16} className="text-blue-500" />}
                              {notif.type === 'delete' && <Trash2 size={16} className="text-red-500" />}
                              {notif.type === 'alert' && <AlertTriangle size={16} className="text-orange-500" />}
                              {notif.type === 'system' && <CheckCircle size={16} className="text-primary-500" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-slate-800 font-medium truncate">{notif.title}</p>
                              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notif.message}</p>
                              <p className="text-[10px] text-slate-400 mt-1.5 font-medium">{new Date(notif.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold border border-primary-200">
              AD
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
