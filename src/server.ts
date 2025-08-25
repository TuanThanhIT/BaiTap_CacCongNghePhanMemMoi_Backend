import path from "path";
import express from "express";
import bodyParser from "body-parser";
import "dotenv/config";
import webRoutes from "./route/web";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Vì file build ở dist/, cần tính lại root của project
const ROOT = path.resolve(__dirname, "..");

// Parse body
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(ROOT, "public")));

// View engine EJS
app.set("views", path.join(ROOT, "src", "views"));
app.set("view engine", "ejs");

// Routes
app.use("/", webRoutes);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
