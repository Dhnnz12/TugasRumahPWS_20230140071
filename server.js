const express = require('express');
const mysql = require('mysql2');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const app = express();
const port = 3000;

// Konfigurasi koneksi MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Ganti dengan user MySQL Anda
    password: 'Dhonan12', // Ganti dengan password MySQL Anda
    database: 'data_aplikasi'
});

db.connect(err => {
    if (err) {
        console.error('Koneksi database gagal: ' + err.stack);
        return;
    }
    console.log('Terkoneksi ke database sebagai id ' + db.threadId);
});

// Konfigurasi Multer untuk upload gambar
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Folder untuk menyimpan gambar
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Nama file unik
    }
});
const upload = multer({ storage: storage });

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menyajikan file statis dari folder 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Menyajikan file gambar dari folder 'uploads'
app.use('/uploads', express.static('uploads'));

// --- Endpoint POST /api/records ---
app.post('/api/records', upload.single('gambar'), (req, res) => {
    const { nama, tinggi_badan, tanggal } = req.body;
    const gambar = req.file ? req.file.path : null;

    if (!nama || !tinggi_badan || !tanggal || !gambar) {
        return res.status(400).json({ message: 'Semua field harus diisi.' });
    }

    const sql = 'INSERT INTO records (nama, tinggi_badan, tanggal, gambar) VALUES (?, ?, ?, ?)';
    db.query(sql, [nama, parseInt(tinggi_badan), tanggal, gambar], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Gagal menyimpan data.' });
        }
        res.status(201).json({ message: 'Data berhasil disimpan!', id: result.insertId });
    });
});

// --- Endpoint GET /api/records ---
app.get('/api/records', (req, res) => {
    const sql = 'SELECT * FROM records';
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Gagal mengambil data.' });
        }
        res.status(200).json(results);
    });
});

// Jalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});