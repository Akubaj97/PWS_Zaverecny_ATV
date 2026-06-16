require("dotenv").config();
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

// Připojení k databázi
connectDB();

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
}));

// Routes
const atvRoutes = require("./routes/atvRoutes");
app.use("/atvs", atvRoutes);

app.get("/", (req, res) => {
  res.redirect("/atvs");
});

app.listen(PORT, () => {
  console.log(`Server běží na adrese http://localhost:${PORT}`);
});
