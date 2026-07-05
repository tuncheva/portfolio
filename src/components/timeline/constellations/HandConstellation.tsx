import type { SVGProps } from "react";

/**
 * HandTrackingProjects — a hand drawn as MediaPipe-style landmarks:
 * 21 star joints connected by skeleton lines.
 * `.c-line` elements draw on with scroll; `.c-star` elements pop in.
 */
export default function HandConstellation(props: SVGProps<SVGSVGElement>) {
  const joints: Array<[number, number, number]> = [
    // [x, y, r] — wrist, then thumb/index/middle/ring/pinky chains
    [200, 355, 6],
    [140, 320, 4], [105, 285, 4], [82, 252, 4], [66, 222, 5],
    [152, 235, 4], [142, 185, 4], [136, 148, 4], [132, 115, 5],
    [196, 225, 4], [196, 170, 4], [196, 130, 4], [196, 95, 5],
    [238, 232, 4], [244, 180, 4], [248, 143, 4], [251, 112, 5],
    [276, 250, 4], [290, 210, 4], [297, 180, 4], [302, 152, 5],
  ];

  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      <g stroke="#F8B07D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
        {/* palm */}
        <polyline className="c-line" points="200,355 152,235 196,225 238,232 276,250 200,355" />
        {/* thumb */}
        <polyline className="c-line" points="200,355 140,320 105,285 82,252 66,222" />
        {/* index */}
        <polyline className="c-line" points="152,235 142,185 136,148 132,115" />
        {/* middle */}
        <polyline className="c-line" points="196,225 196,170 196,130 196,95" />
        {/* ring */}
        <polyline className="c-line" points="238,232 244,180 248,143 251,112" />
        {/* pinky */}
        <polyline className="c-line" points="276,250 290,210 297,180 302,152" />
      </g>
      <g>
        {joints.map(([x, y, r], i) => (
          <circle
            key={i}
            className="c-star"
            cx={x}
            cy={y}
            r={r}
            fill={r >= 5 ? "#FF9642" : "#F4D27A"}
          />
        ))}
      </g>
    </svg>
  );
}
