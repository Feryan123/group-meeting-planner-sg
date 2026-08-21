import { Router } from 'express';
import { ltaGet } from '../lib/ltaClient.js';

const router = Router();

const VALID_LINES = new Set(['CCL', 'CEL', 'CGL', 'DTL', 'EWL', 'NEL', 'NSL', 'BPL', 'SLRT', 'PLRT', 'TEL']);

// GET /api/mrt/crowd-density?trainLine=CCL
// Proxies LTA DataMall's PCDForecast (Platform Crowd Density Forecast) endpoint.
router.get('/crowd-density', async (req, res, next) => {
  try {
    const trainLine = String(req.query.trainLine || '').toUpperCase();
    if (!VALID_LINES.has(trainLine)) {
      return res.status(400).json({ error: `Unknown or missing trainLine. Expected one of: ${[...VALID_LINES].join(', ')}` });
    }
    const data = await ltaGet('/PCDForecast', { TrainLine: trainLine });
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
