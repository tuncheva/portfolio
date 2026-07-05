import type { SVGProps } from "react";

/**
 * KAIROS — the opportune moment: an hourglass with stardust falling
 * through the pinch point, corner stars anchoring the frame.
 */
export default function KairosConstellation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      <g stroke="#F8B07D" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
        {/* frame bars */}
        <path className="c-line" d="M 145 92 L 255 92" />
        <path className="c-line" d="M 145 312 L 255 312" />
        {/* hourglass curves */}
        <path
          className="c-line"
          d="M 152 96 C 152 160 190 182 197 202 C 190 222 152 244 152 308"
        />
        <path
          className="c-line"
          d="M 248 96 C 248 160 210 182 203 202 C 210 222 248 244 248 308"
        />
        {/* sand pile */}
        <path className="c-line" d="M 178 296 Q 200 278 222 296" opacity="0.7" />
      </g>

      {/* falling stardust */}
      <g fill="#F4D27A">
        <circle className="c-star" cx="200" cy="218" r="2.5" />
        <circle className="c-star" cx="198" cy="242" r="2.5" />
        <circle className="c-star" cx="202" cy="264" r="2.5" />
      </g>

      {/* anchor stars */}
      <g fill="#F4D27A">
        <circle className="c-star" cx="152" cy="96" r="4" />
        <circle className="c-star" cx="248" cy="96" r="4" />
        <circle className="c-star" cx="152" cy="308" r="4" />
        <circle className="c-star" cx="248" cy="308" r="4" />
        <circle className="c-star" cx="200" cy="202" r="6" fill="#FF9642" />
      </g>
    </svg>
  );
}
