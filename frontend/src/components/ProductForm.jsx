import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const ProductForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    category: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (imageFile) {
      const form = new FormData();
      form.append('name', formData.name);
      form.append('price', Number(formData.price));
      form.append('stock', Number(formData.stock));
      form.append('category', formData.category);
      form.append('image', imageFile);
      onSubmit(form);
    } else {
      onSubmit({
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      });
    }
    setFormData({ name: '', price: '', stock: '', category: '' });
    setImageFile(null);
    setImagePreview(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-6 transition-all">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-primary-50 rounded-xl text-primary-600">
          <Plus size={20} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Tambah Produk Baru</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            Nama Produk
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            placeholder="contoh: Pulpen"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-1">
              Harga (Rp)
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white"
              placeholder="0"
            />
          </div>
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-slate-700 mb-1">
              Stok
            </label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">
            Kategori
          </label>
          <input
            type="text"
            id="category"
            name="category"
            list="category-options"
            value={formData.category}
            onChange={handleChange}
            required
            placeholder="Ketik atau pilih kategori..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white"
          />
          <datalist id="category-options">
            <option value="Makanan" />
            <option value="Minuman" />
            <option value="Alat Tulis" />
          </datalist>
        </div>

        <div>
          <label htmlFor="image" className="block text-sm font-medium text-slate-700 mb-1">
            Gambar Produk (Opsional)
          </label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
          />
          {imagePreview && (
            <div className="mt-3">
              <img src={imagePreview} alt="Preview" className="h-32 object-cover rounded-lg border border-slate-200" />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-primary-500/30 text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:from-slate-300 disabled:to-slate-400 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-300 active:scale-[0.98]"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Plus size={18} />
              Simpan Produk
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
