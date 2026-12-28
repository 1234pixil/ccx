// Secret: type "ccx" anywhere on the site (not in a text box)
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let k='';
const party=()=>{if(calm)return;const C=['#ff9a0a','#27c04d','#1fb0ff','#ff2f86','#fff'];
 for(let i=0;i<90;i++){const d=document.createElement('div');d.className='conf';d.style.cssText=`left:${Math.random()*100}vw;background:${C[i%5]};--x:${Math.random()*200-100}px;--r:${Math.random()*1400}deg;--d:${1.8+Math.random()*2}s`;document.body.append(d);setTimeout(()=>d.remove(),4200)}
 const s=document.createElement('div');s.className='fly';s.innerHTML=`<svg viewBox="0 0 120 190" aria-hidden="true"><path d="M44 146h32l-16 42z" fill="#ffc531"/><path d="M32 92L6 138l30-6zM88 92l26 46-30-6z" fill="#ff9a0a"/><path d="M60 4c34 30 38 92 22 142H38C22 96 26 34 60 4z" fill="#fff"/><path d="M60 4c34 30 38 92 22 142H64C78 96 78 40 60 4z" fill="#b9c4f5"/><path d="M60 4c14 12 22 28 26 44H34C38 32 46 16 60 4z" fill="#ff9a0a"/><circle cx="60" cy="78" r="16" fill="#1231a8"/><circle cx="60" cy="78" r="10" fill="#7fd0ff"/></svg>`;document.body.append(s);setTimeout(()=>s.remove(),2400)};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;k=(k+e.key.toLowerCase()).slice(-3);if(k=='ccx')party()});
}
