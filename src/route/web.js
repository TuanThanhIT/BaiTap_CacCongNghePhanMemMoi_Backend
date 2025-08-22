// src/route/web.js
const express = require("express");
const router = express.Router();
const homeController = require("../controllers/homeController");

// Home & form CRUD
router.get("/", homeController.getHomePage);
router.get("/crud", homeController.getCRUD);

// CRUD actions
router.post("/users", homeController.createUser);
router.get("/users", homeController.getAllUsers);
router.get("/users/:id", homeController.getUserById);
router.post("/users/:id", homeController.updateUser); // dùng POST cho đơn giản trong form
router.post("/users/:id/delete", homeController.deleteUser);

module.exports = router;
