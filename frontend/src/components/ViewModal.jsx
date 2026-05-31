import React, { useEffect } from 'react';
import { X, Eye, Package, Tag, Hash, DollarSign } from 'lucide-react';

const ViewModal = ({ isOpen, onClose, product }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden transform transition-all my-8">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <Eye size={20} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Detail Produk</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors p-1.5 rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-xl border border-slate-100">
            {product.imageUrl ? (
              <img 
                src={`http://localhost:5000${product.imageUrl}`} 
                alt={product.name} 
                className="w-48 h-48 object-cover rounded-xl shadow-sm border border-slate-200"
              />
            ) : (
              <div className="w-48 h-48 bg-slate-100 rounded-xl flex flex-col items-center justify-center border border-slate-200 text-slate-400">
                <Package size={48} className="mb-2 opacity-50" />
                <span className="text-sm font-medium">Tidak ada gambar</span>
              </div>
            )}
            <h4 className="mt-4 text-xl font-bold text-slate-900 text-center">{product.name}</h4>
            <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
              #{product.id}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Tag size={16} />
                <span className="text-sm font-medium">Kategori</span>
              </div>
              <p className="text-slate-900 font-semibold">{product.category}</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <DollarSign size={16} />
                <span className="text-sm font-medium">Harga</span>
              </div>
              <p className="text-slate-900 font-semibold">Rp {product.price.toLocaleString('id-ID')}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 col-span-2">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Hash size={16} />
                <span className="text-sm font-medium">Stok Tersedia</span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-slate-900 font-semibold">{product.stock} Unit</p>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                    product.stock > 15
                      ? 'bg-emerald-100 text-emerald-800'
                      : product.stock > 5
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-red-100 text-red-800'
                  }`}
                >
                  {product.stock > 15 ? 'Aman' : product.stock > 5 ? 'Hampir Menipis' : 'Menipis'}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-xl shadow-lg shadow-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all active:scale-[0.98]"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewModal;
