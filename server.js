import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' })); // still keep limit high just in case

// Serve static uploaded files
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
}
app.use('/uploads', express.static('uploads'));

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

const db = mysql.createConnection({ 
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  ssl: {
    rejectUnauthorized: false
  }
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL. Please create the database kp_store in phpMyAdmin / MySQL first:\n\tCREATE DATABASE kp_store;', err);
    return;
  }
  console.log('Connected to MySQL - kp_store');
  
  // Table Structure
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price INT NOT NULL,
      originalPrice INT,
      image LONGTEXT,
      category VARCHAR(255),
      description TEXT,
      longDescription TEXT,
      rating VARCHAR(10),
      reviews INT,
      inStock BOOLEAN,
      sku VARCHAR(100),
      images JSON,
      tags JSON
    )
  `;
  db.query(createTableQuery, (err, result) => {
    if (err) console.error('Error creating table:', err);
    else console.log('Products table ready.');
  });
  
  const createReviewsTableQuery = `
    CREATE TABLE IF NOT EXISTS reviews (
      id INT AUTO_INCREMENT PRIMARY KEY,
      productId INT NOT NULL,
      username VARCHAR(255) NOT NULL,
      rating INT NOT NULL,
      comment TEXT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.query(createReviewsTableQuery, (err, result) => {
    if (err) console.error('Error creating reviews table:', err);
    else console.log('Reviews table ready.');
  });
});

// GET /products → fetch all products from "products" table
app.get('/products', (req, res) => {
  const query = 'SELECT * FROM products ORDER BY id DESC';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    
    // Parse json fields
    const parsedResults = results.map(p => ({
      ...p,
      inStock: p.inStock === 1,
      images: p.images ? (typeof p.images === 'string' ? JSON.parse(p.images) : p.images) : [],
      tags: p.tags ? (typeof p.tags === 'string' ? JSON.parse(p.tags) : p.tags) : []
    }));
    res.json(parsedResults);
  });
});

// POST /upload → accept image file and return local URL
app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided' });
  }
  const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;
  res.json({ success: true, url: imageUrl });
});

// POST /reviews → save review to MySQL
app.post('/reviews', (req, res) => {
  const { productId, username, rating, comment } = req.body;
  if (!productId || !username || !rating) return res.status(400).json({ error: 'Missing required fields' });
  
  const query = 'INSERT INTO reviews (productId, username, rating, comment) VALUES (?, ?, ?, ?)';
  db.query(query, [productId, username, rating, comment || ''], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: result.insertId });
  });
});

// GET /reviews/:productId → fetch reviews by productId
app.get('/reviews/:productId', (req, res) => {
  const { productId } = req.params;
  const query = 'SELECT * FROM reviews WHERE productId = ? ORDER BY createdAt DESC';
  db.query(query, [productId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    // Map for frontend compatibility
    const mapped = results.map(r => ({
      ...r,
      date: new Date(r.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }));
    res.json(mapped);
  });
});

// GET /reviews → fetch all reviews for Admin Panel
app.get('/reviews', (req, res) => {
  const query = 'SELECT * FROM reviews ORDER BY createdAt DESC';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    // Map for frontend compatibility
    const mapped = results.map(r => ({
      ...r,
      date: new Date(r.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }));
    res.json(mapped);
  });
});

// POST /add-product → insert product into "products" table
app.post('/add-product', (req, res) => {
  const { name, price, originalPrice, image, category, description, longDescription, rating, reviews, inStock, sku, images, tags } = req.body;
  const inStockVal = inStock ? 1 : 0;
  
  const query = `
    INSERT INTO products 
    (name, price, originalPrice, image, category, description, longDescription, rating, reviews, inStock, sku, images, tags) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  const values = [
    name || '', price || 0, originalPrice || 0, image || '', category || 'Uncategorized', 
    description || '', longDescription || '', rating || '0', reviews || 0, 
    inStockVal, sku || '', JSON.stringify(images || []), JSON.stringify(tags || [])
  ];

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: result.insertId });
  });
});

// PUT /update-product/:id → update an existing product in the database
app.put('/update-product/:id', (req, res) => {
  const { id } = req.params;
  const { name, price, originalPrice, image, category, description, longDescription, rating, reviews, inStock, sku, images, tags } = req.body;
  const inStockVal = inStock ? 1 : 0;

  const query = `
    UPDATE products SET 
      name = ?, price = ?, originalPrice = ?, image = ?, category = ?, 
      description = ?, longDescription = ?, rating = ?, reviews = ?, 
      inStock = ?, sku = ?, images = ?, tags = ?
    WHERE id = ?
  `;

  const values = [
    name || '', price || 0, originalPrice || 0, image || '', category || 'Uncategorized', 
    description || '', longDescription || '', rating || '0', reviews || 0, 
    inStockVal, sku || '', JSON.stringify(images || []), JSON.stringify(tags || []),
    id
  ];

  db.query(query, values, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, affectedRows: result.affectedRows });
  });
});

// DELETE /delete-product/:id → delete a product from the database
app.delete('/delete-product/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM products WHERE id = ?';
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, affectedRows: result.affectedRows });
  });
});

// POST /migrate → insert old localStorage products into MySQL
app.post('/migrate', (req, res) => {
  const { products } = req.body;
  if (!products || !Array.isArray(products)) {
    return res.status(400).json({ error: 'Products array required' });
  }
  
  let inserted = 0;
  let errors = 0;

  // Simple migration loop - consider async/await for production, but this works fine for small local arrays
  products.forEach((p, index) => {
    const query = `
      INSERT INTO products 
      (name, price, originalPrice, image, category, description, longDescription, rating, reviews, inStock, sku, images, tags) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
       p.name, p.price, p.originalPrice, p.image, p.category, p.description, p.longDescription, 
       p.rating, p.reviews, p.inStock ? 1 : 0, p.sku, 
       JSON.stringify(p.images || []), JSON.stringify(p.tags || [])
    ];
    db.query(query, values, (err) => {
      if (err) {
        console.error('Migration error for product:', p.name, err);
        errors++;
      } else {
        inserted++;
      }
      
      // Last item callback (rough approximation)
      if (index === products.length - 1) {
        res.json({ success: true, message: 'Migration complete', inserted, errors });
      }
    });
  });
  
  if (products.length === 0) {
      res.json({ success: true, message: 'No items to migrate' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Backend running on http://localhost:" + PORT);
});
