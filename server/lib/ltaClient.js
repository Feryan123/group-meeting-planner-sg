const LTA_BASE_URL = 'https://datamall2.mytransport.sg/ltaodataservice';

/**
 * Thin fetch wrapper for LTA DataMall. Holds the AccountKey server-side so it
 * never reaches the browser. LTA does not enable CORS for these endpoints,
 * which is why this proxy exists at all.
 */
export async function ltaGet(path, searchParams = {}) {
  const accountKey = process.env.LTA_ACCOUNT_KEY;
  if (!accountKey) {
    const err = new Error(
      'LTA_ACCOUNT_KEY is not set. Add it to server/.env (see .env.example) or run the frontend in mock mode.',
    );
    err.status = 501;
    throw err;
  }

  const url = new URL(`${LTA_BASE_URL}${path}`);
  for (const [key, value] of Object.entries(searchParams)) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  }

  const res = await fetch(url, {
    headers: {
      AccountKey: accountKey,
      accept: 'application/json',
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    const err = new Error(`LTA DataMall request failed (${res.status}): ${body}`);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

/**
 * CarParkAvailabilityv2 is paginated in batches of 500 and gives no total
 * count up front, so keep paging with $skip until a short page tells us
 * we've reached the end.
 */
export async function ltaGetAllPages(path, searchParams = {}, pageSize = 500) {
  const all = [];
  let skip = 0;

  while (true) {
    const page = await ltaGet(path, { ...searchParams, $skip: skip });
    const values = page.value ?? [];
    all.push(...values);
    if (values.length < pageSize) break;
    skip += pageSize;
  }

  return all;
}
