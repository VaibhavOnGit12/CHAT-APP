import express from "express";
import { signup,logout,login } from "../controllers/auth.controller.js";
import {protectRoute} from "../middleware/protectRoute.middleware.js";
import { updateProfile } from "../controllers/auth.controller.js";
import { checkAuth } from "../controllers/auth.controller.js";


const router = express.Router();

router.post("/signup", signup);
router.post("/login", login );
router.post("/logout", logout);

router.put("/update-profile", protectRoute, updateProfile);   //this will act as middlewre which will verify the user before updating the profile

router.get("/check", protectRoute, checkAuth);    //this will check if the user is authenticated or not 

export default router;