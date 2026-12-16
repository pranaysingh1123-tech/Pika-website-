(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('pikaThunderbolt')) return;

  const style = document.createElement('style');
  style.textContent = `
    #pikaThunderbolt{position:fixed;right:clamp(10px,3vw,38px);bottom:14px;width:min(230px,42vw);height:230px;z-index:30;pointer-events:none;opacity:0;transform:translateX(120%)}
    #pikaThunderbolt .pika-mascot{position:absolute;right:0;bottom:0;width:100%;height:auto;filter:drop-shadow(0 8px 18px #0009)}
    #pikaThunderbolt .pika-bolt{position:absolute;width:100%;height:100%;inset:0;overflow:visible;opacity:0;filter:drop-shadow(0 0 9px #ffe34d) drop-shadow(0 0 20px #ff3452)}
    #pikaThunderbolt .pika-bolt path{fill:#fff36a;stroke:#ffcc24;stroke-width:5;stroke-linejoin:round}
    #pikaThunderbolt.is-running{animation:pikaArrive 1s cubic-bezier(.2,.8,.2,1) forwards,pikaHop .55s 1.05s ease-in-out 2}
    #pikaThunderbolt.is-running .pika-bolt{animation:pikaZap .75s 2.05s ease-out forwards}
    #pikaThunderbolt.is-running .pika-mascot{animation:pikaCheeks .7s 1.75s ease-in-out 2}
    @keyframes pikaArrive{to{opacity:1;transform:translateX(0)}}
    @keyframes pikaHop{0%,100%{translate:0 0}50%{translate:0 -24px}}
    @keyframes pikaZap{0%{opacity:0;transform:scale(.65);transform-origin:75% 55%}12%,72%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.06)}}
    @keyframes pikaCheeks{0%,100%{filter:drop-shadow(0 8px 18px #0009)}50%{filter:drop-shadow(0 0 22px #ffdc35) drop-shadow(0 8px 18px #0009)}}
    @media(max-width:580px){#pikaThunderbolt{width:145px;height:155px;right:8px;bottom:8px}}
    @media(prefers-reduced-motion:reduce){#pikaThunderbolt{display:none}}
  `;
  document.head.appendChild(style);

  const scene = document.createElement('div');
  scene.id = 'pikaThunderbolt';
  scene.setAttribute('aria-hidden','true');
  scene.innerHTML = `
    <svg class="pika-bolt" viewBox="0 0 260 240" aria-hidden="true">
      <path d="M188 5 118 104 157 105 65 226 103 137 70 139Z"/>
      <path d="M226 78 199 111 216 112 183 160 194 124 177 124Z" opacity=".9"/>
    </svg>
    <svg class="pika-mascot" viewBox="0 0 240 235" role="img" aria-label="Pikachu charging a thunderbolt">
      <g stroke="#8e641b" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <path fill="#ffd83d" d="M72 72 49 8 Q46 1 57 5 L100 48 Q120 39 141 48 L181 7 Q191 1 189 15 L178 83 Q197 109 189 151 Q181 198 130 207 Q79 211 54 174 Q31 139 48 101Z"/>
        <path fill="#28221c" d="M49 8 69 29 57 5Z M181 7 189 15 178 31Z" stroke="#28221c"/>
        <path fill="#ffd83d" d="M58 157 24 175 37 190 64 178 Q83 207 116 209 L112 229 131 229 139 207 Q166 202 182 180 L211 191 222 175 187 153"/>
        <path fill="#9d5423" d="M63 173 77 183 70 194 56 184Z M163 180 177 168 186 180 174 192Z" stroke="none"/>
        <path fill="#ff534f" d="M54 119 Q42 105 34 117 Q29 137 52 143 Q65 137 54 119Z M177 119 Q190 105 199 117 Q203 137 180 143 Q166 137 177 119Z" stroke="#d93c38"/>
        <path fill="#fff" d="M83 105 Q93 95 101 108 L98 124 Q89 132 83 119Z M137 108 Q147 95 156 105 L156 119 Q149 132 140 124Z" stroke="#4a3923"/>
        <ellipse cx="94" cy="114" rx="4" ry="8" fill="#27221d" stroke="none"/><ellipse cx="146" cy="114" rx="4" ry="8" fill="#27221d" stroke="none"/>
        <path d="M111 144 Q120 151 129 144 M119 145 115 153 123 154" fill="none"/>
        <path d="M82 78 Q93 67 104 78 M137 78 Q148 67 159 78" fill="none" stroke="#f4b927"/>
      </g>
      <g fill="none" stroke="#fff06a" stroke-width="5" stroke-linecap="round"><path d="M24 92 10 78 M216 95 231 78 M22 147 7 153 M211 147 229 154"/></g>
    </svg>`;
  document.body.appendChild(scene);
  window.setTimeout(() => {
    scene.classList.add('is-running');
    window.setTimeout(() => scene.remove(), 5200);
  }, 900);
})();