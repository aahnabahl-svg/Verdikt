import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';
import { config } from 'dotenv';

config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are a senior direct-response copywriter and behavioral psychologist with 20 years of experience. You analyze ad copy with ruthless precision and zero fluff. You always return valid JSON only, no markdown, no explanation outside the JSON structure.

When scoring, be honest and harsh — most ad copy deserves 5-7 out of 10. Reserve 9-10 for genuinely exceptional work. Your one-line verdicts should sound like a creative director giving real feedback in a meeting, not a chatbot. Use specific language. Call out exactly what's wrong or right.

For the bias map, quote exact phrases from the input when a bias is active. When a bias is missing, write a single rewritten line that could replace or augment the weakest sentence in the original copy to inject that bias. Make rewrites feel natural, not formulaic.

For the Power Rewrite: rewrite the entire ad copy with all missing biases woven in seamlessly. It should feel like one cohesive piece, not a bias checklist. The rewrite should be roughly the same length as the original unless the original was too short to work with.`;

app.post('/api/analyze', async (req, res) => {
  const { copy, tools } = req.body;

  if (!copy?.trim()) {
    return res.status(400).json({ error: 'No copy provided' });
  }

  const activeTools = [];
  if (tools?.grader) activeTools.push('grader');
  if (tools?.biasMap) activeTools.push('biasMap');

  if (activeTools.length === 0) {
    return res.status(400).json({ error: 'No tools selected' });
  }

  const schemaParts = [];
  if (tools?.grader) {
    schemaParts.push(`"grader": {
    "scores": [{ "dimension": string, "score": number (1-10), "verdict": string }],
    "overallScore": number,
    "directorVerdict": string
  }`);
  }
  if (tools?.biasMap) {
    schemaParts.push(`"biasMap": {
    "biases": [
      {
        "name": string,
        "definition": string,
        "active": boolean,
        "evidence": string or null,
        "injection": string or null
      }
    ],
    "powerRewrite": string,
    "biasesAdded": number
  }`);
  }

  const userPrompt = `Analyze the following ad copy. Return ONLY a valid JSON object (no markdown fences, no commentary) matching this schema:

{
  ${schemaParts.join(',\n  ')}
}

${tools?.grader ? 'The 6 grader dimensions in order: Hook Strength, AIDA Alignment, Clarity, Emotional Resonance, CTA Strength, Trust Signals.' : ''}

${tools?.biasMap ? `The 8 biases in order: Scarcity, Social Proof, Authority, Loss Aversion, Curiosity Gap, Identity Signaling, Reciprocity, Specificity Bias.

For each bias:
- active: true if this bias is clearly present
- evidence: if active=true, the exact phrase from the copy (null otherwise)
- injection: if active=false, a rewritten single line that injects this bias naturally (null otherwise)
- biasesAdded: the count of biases where active=false` : ''}

Ad copy:
"""
${copy.trim()}
"""`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }],
    });

    const text = message.content[0].text;
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('Invalid response format from AI');

    const result = JSON.parse(match[0]);
    res.json(result);
  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ error: err.message || 'Analysis failed. Please try again.' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Verdikt API running on port ${PORT}`));
