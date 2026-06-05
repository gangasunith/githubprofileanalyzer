const express = require("express");
const cors = require("cors");
require("dotenv").config();
const githubRoutes = require("./routes/githubRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/github", githubRoutes);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);
const PORT = process.env.PORT || 5000;
app.get('/', (req, res) => {
  res.send('Hello');
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});