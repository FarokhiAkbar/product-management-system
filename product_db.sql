-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: May 31, 2026 at 01:07 PM
-- Server version: 8.0.30
-- PHP Version: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
Database: `product_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `price` int NOT NULL,
  `stock` int NOT NULL,
  `category` varchar(255) NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `imageUrl` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `price`, `stock`, `category`, `createdAt`, `updatedAt`, `imageUrl`) VALUES
(6, 'Es Teh Manis Jumbo', 3000, 16, 'Minuman', '2026-05-31 05:03:17', '2026-05-31 05:03:17', '/uploads/1780203797836-718335607.png'),
(7, 'Es Jeruk Jumbo', 4000, 20, 'Minuman', '2026-05-31 05:05:34', '2026-05-31 05:05:34', '/uploads/1780203934052-674522985.webp'),
(8, 'Thai Tea Original', 7000, 11, 'Minuman', '2026-05-31 05:08:09', '2026-05-31 05:08:20', '/uploads/1780204089876-178512122.png'),
(9, 'MIe Jebew', 10000, 10, 'Makanan', '2026-05-31 05:09:27', '2026-05-31 05:09:27', '/uploads/1780204167247-170864662.webp'),
(10, 'Seblak', 10000, 5, 'Makanan', '2026-05-31 05:10:52', '2026-05-31 05:19:40', '/uploads/1780204252686-798413609.jpg'),
(11, 'Bakso', 12000, 6, 'Makanan', '2026-05-31 05:11:47', '2026-05-31 05:21:16', '/uploads/1780204307048-64055320.webp'),
(12, 'Buku', 3000, 15, 'Alat Tulis', '2026-05-31 05:23:07', '2026-05-31 05:23:07', '/uploads/1780204987007-463898738.webp'),
(13, 'Pulpen', 1500, 20, 'Alat Tulis', '2026-05-31 05:29:45', '2026-05-31 05:29:45', '/uploads/1780205385909-942790341.png'),
(14, 'Kopi Robusta', 25000, 50, 'Minuman', '2026-05-31 13:03:34', '2026-05-31 13:03:34', NULL),
(15, '200', 25000, 50, 'Minuman', '2026-05-31 13:05:01', '2026-05-31 13:05:01', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
