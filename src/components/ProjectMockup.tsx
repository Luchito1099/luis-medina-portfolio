import type { MockupKind } from '../data/projects';

/** Illustrative interface previews drawn in SVG. They contain no real data. */
const INK = '#17191D', LINE = '#E7EAF0', SOFT = '#F4F6F8', BLUE = '#2869E8', GREY = '#C9D2E0';

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 300" className="mockup h-auto w-full" aria-hidden="true">
      <rect x="0.5" y="0.5" width="479" height="299" rx="6" fill="#fff" stroke={LINE} />
      <circle cx="22" cy="20" r="4" fill={LINE} /><circle cx="36" cy="20" r="4" fill={LINE} /><circle cx="50" cy="20" r="4" fill={LINE} />
      <line x1="0" y1="40" x2="480" y2="40" stroke={LINE} />
      {children}
    </svg>
  );
}
const Bar = ({ x, y, w, h = 6, c = GREY, o = 1 }: { x: number; y: number; w: number; h?: number; c?: string; o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} opacity={o} />
);

function Dashboard() {
  const bars = [44, 62, 50, 78, 66, 92, 84, 104];
  return (
    <Frame>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={20 + i * 150} y="56" width="140" height="64" rx="12" fill={SOFT} />
          <Bar x={34 + i * 150} y={70} w={54} />
          <Bar x={34 + i * 150} y={86} w={78} h={14} c={INK} />
          <Bar x={120 + i * 150} y={89} w={26} h={8} c={i === 1 ? BLUE : GREY} />
        </g>
      ))}
      <rect x="20" y="134" width="290" height="146" rx="12" fill="#fff" stroke={LINE} />
      <Bar x={34} y={148} w={90} c={INK} o={0.8} />
      {bars.map((h, i) => <rect key={i} x={40 + i * 32} y={264 - h} width="18" height={h} rx="5" fill={i === 5 ? BLUE : INK} opacity={i === 5 ? 1 : 0.16} />)}
      <rect x="320" y="134" width="140" height="146" rx="12" fill="#fff" stroke={LINE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}><Bar x={334} y={152 + i * 25} w={50} /><Bar x={394} y={152 + i * 25} w={52 - i * 8} c={i === 0 ? BLUE : INK} o={i === 0 ? 1 : 0.7} /></g>
      ))}
    </Frame>
  );
}

function Report() {
  const steps = [20, 136, 252, 368];
  return (
    <Frame>
      {steps.map((x, i) => (
        <g key={x}>
          <rect x={x} y="60" width="92" height="56" rx="12" fill={i === 2 ? INK : SOFT} />
          <circle cx={x + 20} cy={80} r="6" fill={i === 2 ? BLUE : GREY} />
          <Bar x={x + 14} y={96} w={56} c={i === 2 ? '#fff' : INK} o={i === 2 ? 0.9 : 0.7} />
          {i < 3 && <path d={`M${x + 96} 88h16`} stroke={BLUE} strokeWidth="2" strokeLinecap="round" className="flow" />}
        </g>
      ))}
      <rect x="20" y="134" width="270" height="146" rx="12" fill="#fff" stroke={LINE} />
      <Bar x={36} y={150} w={110} h={9} c={INK} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1="36" y1={176 + i * 25} x2="274" y2={176 + i * 25} stroke={LINE} />
          <Bar x={36} y={185 + i * 25} w={70} /><Bar x={130} y={185 + i * 25} w={40} c={INK} o={0.7} /><Bar x={200} y={185 + i * 25} w={30} />
          <circle cx="262" cy={188 + i * 25} r="5" fill={i === 2 ? '#DE9400' : BLUE} />
        </g>
      ))}
      <rect x="304" y="134" width="156" height="146" rx="12" fill={SOFT} />
      <Bar x={320} y={152} w={64} c={INK} o={0.8} />
      {[0, 1, 2].map((i) => (
        <g key={i}><rect x="320" y={172 + i * 34} width="124" height="26" rx="8" fill="#fff" /><circle cx="334" cy={185 + i * 34} r="5" fill={i === 0 ? BLUE : GREY} /><Bar x={346} y={182 + i * 34} w={70 - i * 10} /></g>
      ))}
    </Frame>
  );
}

function Copilot() {
  return (
    <Frame>
      <rect x="0.5" y="40" width="130" height="259.5" fill={SOFT} />
      <Bar x={18} y={60} w={70} c={INK} o={0.8} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="14" y={82 + i * 34} width="102" height="26" rx="8" fill={i === 0 ? '#fff' : 'transparent'} stroke={i === 0 ? LINE : 'none'} />)}
      {[0, 1, 2, 3].map((i) => <Bar key={i} x={26} y={92 + i * 34} w={62 - i * 6} c={i === 0 ? INK : GREY} />)}
      <rect x="270" y="58" width="190" height="40" rx="14" fill={INK} />
      <Bar x={286} y={70} w={150} c="#fff" o={0.9} /><Bar x={286} y={82} w={96} c="#fff" o={0.5} />
      <rect x="148" y="112" width="250" height="104" rx="14" fill="#fff" stroke={LINE} />
      <path d="M166 128l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={BLUE} />
      <Bar x={186} y={132} w={190} c={INK} o={0.75} /><Bar x={164} y={150} w={216} /><Bar x={164} y={164} w={180} />
      <rect x="164" y="184" width="74" height="20" rx="10" fill={SOFT} /><Bar x={176} y={191} w={50} c={BLUE} />
      <rect x="246" y="184" width="74" height="20" rx="10" fill={SOFT} /><Bar x={258} y={191} w={50} c={BLUE} />
      <rect x="148" y="246" width="312" height="36" rx="18" fill="#fff" stroke={LINE} />
      <Bar x={166} y={261} w={120} /><circle cx="440" cy="264" r="11" fill={BLUE} />
    </Frame>
  );
}

function Platform() {
  return (
    <Frame>
      <rect x="0.5" y="40" width="64" height="259.5" fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="20" y={60 + i * 40} width="24" height="24" rx="8" fill={i === 1 ? BLUE : '#fff'} opacity={i === 1 ? 1 : 0.14} />)}
      <Bar x={84} y={60} w={120} h={10} c={INK} />
      <rect x="370" y="54" width="90" height="24" rx="12" fill={BLUE} />
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <rect x={84 + c * 128} y="94" width="118" height="186" rx="12" fill={SOFT} />
          <Bar x={96 + c * 128} y={108} w={50} c={INK} o={0.7} />
          {[0, 1, 2].slice(0, 3 - c).map((r) => (
            <g key={r}>
              <rect x={94 + c * 128} y={124 + r * 50} width="98" height="42" rx="9" fill="#fff" stroke={LINE} />
              <Bar x={104 + c * 128} y={136 + r * 50} w={60} c={INK} o={0.75} /><Bar x={104 + c * 128} y={150 + r * 50} w={38} c={r === 0 && c === 1 ? BLUE : GREY} />
            </g>
          ))}
        </g>
      ))}
    </Frame>
  );
}

function Flow() {
  const nodes = [
    { x: 24, y: 78, w: 96 }, { x: 24, y: 190, w: 96 }, { x: 192, y: 134, w: 96 }, { x: 360, y: 64, w: 96 }, { x: 360, y: 134, w: 96 }, { x: 360, y: 204, w: 96 },
  ];
  return (
    <Frame>
      <g fill="none" stroke={GREY} strokeWidth="1.5">
        <path d="M120 102 C 160 102, 150 158, 192 158" /><path d="M120 214 C 160 214, 150 158, 192 158" />
        <path d="M288 158 C 326 158, 322 88, 360 88" /><path d="M288 158 H 360" /><path d="M288 158 C 326 158, 322 228, 360 228" />
      </g>
      <g fill="none" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round">
        <path className="flow" d="M120 102 C 160 102, 150 158, 192 158" /><path className="flow" d="M288 158 H 360" />
      </g>
      {nodes.map((n, i) => (
        <g key={i}>
          <rect x={n.x} y={n.y} width={n.w} height="48" rx="12" fill={i === 2 ? INK : '#fff'} stroke={i === 2 ? INK : LINE} />
          <rect x={n.x + 12} y={n.y + 15} width="18" height="18" rx="5" fill={i === 2 ? BLUE : SOFT} stroke={i === 2 ? 'none' : LINE} />
          <Bar x={n.x + 38} y={n.y + 17} w={44} c={i === 2 ? '#fff' : INK} o={i === 2 ? 0.9 : 0.75} />
          <Bar x={n.x + 38} y={n.y + 28} w={30} c={i === 2 ? '#fff' : GREY} o={i === 2 ? 0.45 : 1} />
        </g>
      ))}
    </Frame>
  );
}

export function ProjectMockup({ kind }: { kind: MockupKind }) {
  switch (kind) {
    case 'dashboard': return <Dashboard />;
    case 'report': return <Report />;
    case 'copilot': return <Copilot />;
    case 'platform': return <Platform />;
    case 'flow': return <Flow />;
  }
}
