const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => res.send("✅ Productivity Backend Running"));

app.use("/api/track", require("./routes/track"));
app.use("/api/reports", require("./routes/reports"));

const PORT = process.env.PORT || 5000;

(async () => {
  await connectDB(process.env.MONGO_URI);
  app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
})();
