import type { SVGProps } from "react";

/**
 * Matrix-Calculator — a 3×3 matrix of stars between bold brackets,
 * with the main diagonal picked out in coral.
 */
export default function MatrixConstellation(props: SVGProps<SVGSVGElement>) {
  const cells = [145, 200, 255];

  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      {/* brackets */}
      <g stroke="#F8B07D" strokeWidth="2.5" strokeLinecap="round" opacity="0.95">
        <path className="c-line" d="M 130 110 L 102 110 L 102 290 L 130 290" />
        <path className="c-line" d="M 270 110 L 298 110 L 298 290 L 270 290" />
      </g>

      {/* row connections */}
      <g stroke="#F8B07D" strokeWidth="1.2" strokeLinecap="round" opacity="0.55">
        {cells.map((y) => (
          <polyline key={y} className="c-line" points={`145,${y} 200,${y} 255,${y}`} />
        ))}
      </g>

      {/* main diagonal, highlighted */}
      <polyline
        className="c-line"
        points="145,145 200,200 255,255"
        stroke="#FF9642"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* the 3×3 star grid */}
      <g fill="#F4D27A">
        {cells.flatMap((y, row) =>
          cells.map((x, col) => (
            <circle
              key={`${row}-${col}`}
              className="c-star"
              cx={x}
              cy={y}
              r={row === col ? 6 : 4}
              fill={row === col ? "#FF9642" : "#F4D27A"}
            />
          )),
        )}
      </g>
    </svg>
  );
}
