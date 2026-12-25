const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

let products = [];
let nextProductId = 1;

function isValidProduct(product) {
    return product
        && typeof product === 'object'
        && !Array.isArray(product)
        && typeof product.name === 'string'
        && product.name.trim() !== ''
        && typeof product.price === 'number'
        && Number.isFinite(product.price)
        && product.price >= 0
        && (product.description === undefined || typeof product.description === 'string');
}

app.post('/products', (req, res) => {
    if (!isValidProduct(req.body)) {
        return res.status(400).json({
            error: 'A non-empty name and a non-negative numeric price are required. Description must be a string.'
        });
    }

    const product = {
        id: nextProductId,
        name: req.body.name.trim(),
        price: req.body.price,
        description: req.body.description || ''
    };

    nextProductId += 1;
    products.push(product);

    res.status(201).json(product);
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const product = products.find((item) => item.id === productId);

    if (!Number.isInteger(productId) || !product) {
        return res.status(404).json({ error: 'Product not found.' });
    }

    res.json(product);
});

app.put('/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const product = products.find((item) => item.id === productId);

    if (!Number.isInteger(productId) || !product) {
        return res.status(404).json({ error: 'Product not found.' });
    }

    if (!isValidProduct(req.body)) {
        return res.status(400).json({
            error: 'A non-empty name and a non-negative numeric price are required. Description must be a string.'
        });
    }

    product.name = req.body.name.trim();
    product.price = req.body.price;
    product.description = req.body.description || '';

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const productId = Number(req.params.id);
    const productIndex = products.findIndex((item) => item.id === productId);

    if (!Number.isInteger(productId) || productIndex === -1) {
        return res.status(404).json({ error: 'Product not found.' });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];
    res.json({ message: 'Product deleted.', product: deletedProduct });
});

app.listen(port, () => {
    console.log(`Product API is running at http://localhost:${port}`);
});
