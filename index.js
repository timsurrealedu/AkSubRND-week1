const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

const books = [];

const ALLOWED_GENRES = [
    'Fiction', 'Non-Fiction', 'Technology', 'Horror',
    'History', 'Biography', 'Science', 'Romance'
];

app.post('/books', (req, res) => {
    const { judul, penulis, genre, tahunTerbit, stok } = req.body;

    if (!judul || !penulis || !genre || !tahunTerbit || stok === undefined) {
        return res.status(400).json({
            error: 'Data tidak lengkap. Harap isi judul, penulis, genre, tahunTerbit, dan stok.'
        });
    }

    if (!ALLOWED_GENRES.includes(genre)) {
        return res.status(400).json({
            error: `Genre tidak valid. Genre yang diperbolehkan: ${ALLOWED_GENRES.join(', ')}.`
        });
    }

    const newBook = {
        id: Date.now().toString(),
        judul,
        penulis,
        genre,
        tahunTerbit,
        stok
    };

    books.push(newBook);

    res.status(201).json({
        message: 'Buku berhasil ditambahkan',
        data: newBook
    });
});

app.get('/books', (req, res) => {
    res.status(200).json({
        message: 'Daftar buku berhasil diambil',
        data: books
    });
});

app.put('/books/:id', (req, res) => {
    const { id } = req.params;
    const { judul, penulis, genre, tahunTerbit, stok } = req.body;

    const bookIndex = books.findIndex(book => book.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Buku tidak ditemukan' });
    }

    if (!judul || !penulis || !genre || !tahunTerbit || stok === undefined) {
        return res.status(400).json({
            error: 'Data tidak lengkap. Harap isi judul, penulis, genre, tahunTerbit, dan stok.'
        });
    }

    if (!ALLOWED_GENRES.includes(genre)) {
        return res.status(400).json({
            error: `Genre tidak valid. Genre yang diperbolehkan: ${ALLOWED_GENRES.join(', ')}.`
        });
    }

    books[bookIndex] = {
        ...books[bookIndex],
        judul,
        penulis,
        genre,
        tahunTerbit,
        stok
    };

    res.status(200).json({
        message: 'Buku berhasil diperbarui',
        data: books[bookIndex]
    });
});

app.delete('/books/:id', (req, res) => {
    const { id } = req.params;

    const bookIndex = books.findIndex(book => book.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Buku tidak ditemukan' });
    }

    const deletedBook = books.splice(bookIndex, 1)[0];

    res.status(200).json({
        message: 'Buku berhasil dihapus',
        data: deletedBook
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route tidak ditemukan' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Terjadi kesalahan pada server' });
});

app.listen(port, () => {
    console.log(`Server Express (Book Store API) berjalan di http://localhost:${port}`);
});
