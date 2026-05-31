import React, { useState, useEffect } from 'react';
import { Package, TrendingUp, AlertCircle, Tags } from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../layouts/MainLayout';
import StatsCard from '../components/StatsCard';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import EditModal from '../components/EditModal';
import DeleteModal from '../components/DeleteModal';
import ViewModal from '../components/ViewModal';
import { productApi } from '../api/productApi';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const [notifications, setNotifications] = useState([
    {
      id: Date.now(),
      type: 'system',
      title: 'Sistem Siap',
      message: 'Sistem manajemen produk siap digunakan',
      timestamp: new Date().toISOString(),
      unread: true
    }
  ]);

  const addNotification = (type, title, message) => {
    setNotifications(prev => [{
      id: Date.now(),
      type,
      title,
      message,
      timestamp: new Date().toISOString(),
      unread: true
    }, ...prev]);
  };

  const clearUnreadNotifications = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  // Modals state
  const [viewModal, setViewModal] = useState({ isOpen: false, product: null });
  const [editModal, setEditModal] = useState({ isOpen: false, product: null });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, product: null });

  // Fetch products
  const fetchProducts = React.useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await productApi.getAll();
      setProducts(response.data || []);
    } catch (error) {
      toast.error('Gagal mengambil data produk');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Calculate stats
  const totalProducts = products.length;
  const totalValue = products.reduce((acc, curr) => acc + curr.price * curr.stock, 0);
  const lowStockCount = products.filter(p => p.stock <= 5).length;

  const categories = [...new Set(products.map(p => p.category))].filter(Boolean);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  // Handlers
  const handleAddProduct = async (productData) => {
    try {
      setIsFormLoading(true);
      await productApi.create(productData);
      toast.success('Produk berhasil ditambahkan!');
      addNotification('add', 'Produk Baru Ditambahkan', `Produk ${productData.get('name')} berhasil ditambahkan.`);
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menambahkan produk');
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleEditProduct = async (id, updateData) => {
    try {
      setIsEditLoading(true);
      await productApi.update(id, updateData);
      toast.success('Produk berhasil diperbarui!');
      addNotification('edit', 'Produk Diperbarui', `Informasi produk ${editModal.product.name} telah diubah.`);
      setEditModal({ isOpen: false, product: null });
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal memperbarui produk');
    } finally {
      setIsEditLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      setIsDeleteLoading(true);
      await productApi.delete(id);
      toast.success('Produk berhasil dihapus!');
      addNotification('delete', 'Produk Dihapus', `Produk ${deleteModal.product.name} telah dihapus dari sistem.`);
      setDeleteModal({ isOpen: false, product: null });
      fetchProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menghapus produk');
    } finally {
      setIsDeleteLoading(false);
    }
  };

  return (
    <MainLayout 
      searchQuery={searchQuery} 
      onSearchChange={setSearchQuery}
      notifications={notifications}
      onClearNotifications={clearUnreadNotifications}
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Ringkasan Dashboard</h1>
        <p className="text-slate-500 mt-2 text-lg">Kelola produk dan pantau inventaris Anda dengan mudah.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard 
          title="Total Produk" 
          value={totalProducts} 
          icon={Package}
          trend="+12% bulan ini"
          trendUp={true}
        />
        <StatsCard 
          title="Total Nilai" 
          value={`Rp ${totalValue.toLocaleString('id-ID')}`} 
          icon={TrendingUp}
          trend="+5.2% bulan ini"
          trendUp={true}
        />
        <StatsCard 
          title="Total Kategori" 
          value={categories.length} 
          icon={Tags}
          trend="Aktif saat ini"
          trendUp={true}
        />
        <StatsCard 
          title="Stok Menipis" 
          value={lowStockCount} 
          icon={AlertCircle}
          trend={lowStockCount === 0 ? "Semua stok aman" : `${lowStockCount} butuh restock`}
          trendUp={lowStockCount === 0 ? true : false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <ProductForm onSubmit={handleAddProduct} isLoading={isFormLoading} />
        </div>
        <div className="lg:col-span-2">
          {categories.length > 0 && (
            <div className="flex items-center gap-3 mb-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
              <label htmlFor="category-filter" className="text-sm font-medium text-slate-500 whitespace-nowrap">
                Filter Kategori:
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full sm:w-64 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white text-slate-700 cursor-pointer appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}
              >
                <option value="">Semua Kategori</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          )}
          <ProductTable
            products={filteredProducts}
            isLoading={isLoading}
            onView={(product) => setViewModal({ isOpen: true, product })}
            onEdit={(product) => setEditModal({ isOpen: true, product })}
            onDelete={(product) => setDeleteModal({ isOpen: true, product })}
          />
        </div>
      </div>

      <ViewModal
        isOpen={viewModal.isOpen}
        onClose={() => setViewModal({ isOpen: false, product: null })}
        product={viewModal.product}
      />

      <EditModal
        isOpen={editModal.isOpen}
        onClose={() => setEditModal({ isOpen: false, product: null })}
        product={editModal.product}
        onSubmit={handleEditProduct}
        isLoading={isEditLoading}
      />

      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, product: null })}
        product={deleteModal.product}
        onConfirm={handleDeleteProduct}
        isLoading={isDeleteLoading}
      />
    </MainLayout>
  );
};

export default Home;
