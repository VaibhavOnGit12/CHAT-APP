import express from 'express';
import { protectRoute } from '../middleware/protectRoute.middleware.js'; // Importing  the middleware for authentication
import { getUsersForSidebar, getMessages, sendMessage } from '../controllers/message.controller.js'; // Importing the message controller functions


const router = express.Router();

router.get("/users",protectRoute, getUsersForSidebar);    ///this will help to get the user in one side  
router.get("/:id", protectRoute, getMessages); //this will help to get the messages of the user
router.post("/send/:id", protectRoute, sendMessage); //this will help to send the message

export default router;