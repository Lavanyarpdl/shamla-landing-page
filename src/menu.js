export const BASE = 'https://shamla-tech-aivercelapp.vercel.app/';
const slug = (s) => s.toLowerCase().replace(/ /g, '-');
// "Label|description|path"; path defaults to the slugged label
const list = (folder, items) => items.map((item) => {
  const [label, text, path] = item.split('|');
  return { label, text, href: `${BASE}${folder}${path || slug(label)}/` };
});
const col = (folder, items, title) => ({ title, links: list(folder, items) });
const entry = (label, path, groups, feature) => ({ label, all: BASE + path, groups, feature });

export const menu = [
  entry('AI Services', 'ai-services/', [
    col('ai-services/', ['Generative AI Development|Content, code and knowledge systems on foundation models', 'AI Agent Development|Autonomous agents that plan, use tools and act', 'Agentic AI Development|Multi-agent workflows across enterprise systems', 'Custom LLM Development|Fine-tuned and domain-trained language models', 'AI Copilot Development|Assistants embedded in your products and tools', 'AI Chatbot Development|Conversational support and sales experiences'], 'Build'),
    col('ai-services/', ['Machine Learning Development|Predictive models from data to deployment', 'Computer Vision|Detection, inspection and visual understanding', 'Natural Language Processing|Search, extraction and document intelligence'], 'Intelligence'),
    col('ai-services/', ['AI Consulting|Strategy, readiness and roadmap', 'Enterprise AI Integration|AI wired into ERP, CRM and data platforms', 'AI Automation|Intelligent process automation end to end'], 'Advisory & Integration'),
  ], { kicker: 'Featured service', title: 'AI agents that do the work, not just the talking.', text: 'Agents that plan, call your tools and hand off to people at the right moment.', cta: 'Explore AI agents', path: 'ai-services/ai-agent-development/' }),
  entry('AI Solutions', 'ai-solutions/', [
    col('ai-solutions/', ['Enterprise AI|Governed AI platforms for the whole organisation', 'Conversational AI|Voice and chat across every channel', 'Intelligent Automation|Workflows that read, decide and act']),
    col('ai-solutions/', ['Predictive Analytics|Forecasting and decision intelligence', 'AI-Powered SaaS|AI-native products, built to scale', 'AI-Based Business Intelligence|Ask questions of your data in plain language']),
  ], { kicker: 'Solution spotlight', title: 'Enterprise AI, governed from day one.', text: 'Security, evaluation and cost controls built into the platform, not bolted on.', cta: 'See Enterprise AI', path: 'ai-solutions/enterprise-ai/' }),
  entry('Industries', 'industries/', [
    col('industries/', ['Healthcare', 'Finance', 'Manufacturing', 'Retail']),
    col('industries/', ['Real Estate', 'Logistics', 'Education', 'Automotive']),
    col('industries/', ['Insurance', 'Jewellery']),
  ], { kicker: 'Sample case study', title: 'Placeholder: claims triage for an insurer.', text: 'A clearly marked sample showing how a case study will be presented.', cta: 'View case studies', path: 'case-studies/' }),
  entry('Technologies', 'technologies/', [
    col('technologies/', ['OpenAI', 'Anthropic', 'Google Gemini', 'Meta Llama']),
    col('technologies/', ['LangChain', 'PyTorch', 'TensorFlow', 'Python']),
    col('technologies/', ['AWS', 'Microsoft Azure', 'Google Cloud']),
  ]),
  { label: 'Case Studies', href: `${BASE}case-studies/` },
  entry('Resources', 'resources/', [
    col('', ['Blog|Engineering notes and industry insight', 'Case Studies|Sample projects and outcomes']),
    col('', ['AI Readiness Guide|Placeholder guide|resources/ai-readiness-guide', 'Glossary|AI terms, explained plainly|resources/glossary']),
  ]),
  entry('Company', 'about/', [
    col('', ['About Us|Who we are and how we work|about', 'Our Process|From discovery to optimisation|about/process']),
    col('', ['Careers|Join the engineering team', 'Contact Us|Start a conversation|contact']),
  ]),
];
