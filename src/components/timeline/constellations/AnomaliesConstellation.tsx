import type { SVGProps } from "react";

/**
 * AnomaliesDetector — a calm signal with one violent spike,
 * caught inside a coral detection ring.
 */
export default function AnomaliesConstellation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      {/* detection ring around the anomaly */}
      <circle
        className="c-line"
        cx="232"
        cy="210"
        r="88"
        stroke="#FF9642"
        strokeWidth="1.6"
        opacity="0.85"
      />

      {/* the signal */}
      <polyline
        className="c-line"
        points="52,220 118,220 140,200 160,240 180,220 210,220 225,122 240,298 255,220 292,204 322,236 348,220"
        stroke="#F8B07D"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />

      {/* signal stars */}
      <g fill="#F4D27A">
        <circle className="c-star" cx="52" cy="220" r="3.5" />
        <circle className="c-star" cx="140" cy="200" r="3.5" />
        <circle className="c-star" cx="160" cy="240" r="3.5" />
        <circle className="c-star" cx="225" cy="122" r="6" fill="#FF9642" />
        <circle className="c-star" cx="240" cy="298" r="5" fill="#FF9642" />
        <circle className="c-star" cx="292" cy="204" r="3.5" />
        <circle className="c-star" cx="322" cy="236" r="3.5" />
        <circle className="c-star" cx="348" cy="220" r="3.5" />
      </g>
    </svg>
  );
}
