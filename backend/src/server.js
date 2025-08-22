require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const assetRoutes = require('./routes/assets');
const purchaseRoutes = require('./routes/purchases');
const transferRoutes = require('./routes/transfers');
const assignmentRoutes = require('./routes/assignments');
const dashboardRoutes = require('./routes/dashboard');
const { authenticateJWT } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/assets', authenticateJWT, assetRoutes);
app.use('/api/purchases', authenticateJWT, purchaseRoutes);
app.use('/api/transfers', authenticateJWT, transferRoutes);
app.use('/api/assignments', authenticateJWT, assignmentRoutes);
app.use('/api/dashboard', authenticateJWT, dashboardRoutes);

app.get('/', (req,res)=>res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(()=>{
  app.listen(PORT, ()=> console.log(`Server listening ${PORT}`));
}).catch(err=>{ console.error('DB failed', err); process.exit(1); });
