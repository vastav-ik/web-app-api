try {
  console.log("Checking imports...");
  require("./src/config/db");
  console.log("db ok");
  require("./src/models/User");
  console.log("User ok");
  require("./src/utils/generateToken");
  console.log("generateToken ok");
  require("./src/middleware/authMiddleware");
  console.log("authMiddleware ok");
  require("./src/controllers/authController");
  console.log("authController ok");
  require("./src/routes/authRoutes");
  console.log("authRoutes ok");
  console.log("All imports ok");
} catch (e) {
  console.error("Error importing:", e);
}
