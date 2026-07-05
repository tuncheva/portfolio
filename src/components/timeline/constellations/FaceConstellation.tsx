import type { SVGProps } from "react";

/**
 * Facial-Recognition — a face outline inside detection scanner brackets,
 * with landmark stars at the key feature points.
 */
export default function FaceConstellation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      {/* scanner brackets */}
      <g stroke="#FF9642" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path className="c-line" d="M 70 95 L 70 60 L 105 60" />
        <path className="c-line" d="M 295 60 L 330 60 L 330 95" />
        <path className="c-line" d="M 330 315 L 330 350 L 295 350" />
        <path className="c-line" d="M 105 350 L 70 350 L 70 315" />
      </g>

      {/* face */}
      <g stroke="#F8B07D" strokeWidth="1.5" strokeLinecap="round" opacity="0.9">
        <path
          className="c-line"
          d="M 200 82 C 278 82 308 150 303 215 C 298 280 258 328 200 328 C 142 328 102 280 97 215 C 92 150 122 82 200 82 Z"
        />
        <path className="c-line" d="M 138 192 Q 160 178 182 192" />
        <path className="c-line" d="M 218 192 Q 240 178 262 192" />
        <path className="c-line" d="M 200 198 L 194 238 Q 200 246 210 239" />
        <path className="c-line" d="M 158 276 Q 200 300 242 276" />
      </g>

      {/* landmark stars */}
      <g fill="#F4D27A">
        <circle className="c-star" cx="160" cy="186" r="4" />
        <circle className="c-star" cx="240" cy="186" r="4" />
        <circle className="c-star" cx="200" cy="242" r="4" />
        <circle className="c-star" cx="200" cy="288" r="4" />
        <circle className="c-star" cx="200" cy="82" r="5" fill="#FF9642" />
        <circle className="c-star" cx="123" cy="230" r="3" />
        <circle className="c-star" cx="277" cy="230" r="3" />
        <circle className="c-star" cx="200" cy="328" r="4" />
      </g>
    </svg>
  );
}
