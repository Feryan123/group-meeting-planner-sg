import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mrtRouter from './routes/mrt.js';
import carparkRouter from './routes/carpark.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, hasAccountKey: Boolean(process.env.LTA_ACCOUNT_KEY) });
});

app.use('/api/mrt', mrtRouter);
app.use('/api/carpark', carparkRouter);

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`LTA DataMall proxy listening on http://localhost:${PORT}`);
});
