import { Router } from "express";
import * as homeController from "../controllers/homeController";

const router = Router();

// Home & form CRUD
router.get("/", homeController.getHomePage);
router.get("/crud", homeController.getCRUD);

// CRUD actions
router.post("/users", homeController.createUser);
router.get("/users", homeController.getAllUsers);
router.get("/users/:id", homeController.getUserById);
router.post("/users/:id", homeController.updateUser); // POST cho form
router.post("/users/:id/delete", homeController.deleteUser);

export default router;
