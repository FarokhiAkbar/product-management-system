import React from 'react';
import { PackageX } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
        <PackageX size={32} className="text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">Belum ada produk</h3>
      <p className="text-slate-500 max-w-sm mx-auto">
        Mulai dengan menambahkan produk baru ke inventaris Anda.
      </p>
    </div>
  );
};

export default EmptyState;
