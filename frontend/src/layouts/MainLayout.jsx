import React from 'react';
import Navbar from '../components/Navbar';
import { Toaster } from 'react-hot-toast';

const MainLayout = ({ children, searchQuery, onSearchChange, notifications, onClearNotifications }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar 
        searchQuery={searchQuery} 
        onSearchChange={onSearchChange} 
        notifications={notifications}
        onClearNotifications={onClearNotifications}
      />
      <main className="flex-1 w-full mx-auto p-4 sm:p-6 lg:p-8">{children}</main>
      <Toaster position="top-right" />
    </div>
  );
};

export default MainLayout;
