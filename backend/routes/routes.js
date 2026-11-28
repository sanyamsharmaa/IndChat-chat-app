import { Router } from 'express';
import { getChats, findUser, storeFCMToken } from '../controllers/controllers.js';
import { protect } from '../middleware/auth.js';

const routes = new Router();

// Protected chat and user routes
routes.post("/get-chats", protect, getChats);
routes.post("/find-user", protect, findUser);
routes.post("/store-fcm-token", protect, storeFCMToken);

export default routes;

