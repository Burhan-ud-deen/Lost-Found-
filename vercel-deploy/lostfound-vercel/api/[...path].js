import app from '../server/src/index.js';

// Vercel Node.js function adapter for the existing Hono API.
export default async function handler(req, res) {
  try {
    const protocol = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost';
    const url = `${protocol}://${host}${req.url || '/'}`;
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers || {})) {
      if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
      else if (value !== undefined) headers.set(key, String(value));
    }

    let body;
    if (!['GET', 'HEAD'].includes((req.method || 'GET').toUpperCase())) {
      if (req.body !== undefined) {
        body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      } else {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        if (chunks.length) body = Buffer.concat(chunks);
      }
    }

    const request = new Request(url, {
      method: req.method || 'GET',
      headers,
      body,
    });
    const response = await app.fetch(request, process.env);
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    const responseBody = Buffer.from(await response.arrayBuffer());
    res.end(responseBody);
  } catch (error) {
    console.error('Vercel API handler error:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Internal server error.' }));
  }
}
