
CREATE DATABASE IF NOT EXISTS data_aplikasi;


USE data_aplikasi;

CREATE TABLE records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(255) NOT NULL,
    tinggi_badan INT NOT NULL,
    tanggal DATE NOT NULL,
    gambar VARCHAR(255) NOT NULL
);