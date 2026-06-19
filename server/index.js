require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3001;
const isProd = process.env.NODE_ENV === 'production';

app.use(cors({ origin: isProd ? false : 'http://localhost:5173' }));
app.use(express.json());

const client = new Anthropic.default({ apiKey: process.env.ANTHROPIC_API_KEY });

app.post('/api/recipes', async (req, res) => {
  const { ingredients } = req.body;
  if (!ingredients || ingredients.length === 0) {
    return res.status(400).json({ error: 'No ingredients provided' });
  }

  const prompt = `You are a helpful cooking assistant. The user has these ingredients: ${ingredients.join(', ')}.
Suggest exactly 3 recipes they can make (or mostly make) with these ingredients. Common pantry staples like water, salt, and basic oil can be assumed available.
For each recipe return a JSON object with:
- "name": recipe name (string)
- "usedIngredients": array of ingredients from the user's list that this recipe uses (strings)
- "steps": array of simple, clear cooking steps (strings, each step one sentence)

Return ONLY a valid JSON array of exactly 3 recipe objects, no markdown, no explanation, no other text.`;

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].text.trim();
    const recipes = JSON.parse(text);
    res.json({ recipes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate recipes' });
  }
});

// Serve React frontend in production
if (isProd) {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
