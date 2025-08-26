const msgs = document.getElementById('msgs');
const form = document.getElementById('form');
const input = document.getElementById('input');
const sendBtn = document.getElementById('send');
const modelSel = document.getElementById('model');
const clearBtn = document.getElementById('clear');
document.getElementById('year').textContent = new Date().getFullYear();

const LS_KEY = 'steinpan_chat';
let chat = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
renderAll();

function push(role, text){
  const m = { role, text, t: Date.now() };
  chat.push(m);
  localStorage.setItem(LS_KEY, JSON.stringify(chat));
  render(m);
}

function render(m){
  const li = document.createElement('li');
  li.className = 'msg ' + (m.role==='user'?'me':'');
  li.innerHTML = `
    <div class="bubble">
      <div class="meta">${m.role==='user'?'أنت':'Nantoris 🤖'} • ${new Date(m.t).toLocaleTimeString()}</div>
      <div class="${/`|\n/.test(m.text)?'code':''}">${escapeHtml(m.text).replace(/\n/g,'<br>')}</div>
    </div>`;
  msgs.appendChild(li);
  msgs.scrollTop = msgs.scrollHeight;
}

function renderAll(){
  msgs.innerHTML='';
  chat.forEach(render);
  msgs.scrollTop = msgs.scrollHeight;
}

function escapeHtml(s){return (s||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}

clearBtn.addEventListener('click', ()=>{
  if(confirm('مسح المحادثة؟')){
    chat = []; localStorage.removeItem(LS_KEY); renderAll();
  }
});

form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const text = (input.value||'').trim();
  if(!text) return;
  push('user', text);
  input.value=''; input.focus();

  try{
    const r = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // لو فعلت سر مشترك في البروكسي أضفه هنا:
        // 'X-Client-Secret': 'YOUR_CLIENT_SHARED_SECRET'
      },
      body: JSON.stringify({ model: modelSel.value, message: text })
    });
    const j = await r.json();
    const out = j?.candidates?.[0]?.content?.parts?.map(p=>p.text).join('\n') || j?.text || JSON.stringify(j,null,2);
    push('assistant', out);
  }catch(err){
    push('assistant', '❌ خطأ في الاتصال: ' + (err.message || err));
  }
});
