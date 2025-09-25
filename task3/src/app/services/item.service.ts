// backend/app.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

const items = [
    { id: 1, title: 'Libro A' },
    { id: 2, title: 'Libro B' },
    { id: 3, title: 'Libro C' },
];

// GET /items?search=xxx
app.get('/items', (req, res) => {
    const { search } = req.query;
    const filtered = search
        ? items.filter(i => i.title.toLowerCase().includes(search.toLowerCase()))
        : items;
    res.json(filtered);
});

app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`));
