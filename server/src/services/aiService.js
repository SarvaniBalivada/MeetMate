const axios = require('axios');

const SYSTEM_PROMPT = `You are an assistant that extracts structured information from meeting notes.
Return ONLY valid JSON with this exact shape:
{
  "summary": string,
  "actionItems": [{"task": string, "assignee": string, "deadline": string}],
  "decisions": [string],
  "nextMeeting": {"date": string, "time": string, "agenda": string}
}
Rules:
- Never invent missing information. Use "Not specified" for unknown fields.
- actionItems deadline/assignee "Not specified" if missing.
- decisions empty array if none.
- nextMeeting fields "Not specified" if unavailable.
- summary concise.`;

async function extract(notes) {
  const provider = process.env.LLM_PROVIDER || 'groq';
  const apiKey = process.env.LLM_API_KEY;
  const model = process.env.LLM_MODEL || 'llama-3.3-70b-versatile';
  if (!apiKey) throw new Error('LLM_API_KEY not set');

  const baseUrl = provider === 'openai'
    ? 'https://api.openai.com/v1'
    : 'https://api.groq.com/openai/v1';

  let res;
  try {
    res = await axios.post(`${baseUrl}/chat/completions`, {
      model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: notes }
      ],
      temperature: 0.2,
      response_format: { type: 'json_object' }
    }, {
      headers: { Authorization: `Bearer ${apiKey}` }
    });
  } catch (e) {
    const detail = e.response && e.response.data ? JSON.stringify(e.response.data) : e.message;
    console.error('Groq API error:', detail);
    throw new Error('AI provider error: ' + detail);
  }

  const content = res.data.choices[0].message.content;
  let parsed;
  try { parsed = JSON.parse(content); } catch (e) { throw new Error('Invalid AI response'); }

  return {
    summary: parsed.summary || 'Not specified',
    actionItems: Array.isArray(parsed.actionItems) ? parsed.actionItems.map(i => ({
      task: i.task || 'Not specified',
      assignee: i.assignee || 'Not specified',
      deadline: i.deadline || 'Not specified'
    })) : [],
    decisions: Array.isArray(parsed.decisions) ? parsed.decisions : [],
    nextMeeting: {
      date: parsed.nextMeeting?.date || 'Not specified',
      time: parsed.nextMeeting?.time || 'Not specified',
      agenda: parsed.nextMeeting?.agenda || 'Not specified'
    }
  };
}

module.exports = { extract };
