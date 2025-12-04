import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { AuthMiddleware } from "../middleware/AuthMiddleware";

const router = Router();
const controller = new UserController();
const authMiddleware = new AuthMiddleware();

router.get("/", controller.listUsers);
router.get("/:id", authMiddleware.authenticate, controller.getUser);
router.post("/", controller.createUser);

export default router;
