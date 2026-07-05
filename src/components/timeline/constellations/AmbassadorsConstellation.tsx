import type { SVGProps } from "react";

/**
 * ITPG-Ambassadors — a community: three figures linked to one
 * shared star at the center of their orbit.
 */
export default function AmbassadorsConstellation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      {/* shared orbit */}
      <circle
        className="c-line"
        cx="200"
        cy="205"
        r="148"
        stroke="#F8B07D"
        strokeWidth="1"
        opacity="0.35"
      />

      {/* connection lines to the center */}
      <g stroke="#F4D27A" strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
        <polyline className="c-line" points="200,200 128,152" />
        <polyline className="c-line" points="200,200 272,152" />
        <polyline className="c-line" points="200,200 200,262" />
      </g>

      {/* the three ambassadors: head + shoulders */}
      <g stroke="#F8B07D" strokeWidth="1.6" strokeLinecap="round" opacity="0.95">
        <circle className="c-line" cx="120" cy="120" r="17" />
        <path className="c-line" d="M 88 168 Q 120 140 152 168" />
        <circle className="c-line" cx="280" cy="120" r="17" />
        <path className="c-line" d="M 248 168 Q 280 140 312 168" />
        <circle className="c-line" cx="200" cy="288" r="17" />
        <path className="c-line" d="M 168 336 Q 200 308 232 336" />
      </g>

      {/* stars */}
      <g fill="#F4D27A">
        <circle className="c-star" cx="200" cy="200" r="7" fill="#FF9642" />
        <circle className="c-star" cx="120" cy="120" r="3.5" />
        <circle className="c-star" cx="280" cy="120" r="3.5" />
        <circle className="c-star" cx="200" cy="288" r="3.5" />
      </g>
    </svg>
  );
}
