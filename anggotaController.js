const express = require('express');
const router = express.Router();
const db = require('../models/db');

// GET /anggota (Ambil semua data anggota)
router.get('/', (req, res) => {
  db.query('SELECT * FROM anggota', (error, results) => {
    if (error) {
      console.error('Error fetching anggota:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

// GET /anggota/:id_anggota (Ambil 1 data anggota berdasarkan ID)
router.get('/:id_anggota', (req, res) => {
  const anggotaId = req.params.id_anggota;
  db.query('SELECT * FROM anggota WHERE id_anggota = ?', [anggotaId], (error, results) => {
    if (error) {
      console.error('Error fetching anggota:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else if (results.length === 0) {
      res.status(404).json({ message: 'Anggota not found' });
    } else {
      res.json(results[0]);
    }
  });
});

// POST /anggota (Tambah data anggota baru)
router.post('/', (req, res) => {
  const { nama, alamat, nomor_telepon, tanggal_daftar } = req.body;
  db.query(
    'INSERT INTO anggota (nama, alamat, nomor_telepon, tanggal_daftar) VALUES (?, ?, ?, ?)',
    [nama, alamat, nomor_telepon, tanggal_daftar],
    (error, results) => {
      if (error) {
        console.error('Error creating anggota:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.status(201).json({
          message: 'Creating anggota Successfully',
          id_anggota: results.insertId
        });
      }
    }
  );
});

// PUT /anggota/:id_anggota (Update data anggota)
router.put('/:id_anggota', (req, res) => {
  const anggotaId = req.params.id_anggota;
  const { nama, alamat, nomor_telepon, tanggal_daftar } = req.body;
  db.query(
    'UPDATE anggota SET nama = ?, alamat = ?, nomor_telepon = ?, tanggal_daftar = ? WHERE id_anggota = ?',
    [nama, alamat, nomor_telepon, tanggal_daftar, anggotaId],
    (error) => {
      if (error) {
        console.error('Error updating anggota:', error);
        res.status(500).json({ message: 'Internal Server Error' });
      } else {
        res.json('Updating anggota Successfully');
      }
    }
  );
});

// DELETE /anggota/:id_anggota (Hapus data anggota)
router.delete('/:id_anggota', (req, res) => {
  const anggotaId = req.params.id_anggota;
  db.query('DELETE FROM anggota WHERE id_anggota = ?', [anggotaId], (error) => {
    if (error) {
      console.error('Error deleting anggota:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    } else {
      res.json('Deleting anggota Successfully');
    }
  });
});

module.exports = router;