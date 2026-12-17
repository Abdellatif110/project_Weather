export default async function handler(req, res) {
  const city = typeof req.query.q === 'string' && req.query.q.trim() ? req.query.q.trim() : 'Casablanca';
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'OPENWEATHER_API_KEY is not configured' });
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(502).json({ error: 'Weather service unavailable' });
  }
}
