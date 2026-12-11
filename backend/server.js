import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({ origin: true, methods: ['GET','POST'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '8mb' }));

const PORT = process.env.PORT || 8080;
const KEY = process.env.OPENROUTER_API_KEY;
const MODEL = process.env.OPENROUTER_MODEL || 'openrouter/free';

app.get('/health', (_, res) => res.json({ ok: true, provider: 'openrouter', configured: Boolean(KEY) }));

async function ask(prompt) {
  if (!KEY) throw Object.assign(new Error('服务器还没有配置免费的 OpenRouter API Key'), { status: 503 });
  const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://github.com/li13268027538-stack/Li',
      'X-Title': 'Jellyfish Mobile Studio'
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7
    })
  });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error(j.error?.message || '免费模型暂时不可用，请稍后重试'), { status: r.status });
  return j.choices?.[0]?.message?.content || '';
}

app.post('/api/script/adapt', async (req, res) => {
  try {
    const { title = '', story = '' } = req.body || {};
    if (!story.trim()) return res.status(400).json({ error: '请先填写故事内容' });
    const text = await ask(`你是专业竖屏短剧编剧。把故事改编为中文短剧。标题：${title}。先给分集大纲，再给第一集完整剧本。开场有钩子，节奏快，结尾留悬念，包含场景、人物、动作、对白。故事：${story}`);
    res.json({ text });
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

app.post('/api/characters/generate', async (req, res) => {
  try {
    const { story = '', existing = '' } = req.body || {};
    if (!story.trim()) return res.status(400).json({ error: '请先填写故事或剧本' });
    const text = await ask(`根据故事整理人物设定，每人包括姓名、年龄感、身份、外貌、发型、服装、性格、动机、人物关系及固定视觉特征。故事：${story}。补充：${existing}`);
    res.json({ text });
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

app.post('/api/storyboards/generate', async (req, res) => {
  try {
    const { story = '', scene = '', shot = '' } = req.body || {};
    if (!story.trim()) return res.status(400).json({ error: '请先填写故事或剧本' });
    const text = await ask(`你是短剧分镜师。生成竖屏短剧分镜，每镜列出序号、场景、景别、机位/运动、画面内容、动作、对白/音效、建议时长、图片提示词。故事：${story}。指定场景：${scene}。补充：${shot}`);
    res.json({ text });
  } catch (e) { res.status(e.status || 500).json({ error: e.message }); }
});

app.listen(PORT, () => console.log('API listening on ' + PORT));
