// api/chat.js
// Fonction serverless Vercel : reçoit les messages du site, appelle l'API
// Anthropic avec la clé secrète (jamais exposée au navigateur), et renvoie
// la réponse au frontend.

export default async function handler(req, res) {
  // Autorise seulement les requêtes POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Méthode non autorisée. Utilisez POST.' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Clé API manquante côté serveur (ANTHROPIC_API_KEY)." });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Le champ 'messages' est requis et doit être un tableau non vide." });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system:
          "Tu es un agent IA qui répond de façon instantanée, claire et concise à des questions variées. Réponds en français, sauf si la question est posée dans une autre langue. Va droit au but, reste précis et utile, sans préambule inutile.",
        messages
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Erreur API Anthropic :', data);
      return res.status(response.status).json({ error: data?.error?.message || 'Erreur API Anthropic.' });
    }

    return res.status(200).json(data);
  } catch (err) {
    console.error('Erreur serveur :', err);
    return res.status(500).json({ error: 'Erreur serveur pendant l’appel à l’API.' });
  }
}
