const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

const userRoutes = require('./routes/userRoutes');

const app = express();

// ✅ Load .env from Backend folder
dotenv.config({ path: path.resolve(__dirname, '.env') });

// ✅ MongoDB URI with fallback
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://healthuser:health1234@cluster0.gbhsnov.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const PORT = process.env.PORT || 5600;

// Debug log
console.log("Loaded MONGO_URI:", MONGO_URI ? "✅ Found" : "❌ Not Found");

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
app.use('/users', userRoutes);

// ✅ MongoDB Connection
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  dbName: "health_adviser"
})
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(error => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  });

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server started at http://localhost:${PORT}`);
});
