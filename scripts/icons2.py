"""Scrapbook-style illustrations: muted vintage colours, fine ink lines with hatching,
cut out as stickers with a white border and a soft shadow."""
INK = "#2a2420"
DEFS = f'''<defs>
<pattern id="hx" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="3.2" stroke="{INK}" stroke-width=".7" opacity=".55"/></pattern>
<pattern id="hy" width="3.2" height="3.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><line x1="0" y1="0" x2="0" y2="3.2" stroke="{INK}" stroke-width=".6" opacity=".4"/></pattern>
<pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="{INK}" opacity=".35"/><circle cx="3.6" cy="3.4" r=".45" fill="{INK}" opacity=".25"/></pattern>
<filter id="ink" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
<filter id="stk" x="-20%" y="-20%" width="140%" height="140%">
 <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/>
 <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="9" result="n"/>
 <feDisplacementMap in="d" in2="n" scale="5" result="dd"/>
 <feFlood flood-color="#fffdf6"/><feComposite in2="dd" operator="in" result="w"/>
 <feGaussianBlur in="dd" stdDeviation="2.2" result="b"/><feOffset in="b" dx="2" dy="3" result="o"/>
 <feFlood flood-color="#3a2a18" flood-opacity=".32"/><feComposite in2="o" operator="in" result="s"/>
 <feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>'''

def beanie(main, cuff, label="#efe4cc", logo=None):
    ribs = "".join(f'<path d="M{x} 102 Q{x+.6} 113 {x} 124" stroke="{INK}" stroke-width=".8" opacity=".55" fill="none"/>' for x in range(54, 148, 6))
    knit = "".join(f'<path d="M{100+k} 34 Q{100+k*1.35} 66 {100+k*1.5} 98" stroke="{INK}" stroke-width=".7" opacity=".35" fill="none"/>' for k in range(-30, 34, 8))
    lg = logo or f'<rect x="88" y="106" width="24" height="12" fill="{label}" stroke="{INK}" stroke-width="1"/><path d="M92 111 h16 M92 114 h11" stroke="{INK}" stroke-width=".8"/>'
    return f'''<g filter="url(#stk)"><g filter="url(#ink)">
<path d="M52 100 Q48 40 100 32 Q152 40 148 100z" fill="{main}" stroke="{INK}" stroke-width="1.6"/>{knit}
<path d="M120 38 Q150 52 148 100 L128 100 Q132 64 120 38z" fill="url(#hx)"/>
<path d="M44 98 Q100 90 156 98 L158 124 Q100 132 42 124z" fill="{cuff}" stroke="{INK}" stroke-width="1.6"/>{ribs}
<path d="M130 97 Q148 98 156 98 L158 124 Q146 127 132 128z" fill="url(#hx)"/>{lg}
<path d="M70 50 Q80 42 92 40" stroke="#fffdf6" stroke-width="2.4" opacity=".55" fill="none" stroke-linecap="round"/></g></g>'''

ICONS2 = {
 "beanie_arc": beanie("#c96a3c", "#b45a32", logo=f'<path d="M93 118 L100 104 L107 118 M96 112 h8" stroke="{INK}" stroke-width="1.6" fill="none"/>'),
 "beanie_carhartt": beanie("#5f7f9c", "#56738f", label="#efe4cc"),
 "beanie_pata": beanie("#8f9a5f", "#818c52", label="#efe4cc"),
 "beanie_fjall": beanie("#b8443a", "#a63c33", logo=f'<circle cx="100" cy="112" r="6" fill="#efe4cc" stroke="{INK}" stroke-width="1"/><path d="M96 113 q4 -6 8 0" stroke="{INK}" stroke-width=".9" fill="none"/>'),
 "slipper": f'''<g filter="url(#stk)"><g filter="url(#ink)">
<path d="M22 118 Q20 128 32 130 L166 130 Q182 128 180 116 Q176 108 166 108 L34 110 Q24 110 22 118z" fill="#8a6a4a" stroke="{INK}" stroke-width="1.6"/>
<path d="M26 114 Q22 84 52 80 L86 76 Q118 52 152 66 Q182 80 176 112 L30 114z" fill="#d9c7a3" stroke="{INK}" stroke-width="1.6"/>
<path d="M26 114 Q22 84 52 80 L86 76 Q118 52 152 66 Q182 80 176 112 L30 114z" fill="url(#dots)"/>
<path d="M140 64 Q178 78 176 112 L150 112 Q156 84 140 64z" fill="url(#hx)"/>
<path d="M36 100 Q58 84 92 82" stroke="{INK}" stroke-width="1" fill="none"/>
<path d="M32 108 h140" stroke="{INK}" stroke-width=".9" stroke-dasharray="3 3" opacity=".7"/>
<path d="M30 122 h144" stroke="{INK}" stroke-width=".7" opacity=".5"/>
<circle cx="70" cy="92" r="5" fill="#a8453a" stroke="{INK}" stroke-width="1"/></g></g>''',
 "spices": f'''<g filter="url(#stk)"><g filter="url(#ink)">
''' + "".join(f'''<path d="M{x} {y} v{h} a20 6 0 0 0 40 0 v-{h}z" fill="{c}" stroke="{INK}" stroke-width="1.5"/>
<rect x="{x}" y="{y+h*.35}" width="40" height="{h*.4}" fill="#efe4cc" stroke="{INK}" stroke-width="1"/>
<path d="M{x+6} {y+h*.48} h28 M{x+9} {y+h*.6} h22" stroke="{INK}" stroke-width=".8"/>
<path d="M{x+28} {y} v{h} a20 6 0 0 0 12 -3 v-{h}z" fill="url(#hx)"/>
<ellipse cx="{x+20}" cy="{y}" rx="20" ry="6" fill="#b9a98c" stroke="{INK}" stroke-width="1.5"/>
<ellipse cx="{x+20}" cy="{y}" rx="14" ry="3.6" fill="none" stroke="{INK}" stroke-width=".7" opacity=".6"/>'''
  for x, y, h, c in [(32, 64, 60, "#c9a25a"), (80, 50, 74, "#a8453a"), (128, 72, 52, "#6d8a74")]) + '</g></g>',
 "notebook": f'''<g filter="url(#stk)"><g filter="url(#ink)">
<path d="M56 30 h86 q6 0 6 6 v94 q0 6 -6 6 h-86z" fill="#efe4cc" stroke="{INK}" stroke-width="1.2"/>
<path d="M52 28 h86 q6 0 6 6 v94 q0 6 -6 6 h-86 q-4 0 -4 -4 v-98 q0 -4 4 -4z" fill="#8c3b33" stroke="{INK}" stroke-width="1.6"/>
<path d="M118 28 h20 q6 0 6 6 v94 q0 6 -6 6 h-20z" fill="url(#hx)"/>
<rect x="128" y="28" width="5" height="106" fill="#2a2420" opacity=".8"/>
<rect x="64" y="50" width="50" height="30" fill="#efe4cc" stroke="{INK}" stroke-width="1"/>
<path d="M70 60 h38 M70 67 h30 M70 74 h20" stroke="{INK}" stroke-width=".8"/>
<path d="M60 30 v80" stroke="#fffdf6" stroke-width="1.6" opacity=".35"/>
<path d="M96 134 v18 l6 -5 l6 5 v-18" fill="#c9a25a" stroke="{INK}" stroke-width="1.1"/></g></g>''',
}
ICONS2["journal_papier"] = f'''<g filter="url(#stk)"><g filter="url(#ink)">
<path d="M58 30 h84 q5 0 5 5 v96 q0 5 -5 5 h-84z" fill="#efe4cc" stroke="{INK}" stroke-width="1.1"/>
<path d="M54 28 h84 q5 0 5 5 v96 q0 5 -5 5 h-84 q-4 0 -4 -4 v-98 q0 -4 4 -4z" fill="#e7dcc0" stroke="{INK}" stroke-width="1.6"/>
<path d="M50 32 v94" stroke="#6d8a74" stroke-width="7"/>
<path d="M124 28 h14 q5 0 5 5 v96 q0 5 -5 5 h-14z" fill="url(#hy)"/>
<path d="M96 42 Q104 58 100 78" stroke="#5b6b3c" stroke-width="1.4" fill="none"/>
<path d="M98 50 q-14 -8 -20 2 q10 6 20 -2z" fill="#7d8f52" stroke="{INK}" stroke-width=".9"/>
<path d="M101 58 q14 -10 22 0 q-10 8 -22 0z" fill="#7d8f52" stroke="{INK}" stroke-width=".9"/>
<ellipse cx="88" cy="86" rx="13" ry="10" fill="#d9a83e" stroke="{INK}" stroke-width="1.2"/>
<path d="M92 80 q5 4 3 10" stroke="{INK}" fill="none" stroke-width=".6" opacity=".6"/>
<ellipse cx="111" cy="84" rx="12" ry="9.5" fill="#d9a83e" stroke="{INK}" stroke-width="1.2"/>
<path d="M115 78 q5 4 3 10" stroke="{INK}" fill="none" stroke-width=".6" opacity=".6"/>
<path d="M72 106 h56 M78 113 h44" stroke="{INK}" stroke-width="1"/>
<path d="M96 134 v16 l6 -5 l6 5 v-16" fill="#a8453a" stroke="{INK}" stroke-width="1.1"/></g></g>'''
