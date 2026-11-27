import 'dotenv/config';
import express from 'express';
import { prisma } from './lib/prisma.js';

const app = express();
app.use(express.json());

app.get('/api/health', async (req, res) => {
  const users = await prisma.user.count();
  res.json({ status: 'ok', users });
});

const PORT = process.env.PORT ?? 8082;
app.listen(PORT, () => console.log(`API sur http://localhost:${PORT}`));