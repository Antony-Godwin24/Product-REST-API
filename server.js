const express = require('express');
const app = express();
const db = require('./db/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const secretToken = process.env.JWT_TOKEN;
const PORT = process.env.PORT || 3500;

app.use(cors());
app.use(express.json());

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(403).json({ message: "No token provided!" });

  jwt.verify(token, secretToken, (err, user) => {
    if (err) return res.status(401).json({ message: "Invalid token!" });
    req.user = user;
    next();
  });
};


app.post("/refresh", async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(403).json({ message: "No token provided" });

  try {
    jwt.verify(refreshToken, secretToken, (err, user) => {
      if (err) return res.status(401).json({ message: "Invalid refresh token" });

      const newAccessToken = jwt.sign(
        { email: user.email, uname: user.uname },
        secretToken,
        { expiresIn: "15m" }
      );

      res.json({ accessToken: newAccessToken });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


app.get('/', (req, res) => {
  res.send('API is running...');
});

app.post('/products', verifyToken, async (req, res) => {
  const { prodId, prodName, prodPrice, prodDesc } = req.body;
  try {
    const [isExists] = await db.execute('SELECT * FROM product WHERE prodId=?', [prodId]);
    if (isExists.length > 0) {
      return res.status(400).json({ message: 'Product already exists' });
    }

    await db.execute(
      'INSERT INTO product (prodId, prodName, prodPrice, prodDesc) VALUES (?, ?, ?, ?)',
      [prodId, prodName, prodPrice, prodDesc]
    );

    res.json({ message: 'Product added!' });
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.post("/signup", async (req, res) => {
  const { email, uname, password } = req.body;

  try {
    const [rows] = await db.execute("SELECT * FROM user WHERE email=? OR uname=?", [email, uname]);

    if (rows.length > 0) {
      return res.json({ message: "Already registered!" });
    }

    const hash = await bcrypt.hash(password, 10);
    await db.execute("INSERT INTO user (email, uname, pass) VALUES (?, ?, ?)", [
      email,
      uname,
      hash
    ]);

    res.json({ message: "registered!" });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.post("/login", async (req, res) => {
  const { email, uname, password } = req.body;

  try {
    const [rows] = await db.execute("SELECT * FROM user WHERE email=? AND uname=?", [
      email,
      uname
    ]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = rows[0];
    const check = await bcrypt.compare(password, user.pass);
    if (!check) return res.status(401).json({ message: "Invalid password" });

    const accessToken = jwt.sign(
      { email: user.email, uname: user.uname },
      secretToken,
      { expiresIn: "15m" } 
    );

    const refreshToken = jwt.sign(
      { email: user.email, uname: user.uname },
      secretToken,
      { expiresIn: "7d" } 
    );

    res.json({ message: "success: login successful",accessToken,refreshToken});
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.get('/products', verifyToken, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM product');
    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: 'No products found' });
    }
    res.json(rows);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.put('/products/:prodId', verifyToken, async (req, res) => {
  const { prodId } = req.params;
  const { prodName, prodPrice, prodDesc } = req.body;

  try {
    const [existing] = await db.execute('SELECT * FROM product WHERE prodId=?', [prodId]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await db.execute(
      'UPDATE product SET prodName=?, prodPrice=?, prodDesc=? WHERE prodId=?',
      [prodName, prodPrice, prodDesc, prodId]
    );

    res.json({ message: 'Product updated successfully!' });
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.delete('/products/:prodId', verifyToken, async (req, res) => {
  const { prodId } = req.params;

  try {
    const [product] = await db.execute('SELECT * FROM product WHERE prodId=?', [prodId]);
    if (product.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await db.execute('DELETE FROM product WHERE prodId=?', [prodId]);
    res.json({ message: 'Product deleted successfully!' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`);
});
