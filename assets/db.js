// Publishable key: safe in the browser. Row Level Security protects the data.
window.db = supabase.createClient('https://xsvuguwwbfpzsykcryqx.supabase.co', 'sb_publishable_rJN1y7X_lbv8_925brq-eg_jvzfuKuQ');
window.el = (tag, text, parent) => { const e = document.createElement(tag); if (text) e.textContent = text; if (parent) parent.append(e); return e; };
