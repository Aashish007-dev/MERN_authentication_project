import express from "express";
import { getUserDataController } from "../controllers/user.controller.js";
import userAuthMiddleware from "../middleware/userAuth.middleware.js";



const router = express.Router();

router.get("/get-user-data",userAuthMiddleware ,getUserDataController);


export default router;
