const express = require('express');
const bodyParser = require('body-parser');
const anggotaController = require('./controllers/anggotaController');

const app = express();
const PORT = 3000;

// Middleware untuk membaca inputan berformat JSON maupun form HTML
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Menyajikan halaman web (HTML) dari folder 'public' saat mengakses http://localhost:3000
app.use(express.static('public'));

// Endpoint REST API untuk anggota
app.use('/anggota', anggotaController);

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});