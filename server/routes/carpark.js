import { Router } from 'express';
import { ltaGetAllPages } from '../lib/ltaClient.js';

const router = Router();

let cache = { fetchedAt: 0, data: null };
const CACHE_TTL_MS = 60 * 1000;

// GET /api/carpark/availability
// Proxies LTA DataMall's CarParkAvailabilityv2 endpoint, paging through all
// results server-side. Radius/distance filtering happens on the client,
// since LTA returns the full nationwide list with no location query param.
router.get('/availability', async (req, res, next) => {
  try {
    const now = Date.now();
    if (!cache.data || now - cache.fetchedAt > CACHE_TTL_MS) {
      const value = await ltaGetAllPages('/CarParkAvailabilityv2');
      cache = { fetchedAt: now, data: value };
    }
    res.json({ value: cache.data, timestamp: new Date(cache.fetchedAt).toISOString() });
  } catch (err) {
    next(err);
  }
});

export default router;
