require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://username:password@cluster.mongodb.net/furryfix';
let db;

MongoClient.connect(MONGO_URI, { useUnifiedTopology: true })
  .then(async client => {
    console.log('Conectado a MongoDB');
    db = client.db('furryfix');

    // si no existe ningún administrador, inserta el usuario por defecto
    const adminCount = await db.collection('admins').countDocuments();
    if (adminCount === 0) {
      const bcrypt = require('bcryptjs');
      const defaultUser = 'r0bert0';
      const defaultPass = 'Pelusa94';
      const hash = await bcrypt.hash(defaultPass, 10);
      await db.collection('admins').insertOne({ username: defaultUser, password: hash });
      console.log(`Usuario administrativo inicial creado: ${defaultUser}`);
    }
  })
  .catch(err => console.error('Error MongoDB:', err));

// Rutas de contacto
app.post('/api/contactos', async (req, res) => {
  try {
    const { name, email, service, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Nombre y email requeridos' });
    }
    const result = await db.collection('contactos').insertOne({
      name,
      email,
      service,
      message,
      fecha: new Date()
    });
    res.json({ ok: true, id: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rutas de admin
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'secret123';

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    // Buscar admin (inicialmente: admin/admin123)
    const admin = await db.collection('admins').findOne({ username });
    if (!admin) {
      return res.status(401).json({ error: 'Usuario no encontrado' });
    }
    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    const token = jwt.sign({ username }, SECRET, { expiresIn: '24h' });
    res.json({ ok: true, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/contactos', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No autorizado' });
    }
    jwt.verify(token, SECRET);
    const contactos = await db.collection('contactos').find({}).toArray();
    res.json(contactos);
  } catch (err) {
    res.status(401).json({ error: 'No autorizado' });
  }
});

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Backend FurryFix funcionando' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
