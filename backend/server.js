import 'dotenv/config';
import express, { urlencoded } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import ConnectMongoDB from "./mongodb.js";
import { Server } from 'socket.io';
import socketHandler from './socket.js';
import http from 'http';
import routes from './routes/routes.js';
import authRouter from './routes/auth.js';

const app = express();
const allowedOrigins = ['http://localhost:5173', 'http://127.0.0.1:5173', process.env.CLIENT_URL];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cookieParser());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { 
    origin: allowedOrigins, 
    credentials: true
  },
});

ConnectMongoDB();

// Authentication routes (login, register, logout, me)
app.use('/', authRouter);
app.use('/auth', authRouter);

// Main chat/user routes
app.use('/', routes);

// Socket handler
socketHandler(io);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
