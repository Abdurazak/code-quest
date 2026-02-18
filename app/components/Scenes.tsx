export function SceneVariables() {
  return (
    <svg className="w-full" height={170} viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="s0sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a3a6e" />
          <stop offset="100%" stopColor="#2d6abf" />
        </linearGradient>
      </defs>
      <rect width={700} height={170} fill="url(#s0sky)" />
      <rect x={0} y={130} width={700} height={40} fill="#3a8a2a" />
      <rect x={0} y={125} width={700} height={10} fill="#4aaa35" />
      <ellipse cx={100} cy={35} rx={50} ry={18} fill="white" opacity={0.9} />
      <ellipse cx={130} cy={28} rx={38} ry={18} fill="white" opacity={0.9} />
      <ellipse cx={580} cy={45} rx={45} ry={16} fill="white" opacity={0.8} />
      {/* Box: name */}
      <rect x={90} y={75} width={110} height={55} fill="#f5c842" rx={6} stroke="#d4a010" strokeWidth={2} />
      <rect x={90} y={75} width={110} height={20} fill="#d4a010" rx={6} />
      <rect x={90} y={90} width={110} height={5} fill="#d4a010" />
      <text x={145} y={91} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={10} fontWeight={800} fill="white">name</text>
      <text x={145} y={118} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={13} fontWeight={800} fill="#7a4f00">&quot;Byte&quot;</text>
      {/* Box: coins */}
      <rect x={295} y={75} width={110} height={55} fill="#f5c842" rx={6} stroke="#d4a010" strokeWidth={2} />
      <rect x={295} y={75} width={110} height={20} fill="#d4a010" rx={6} />
      <rect x={295} y={90} width={110} height={5} fill="#d4a010" />
      <text x={350} y={91} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={10} fontWeight={800} fill="white">coins</text>
      <text x={350} y={118} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={18} fontWeight={900} fill="#7a4f00">10</text>
      {/* Box: hasSword */}
      <rect x={500} y={75} width={110} height={55} fill="#f5c842" rx={6} stroke="#d4a010" strokeWidth={2} />
      <rect x={500} y={75} width={110} height={20} fill="#d4a010" rx={6} />
      <rect x={500} y={90} width={110} height={5} fill="#d4a010" />
      <text x={555} y={91} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={10} fontWeight={800} fill="white">hasSword</text>
      <text x={555} y={118} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={13} fontWeight={800} fill="#7a4f00">true</text>
      {/* Fox */}
      <g transform="translate(350,100)">
        <circle cx={0} cy={-18} r={14} fill="#ff9f43" />
        <polygon points="-8,-28 -14,-44 -2,-30" fill="#ff9f43" />
        <polygon points="8,-28 14,-44 2,-30" fill="#ff9f43" />
        <ellipse cx={-4} cy={-19} rx={3} ry={4} fill="#2c3e50" />
        <ellipse cx={4} cy={-19} rx={3} ry={4} fill="#2c3e50" />
        <ellipse cx={0} cy={-13} rx={4} ry={3} fill="#ff6b6b" />
        <rect x={-6} y={-4} width={12} height={16} fill="#ff9f43" rx={2} />
        <rect x={-10} y={-4} width={5} height={18} fill="#ff9f43" rx={2} />
        <rect x={5} y={-4} width={5} height={18} fill="#ff9f43" rx={2} />
      </g>
      <text x={145} y={165} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={11} fontWeight={800} fill="rgba(255,255,255,0.7)">📦 variable!</text>
      <text x={350} y={165} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={11} fontWeight={800} fill="rgba(255,255,255,0.7)">📦 variable!</text>
      <text x={555} y={165} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={11} fontWeight={800} fill="rgba(255,255,255,0.7)">📦 variable!</text>
    </svg>
  );
}

export function SceneLoops() {
  const positions = [80, 195, 310, 425, 540];
  return (
    <svg className="w-full" height={170} viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d2b0d" />
          <stop offset="100%" stopColor="#1a4a1a" />
        </linearGradient>
      </defs>
      <rect width={700} height={170} fill="url(#s1sky)" />
      <rect x={0} y={130} width={700} height={40} fill="#1a3d10" />
      {positions.map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={128} rx={22} ry={7} fill="#c0392b" opacity={0.8} />
          <rect x={x - 5} y={105} width={10} height={25} fill="#ecf0e1" />
          <ellipse cx={x} cy={108} rx={22} ry={15} fill="#e74c3c" />
          <ellipse cx={x - 8} cy={104} rx={4} ry={3} fill="white" opacity={0.7} />
          <ellipse cx={x + 5} cy={102} rx={3} ry={2.5} fill="white" opacity={0.7} />
          <ellipse cx={x} cy={128} rx={20} ry={6} fill="#2980b9" opacity={0.6} />
          <text x={x} y={148} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={11} fontWeight={800} fill="rgba(255,255,255,0.6)">i={i}</text>
        </g>
      ))}
      <path d="M 60 75 C 60 50, 200 50, 200 75" stroke="#f1c40f" strokeWidth={2.5} fill="none" strokeDasharray="6 4" opacity={0.8} />
      <path d="M 175 75 C 175 50, 315 50, 315 75" stroke="#f1c40f" strokeWidth={2.5} fill="none" strokeDasharray="6 4" opacity={0.8} />
      <path d="M 290 75 C 290 50, 430 50, 430 75" stroke="#f1c40f" strokeWidth={2.5} fill="none" strokeDasharray="6 4" opacity={0.8} />
      <path d="M 405 75 C 405 50, 545 50, 545 75" stroke="#f1c40f" strokeWidth={2.5} fill="none" strokeDasharray="6 4" opacity={0.8} />
      <text x={350} y={45} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={14} fill="#f1c40f">🔁 loop repeats!</text>
      <g transform="translate(80,118)">
        <circle cx={0} cy={-18} r={12} fill="#ff9f43" />
        <polygon points="-7,-27 -12,-40 -2,-28" fill="#ff9f43" />
        <polygon points="7,-27 12,-40 2,-28" fill="#ff9f43" />
        <ellipse cx={-3} cy={-19} rx={2.5} ry={3.5} fill="#2c3e50" />
        <ellipse cx={3} cy={-19} rx={2.5} ry={3.5} fill="#2c3e50" />
        <rect x={-5} y={-6} width={10} height={14} fill="#ff9f43" rx={2} />
        <rect x={-8} y={-5} width={4} height={14} fill="#ff9f43" rx={2} />
        <rect x={4} y={-5} width={4} height={14} fill="#ff9f43" rx={2} />
      </g>
    </svg>
  );
}

export function SceneFunctions() {
  return (
    <svg className="w-full" height={170} viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0a00" />
          <stop offset="100%" stopColor="#3d1500" />
        </linearGradient>
        <linearGradient id="lava" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e74c3c" />
          <stop offset="50%" stopColor="#f39c12" />
          <stop offset="100%" stopColor="#e74c3c" />
        </linearGradient>
      </defs>
      <rect width={700} height={170} fill="url(#s2sky)" />
      <rect x={0} y={105} width={700} height={65} fill="url(#lava)" />
      <circle cx={150} cy={125} r={12} fill="#f39c12" opacity={0.6} />
      <circle cx={350} cy={135} r={8} fill="#e74c3c" opacity={0.5} />
      <circle cx={550} cy={120} r={10} fill="#f39c12" opacity={0.6} />
      <rect x={240} y={100} width={220} height={12} fill="#8B4513" rx={3} />
      <rect x={240} y={100} width={220} height={5} fill="#A0522D" rx={2} />
      {[250, 285, 320, 355, 390, 420, 450].map((x) => (
        <g key={x}>
          <rect x={x} y={96} width={4} height={20} fill="#6B3A2A" />
          <rect x={x} y={108} width={20} height={4} fill="#8B4513" opacity={0.7} />
        </g>
      ))}
      <rect x={0} y={0} width={220} height={115} fill="#4a2800" />
      <rect x={480} y={0} width={220} height={115} fill="#4a2800" />
      <rect x={0} y={105} width={220} height={10} fill="#5a3400" />
      <rect x={480} y={105} width={220} height={10} fill="#5a3400" />
      <rect x={245} y={55} width={210} height={38} fill="rgba(255,107,53,0.15)" rx={8} stroke="#ff6b35" strokeWidth={1.5} strokeDasharray="5 3" />
      <text x={350} y={73} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={13} fill="#ff9f43">⚙️ buildBridge()</text>
      <text x={350} y={88} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={10} fontWeight={800} fill="rgba(255,159,67,0.7)">the spell that built this!</text>
      <g transform="translate(170,93)">
        <circle cx={0} cy={-18} r={12} fill="#ff9f43" />
        <polygon points="-7,-27 -12,-40 -2,-28" fill="#ff9f43" />
        <polygon points="7,-27 12,-40 2,-28" fill="#ff9f43" />
        <ellipse cx={-3} cy={-19} rx={2.5} ry={3.5} fill="#2c3e50" />
        <ellipse cx={3} cy={-19} rx={2.5} ry={3.5} fill="#2c3e50" />
        <rect x={-5} y={-6} width={10} height={14} fill="#ff9f43" rx={2} />
        <rect x={-8} y={-5} width={4} height={14} fill="#ff9f43" rx={2} />
        <rect x={4} y={-5} width={4} height={14} fill="#ff9f43" rx={2} />
      </g>
    </svg>
  );
}

export function SceneIfElse() {
  return (
    <svg className="w-full" height={170} viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="s3sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a1a2e" />
          <stop offset="100%" stopColor="#1a2e4a" />
        </linearGradient>
      </defs>
      <rect width={700} height={170} fill="url(#s3sky)" />
      <rect x={0} y={128} width={700} height={42} fill="#1a2e0a" />
      <path d="M 350 130 Q 250 115 150 120" stroke="#52C41A" strokeWidth={22} fill="none" opacity={0.3} strokeLinecap="round" />
      <path d="M 350 130 Q 250 115 150 120" stroke="#52C41A" strokeWidth={4} fill="none" opacity={0.8} strokeDasharray="8 5" strokeLinecap="round" />
      <path d="M 350 130 Q 450 115 550 120" stroke="#e74c3c" strokeWidth={22} fill="none" opacity={0.3} strokeLinecap="round" />
      <path d="M 350 130 Q 450 115 550 120" stroke="#e74c3c" strokeWidth={4} fill="none" opacity={0.8} strokeDasharray="8 5" strokeLinecap="round" />
      <rect x={100} y={68} width={145} height={42} fill="rgba(82,196,26,0.2)" rx={10} stroke="#52C41A" strokeWidth={2} />
      <text x={172} y={87} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={13} fill="#52C41A">✅ if gems ≥ 5</text>
      <text x={172} y={103} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={11} fontWeight={800} fill="#52C41A">→ Enter castle! 🏰</text>
      <rect x={455} y={68} width={145} height={42} fill="rgba(231,76,60,0.2)" rx={10} stroke="#e74c3c" strokeWidth={2} />
      <text x={527} y={87} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={13} fill="#e74c3c">❌ else</text>
      <text x={527} y={103} textAnchor="middle" fontFamily="Nunito,sans-serif" fontSize={11} fontWeight={800} fill="#e74c3c">→ Run away! 🏃</text>
      <polygon points="350,38 395,90 350,128 305,90" fill="#1e3a5f" stroke="#f1c40f" strokeWidth={2.5} />
      <text x={350} y={82} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={11} fill="#f1c40f">gems</text>
      <text x={350} y={98} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={11} fill="#f1c40f">≥ 5?</text>
      <g transform="translate(350,118)">
        <circle cx={0} cy={-18} r={12} fill="#ff9f43" />
        <polygon points="-7,-27 -12,-40 -2,-28" fill="#ff9f43" />
        <polygon points="7,-27 12,-40 2,-28" fill="#ff9f43" />
        <ellipse cx={-3} cy={-19} rx={2.5} ry={3.5} fill="#2c3e50" />
        <ellipse cx={3} cy={-19} rx={2.5} ry={3.5} fill="#2c3e50" />
        <rect x={-5} y={-6} width={10} height={14} fill="#ff9f43" rx={2} />
        <rect x={-8} y={-5} width={4} height={14} fill="#ff9f43" rx={2} />
        <rect x={4} y={-5} width={4} height={14} fill="#ff9f43" rx={2} />
      </g>
      <text x={352} y={27} textAnchor="middle" fontSize={20}>🐉</text>
    </svg>
  );
}

export function SceneObjects() {
  return (
    <svg className="w-full" height={170} viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120820" />
          <stop offset="100%" stopColor="#1e1038" />
        </linearGradient>
      </defs>
      <rect width={700} height={170} fill="url(#s4sky)" />
      <rect x={250} y={20} width={200} height={115} fill="#2d1a5e" rx={4} />
      <rect x={250} y={10} width={40} height={30} fill="#3a2070" rx={2} />
      <rect x={410} y={10} width={40} height={30} fill="#3a2070" rx={2} />
      <rect x={325} y={0} width={50} height={35} fill="#3a2070" rx={2} />
      <rect x={290} y={60} width={30} height={30} fill="#f1c40f" rx={4} opacity={0.8} />
      <rect x={380} y={60} width={30} height={30} fill="#9b59b6" rx={4} opacity={0.8} />
      <rect x={335} y={55} width={30} height={40} fill="#2980b9" rx={4} opacity={0.8} />
      <rect x={440} y={18} width={200} height={138} fill="#0f1530" rx={10} stroke="#9b59b6" strokeWidth={2} />
      <rect x={440} y={18} width={200} height={32} fill="#9b59b6" rx={10} />
      <rect x={440} y={38} width={200} height={12} fill="#9b59b6" />
      <text x={540} y={39} textAnchor="middle" fontFamily="Fredoka One,cursive" fontSize={13} fill="white">🦊 byte {`{ }`}</text>
      <text x={458} y={68} fontFamily="monospace" fontSize={11} fill="#79d4f1">name:</text>
      <text x={510} y={68} fontFamily="monospace" fontSize={11} fill="#f9c97c">&quot;Byte&quot;</text>
      <text x={458} y={86} fontFamily="monospace" fontSize={11} fill="#79d4f1">gems:</text>
      <text x={506} y={86} fontFamily="monospace" fontSize={11} fill="#aae498">12</text>
      <text x={458} y={104} fontFamily="monospace" fontSize={11} fill="#79d4f1">health:</text>
      <text x={516} y={104} fontFamily="monospace" fontSize={11} fill="#aae498">100</text>
      <text x={458} y={122} fontFamily="monospace" fontSize={11} fill="#79d4f1">hasSword:</text>
      <text x={542} y={122} fontFamily="monospace" fontSize={11} fill="#a87ada">true</text>
      <text x={458} y={148} fontFamily="monospace" fontSize={10} fill="#6e8398">← use dot to get</text>
      <text x={458} y={160} fontFamily="monospace" fontSize={10} fill="#6e8398">byte.health = 100</text>
      <g transform="translate(160,125)">
        <circle cx={0} cy={-18} r={14} fill="#ff9f43" />
        <polygon points="-8,-28 -14,-44 -2,-30" fill="#ff9f43" />
        <polygon points="8,-28 14,-44 2,-30" fill="#ff9f43" />
        <ellipse cx={-4} cy={-19} rx={3} ry={4} fill="#2c3e50" />
        <ellipse cx={4} cy={-19} rx={3} ry={4} fill="#2c3e50" />
        <ellipse cx={0} cy={-13} rx={4} ry={3} fill="#ff6b6b" />
        <rect x={-6} y={-4} width={12} height={16} fill="#ff9f43" rx={2} />
        <rect x={-10} y={-4} width={5} height={18} fill="#ff9f43" rx={2} />
        <rect x={5} y={-4} width={5} height={18} fill="#ff9f43" rx={2} />
        <polygon points="0,-32 -10,-52 10,-52" fill="#e74c3c" />
        <line x1={-10} y1={-52} x2={10} y2={-52} stroke="#f1c40f" strokeWidth={2} />
        <text x={-30} y={-45} fontSize={12}>⭐</text>
        <text x={20} y={-50} fontSize={10}>✨</text>
      </g>
      <rect x={0} y={135} width={700} height={35} fill="#1a0a38" />
    </svg>
  );
}

export const scenes = [
  SceneVariables,
  SceneLoops,
  SceneFunctions,
  SceneIfElse,
  SceneObjects,
];
