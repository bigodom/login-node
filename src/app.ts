import express from 'express';
import cors from 'cors';
import { authRouter } from './auth/auth.router.js';
import { setupSwagger } from './swagger.js';

export const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/v1/auth', authRouter);

setupSwagger(app);


// prefixo de versão seguindo API design do roadmap.sh


// healthcheck simples
app.get('/', (_req, res) => res.json({ status: 'ok' }));