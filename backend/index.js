import express, { json } from 'express';
import 'dotenv/config';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import OpenAI from 'openai';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin:
      process.env.FRONTEND_URL || 'https://github.com/rajesh2004-developer',
    credentials: true,
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again after some time',
});

app.use(limiter);
app.use(json({ limit: '10mb' }));

const API_KEY = process.env.NEBIUS_API_KEY;

const client = new OpenAI({
  baseURL: 'https://api.studio.nebius.com/v1/',
  apiKey: API_KEY,
});

app.post('/api/explain-code', async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: error.message });
    }
    const messages = [
      {
        role: 'user',
        content: `Please explain this ${language || ''}
        code in simple terms:\n\n\`\`\`${language || ''}\n${code}\`\`\``,
      },
    ];

    const response = await client.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      messages,
      temperature: 0.3,
      max_tokens: 800,
    });

    const explanation = response?.choices[0]?.message?.content;

    if (!explanation) {
      return res.status(500).json({ error: 'Failed to expalin code.' });
    }
    res.json({ explanation, language: language || 'unknown' });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: 'server error', details: error.message });
  }
});

const PORT = process.env.POST || 3001;

app.listen(PORT, () => console.log(`Server is running in port: ${PORT}`));
