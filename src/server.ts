import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import yaml from 'yamljs';
import dotenv from 'dotenv';
import path from 'path';
import { createTodoRoutes } from './routes/todo.routes';
import { createRoomRoutes } from './routes/room.routes';
import { createAuthRoutes } from './routes/auth.routes';
import { createHotelRoutes } from './routes/hotel.routes';
import { createBankRoutes } from './routes/bank.routes';
import { createHealthRoutes } from './routes/health.routes';
import { errorHandler } from './middleware/error.middleware';
import { Server } from 'http';
import session from 'express-session';

dotenv.config();

export const app = express(); // export permet à supertest de démarrer le serveur pour nous par magie! (<3)
const port = process.env.PORT || 3001;

const sessionConfig = {
    name: "userAuth", 
    secret: process.env.COOKIE_SECRET || 'default', 
    cookie: {
        maxAge: 1000 * 60 * 60, 
        secure: false, 
        httpOnly: false,
    },
    resave: false,
    saveUninitialized: false,
};
app.use(session(sessionConfig));
app.use(helmet());
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());


app.use('/api', createAuthRoutes());
app.use('/api', createTodoRoutes());
app.use('/api', createRoomRoutes());
app.use('/api', createBankRoutes());
app.use('/', createHealthRoutes());
app.use('/api', createHotelRoutes());
// fix de mathieu
if (process.env.NODE_ENV !== 'production') {
    const swaggerDocument = yaml.load(path.resolve('swagger.yml'));
    app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

app.get('/ping', (req, res) => {
  res.json({ message: 'pong', timestamp: new Date().toISOString() });
});

app.use(errorHandler);

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
  console.log(`📚 API Documentation available at http://localhost:${port}/swagger`);
  console.log(`❤️ Health check available at http://localhost:${port}/health`);
  console.log(`🏓 Ping endpoint available at http://localhost:${port}/ping`);
});