
const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());
// Health check API
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Project Jeevan Backend is running!",
  });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
