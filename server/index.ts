import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

// Paths are resolved from the working directory so the same code runs
// under `tsx` in development and from `dist-server` in production.
const ROOT = process.cwd();
const CV_PATH = path.resolve(ROOT, 'server/assets/Nigel_Vere_CV.pdf');
const WEB_DIR = path.resolve(ROOT, 'dist');

app.disable('x-powered-by');
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/cv', (_req, res) => {
  if (!fs.existsSync(CV_PATH)) {
    res.status(404).json({ error: 'CV file not found' });
    return;
  }
  res.download(CV_PATH, 'Nigel_Vere_CV.pdf');
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Serve the built frontend when it exists (production).
if (fs.existsSync(WEB_DIR)) {
  app.use(express.static(WEB_DIR));
  app.use((_req, res) => {
    res.sendFile(path.join(WEB_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Verecode homepage listening on http://localhost:${PORT}`);
});
