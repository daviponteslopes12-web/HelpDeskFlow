import express from "express";
import cors from "cors";
import helmet from "helmet";
import indexRoutes from './routes/index.routes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api', indexRoutes);

export default app;