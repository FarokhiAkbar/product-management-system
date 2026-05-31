# 📦 Product Management System

Proyek ini adalah sistem manajemen produk berbasis Full-Stack (React & Express) yang memungkinkan Anda untuk melakukan operasi CRUD (Create, Read, Update, Delete) pada data produk.

## 🚀 Cara Menjalankan Aplikasi

### 1. Persiapan Database
1. Pastikan Anda sudah menginstal MySQL.
2. Buat database baru dengan nama `product_db`:
   ```sql
   CREATE DATABASE product_db;
   ```
   *(Opsional: Jika ada file `product_db.sql`, Anda bisa mengimpornya untuk membuat tabel secara otomatis. Jika tidak, backend akan membuat tabel secara otomatis saat pertama kali dijalankan).*

### 2. Menjalankan Backend (Server & API)
1. Buka terminal dan arahkan ke folder `backend`:
   ```bash
   cd backend
   ```
2. Instal semua *dependencies*:
   ```bash
   npm install
   ```
3. Buat file `.env` di dalam folder `backend` dan isi dengan konfigurasi berikut:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=password_database_anda
   DB_NAME=product_db
   DB_PORT=3306
   ```
   *(Catatan: Ubah `password_database_anda` sesuai dengan password MySQL Anda)*
4. Jalankan server backend:
   ```bash
   npm run dev
   ```
   *(Server akan berjalan di `http://localhost:5000`)*

### 3. Menjalankan Frontend (Tampilan UI)
1. Buka terminal baru dan arahkan ke folder `frontend`:
   ```bash
   cd frontend
   ```
2. Instal semua *dependencies*:
   ```bash
   npm install
   ```
3. Jalankan server frontend:
   ```bash
   npm run dev
   ```
4. Buka web browser Anda dan akses aplikasi di **`http://localhost:5173`**.

---

## 📌 Fitur Utama & API Endpoints

Aplikasi ini sudah menyediakan backend API yang terhubung ke database. Berikut adalah endpoint utamanya (Base URL: `http://localhost:5000/api`):

- **GET `/products`** : Menampilkan semua data produk.
- **POST `/products`** : Menambah produk baru beserta gambarnya (Menggunakan tipe **Form-Data** untuk `name`, `price`, `stock`, `category`, `image`).
- **PUT `/products/:id`** : Mengubah data produk berdasarkan ID (Harga, Stok, dan Gambar).
- **DELETE `/products/:id`** : Menghapus produk berdasarkan ID.

## 🛠 Teknologi Utama yang Digunakan
- **Frontend** : React 18, Vite, TailwindCSS
- **Backend** : Node.js, Express.js, Multer (untuk upload gambar)
- **Database** : MySQL2, Sequelize ORM
