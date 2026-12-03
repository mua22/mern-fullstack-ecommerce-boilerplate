const express = require("express");
const mongoose = require("mongoose");
const expressLayouts = require("express-ejs-layouts");
const config = require("config");
const path = require("path");
const session = require("express-session");
const cookieParser = require("cookie-parser");

// Middlewares
const logger = require("./middlewares/logger");
const globalMiddleware = require("./middlewares/global");

// Routes
const indexRoutes = require("./routes/index");
const shopRoutes = require("./routes/shop/index");
const authRoutes = require("./routes/auth/index");
const cartRoutes = require("./routes/shop/cart");
const checkoutRoutes = require("./routes/shop/checkout");
const adminIndexRoutes = require("./routes/admin/index");
const adminProductRoutes = require("./routes/admin/products");
const adminCategoryRoutes = require("./routes/admin/categories");
const adminOrderRoutes = require("./routes/admin/orders");
const { ensureAdmin } = require("./middlewares/auth");

// API Routes
const apiAuthRoutes = require("./routes/api/auth");
const apiProductRoutes = require("./routes/api/products");
const apiCategoryRoutes = require("./routes/api/categories");
const apiOrderRoutes = require("./routes/api/orders");
const apiShopRoutes = require("./routes/api/shop");

const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());

// Configuration
const PORT = config.has("port") ? config.get("port") : 3000;
const MONGO_URI = config.get("mongoURI");

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Set up EJS and Layouts
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "layout"); // default layout is views/layout.ejs

// Built-in Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// React admin app (built with "npm run build" inside react-app/).
// Served under /react-admin; it talks to this server through the /api routes.
const reactBuild = path.join(__dirname, "react-app", "dist");
app.use("/react-admin", express.static(reactBuild));
app.get("/react-admin{/*splat}", (req, res) => {
  // Let React Router handle client-side routes like /react-admin/products
  res.sendFile(path.join(reactBuild, "index.html"), (err) => {
    if (err) res.status(404).send("React admin not built yet. Run: cd react-app && npm run build");
  });
});
app.use(cookieParser());

// Session
app.use(
  session({
    secret: config.has("sessionSecret") ? config.get("sessionSecret") : "secret",
    resave: true,
    saveUninitialized: true,
  }),
);

// Custom Middlewares
app.use(logger);
app.use(globalMiddleware);

// Set Admin Layout for admin routes
app.use("/admin", (req, res, next) => {
  res.locals.layout = "admin-layout";
  next();
});

// Mount Routes
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/cart", cartRoutes);
app.use("/checkout", checkoutRoutes);
app.use("/", shopRoutes);

// Admin Routes
app.use("/admin", ensureAdmin, adminIndexRoutes);
app.use("/admin/products", ensureAdmin, adminProductRoutes);
app.use("/admin/categories", ensureAdmin, adminCategoryRoutes);
app.use("/admin/orders", ensureAdmin, adminOrderRoutes);

// API Route Registration
app.use("/api/auth", apiAuthRoutes);
app.use("/api/products", apiProductRoutes);
app.use("/api/categories", apiCategoryRoutes);
app.use("/api/orders", apiOrderRoutes);
app.use("/api/shop", apiShopRoutes); // customer API used by the mobile app

// 404 Handler
app.use((req, res) => {
  res.status(404).render("index", {
    title: "404 - Page Not Found",
    description: "The page you are looking for does not exist.",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// This app is using CICD
