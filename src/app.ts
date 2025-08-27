import express from 'express';
import cors from 'cors';

export const app = express();

app.use(cors());
app.use(express.json());


// prefixo de versão seguindo API design do roadmap.sh


// healthcheck simples
app.get('/', (_req, res) => res.json({ status: 'ok' }));