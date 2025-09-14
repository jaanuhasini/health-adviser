console.log("✅ testMongo.js is running!");   // <--- debug line

const mongoose = require("mongoose");

const MONGO_URI =
  "mongodb+srv://healthuser:health1234@cluster0.gbhsnov.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

console.log("🔍 About to connect to MongoDB...");

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  dbName: "health_adviser",
})
.then(() => {
  console.log("✅ MongoDB connected successfully");
  process.exit(0);
})
.catch((error) => {
  console.error("❌ MongoDB connection error:", error);
  process.exit(1);
});
