// Original illustrations, inline SVG: no network requests, sharp at any size.

export function Portrait({ person, className = '', eager = false }) {
  const { name, photo, look } = person
  if (photo)
    return <img src={photo} alt={name} width="400" height="480" loading={eager ? 'eager' : 'lazy'} decoding="async" className={`object-cover ${className}`} />
  const { skin, hair, top, bg, style, glasses, beard } = look
  return (
    <svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label={`Illustrated portrait placeholder for ${name}`}>
      <rect width="200" height="240" fill={bg} />
      <circle cx="100" cy="98" r="78" fill="#fff" opacity=".45" />
      {style === 'long' && <path d="M52 100c0-70 96-70 96 0 0 34 8 62 14 78H38c6-16 14-44 14-78z" fill={hair} />}
      {style === 'bob' && <path d="M54 98c0-66 92-66 92 0v48H54z" fill={hair} />}
      {style === 'bun' && <circle cx="100" cy="40" r="22" fill={hair} />}
      <path d="M28 240c4-52 34-70 72-70s68 18 72 70z" fill={top} />
      <path d="M86 138h28v34c-8 12-20 12-28 0z" fill={skin} />
      <ellipse cx="100" cy="103" rx="40" ry="48" fill={skin} />
      {beard && <path d="M62 108c2 34 20 48 38 48s36-14 38-48c-8 16-18 14-38 14s-30 2-38-14z" fill={hair} />}
      {style === 'turban' ? (
        <path d="M57 90C50 46 76 30 100 30s50 16 43 60c-12-20-26-26-43-28-17 2-31 8-43 28z" fill="#315fcb" />
      ) : (
        <path d="M59 98c-6-32 12-52 41-52s47 20 41 52c-6-16-10-24-18-30-14 12-38 16-56 12-3 5-6 10-8 18z" fill={hair} />
      )}
      <g fill="#241c1a">
        <circle cx="84" cy="103" r="3.2" /><circle cx="116" cy="103" r="3.2" />
      </g>
      <path d="M77 93q7-4 14 0M109 93q7-4 14 0M100 107l-3 13h6" fill="none" stroke="#241c1a" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
      <path d="M89 131q11 8 22 0" fill="none" stroke={beard ? '#fff' : '#7a3b33'} strokeWidth="2.6" strokeLinecap="round" />
      {glasses && <path d="M72 103a12 10 0 1 0 24 0 12 10 0 1 0-24 0m32 0a12 10 0 1 0 24 0 12 10 0 1 0-24 0M96 101q4-3 8 0" fill="none" stroke="#172b4d" strokeWidth="2.2" />}
      <path d="M82 176l18 24 18-24" fill="none" stroke="#fff" strokeWidth="4" opacity=".7" />
    </svg>
  )
}

function Student({ x, y, skin, hair, top, flip }) {
  return (
    <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''}`}>
      <path d="M-52 120c0-52 20-72 52-72s52 20 52 72z" fill={top} />
      <circle cx="0" cy="22" r="28" fill={skin} />
      <path d="M-30 24c-4-44 62-48 60-2-14-2-26-10-32-20-6 12-16 20-28 22z" fill={hair} />
    </g>
  )
}

export function StudyScene({ className = '' }) {
  return (
    <svg viewBox="0 0 520 600" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustration of students studying together beside a tall library window">
      <rect width="520" height="600" fill="#e9dfcc" />
      <path d="M120 400V200a140 140 0 0 1 280 0v200z" fill="#cfe0ee" />
      <circle cx="330" cy="150" r="34" fill="#f2c28f" />
      <path d="M120 330q60-50 130-18t150-30v118H120z" fill="#a9bfa8" />
      <path d="M120 400V200a140 140 0 0 1 280 0v200M260 60v340M120 210h280M120 310h280" fill="none" stroke="#fff" strokeWidth="9" />
      {[0, 1].map((s) => (
        <g key={s} transform={`translate(${s ? 424 : 12} 90)`}>
          <rect width="84" height="330" fill="#8b6248" />
          {[0, 1, 2, 3].map((r) => (
            <g key={r} transform={`translate(6 ${12 + r * 80})`}>
              {['#172b4d', '#d88a48', '#315fcb', '#f7f5ef', '#2f6b5e', '#8a3f4d'].map((c, i) => (
                <rect key={c} x={i * 12} y={(i * 7 + r * 5) % 14} width="10" height={62 - ((i * 7 + r * 5) % 14)} fill={c} />
              ))}
              <rect y="62" width="72" height="6" fill="#6d4b37" />
            </g>
          ))}
        </g>
      ))}
      <Student x={150} y={360} skin="#b9784f" hair="#1f1a1c" top="#315fcb" />
      <Student x={370} y={356} skin="#d5a077" hair="#33231f" top="#d88a48" flip />
      <Student x={262} y={392} skin="#c68a5e" hair="#221b1b" top="#172b4d" />
      <rect y="478" width="520" height="26" fill="#a9764f" />
      <rect y="504" width="520" height="96" fill="#8b6248" />
      <path d="M205 476q28-16 56 0 28-16 56 0v-12q-28-18-56-2-28-16-56 2z" fill="#fff" stroke="#c9c2b2" />
      <g transform="translate(74 440)"><rect width="70" height="12" fill="#315fcb" /><rect x="4" y="12" width="66" height="12" fill="#f7f5ef" /><rect x="-4" y="24" width="72" height="14" fill="#d88a48" /></g>
      <g transform="translate(410 434)"><rect width="30" height="44" rx="4" fill="#f7f5ef" /><path d="M8 0L2-28M16 0l2-34M23 0l8-26" stroke="#172b4d" strokeWidth="4" /></g>
    </svg>
  )
}

export function ClassroomScene({ className = '' }) {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Illustration of a teacher explaining a graph to a small class">
      <rect width="600" height="420" fill="#eee7d8" />
      <rect x="70" y="40" width="390" height="220" rx="6" fill="#1f3d36" stroke="#a9764f" strokeWidth="12" />
      <g stroke="#f7f5ef" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M110 215V80M110 215h160" /><path d="M115 205q70 0 90-60t60-55" stroke="#f2c28f" />
        <path d="M300 100h120M300 130h90M300 160h105" opacity=".7" />
      </g>
      <g transform="translate(505 110)">
        <path d="M-40 240V100c0-30 18-42 40-42s40 12 40 42v140z" fill="#315fcb" />
        <path d="M-30 100L-96 66" stroke="#315fcb" strokeWidth="20" strokeLinecap="round" />
        <circle cx="-102" cy="63" r="10" fill="#b9784f" />
        <circle cy="28" r="30" fill="#b9784f" />
        <path d="M-32 30c-6-52 70-52 64 0-12-6-24-14-30-26-8 14-20 22-34 26z" fill="#1f1a1c" />
      </g>
      <Student x={110} y={300} skin="#d5a077" hair="#33231f" top="#d88a48" />
      <Student x={250} y={310} skin="#a96c47" hair="#1c1b22" top="#172b4d" />
      <Student x={390} y={298} skin="#c68a5e" hair="#221b1b" top="#2f6b5e" />
      <rect y="390" width="600" height="30" fill="#8b6248" />
    </svg>
  )
}
