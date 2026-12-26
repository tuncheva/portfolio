import type { SVGProps } from "react";

/**
 * Life-Fi — a Wi-Fi source on the left, its waves reaching a person,
 * and the breathing curve that comes out on the other side.
 */
export default function LifeFiConstellation(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 400 400" fill="none" {...props}>
      <g
        stroke="#F8B07D"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      >
        {/* Wi-Fi waves */}
        <path className="c-line" d="M 82 172 A 40 40 0 0 1 82 228" />
        <path className="c-line" d="M 104 150 A 71 71 0 0 1 104 250" opacity="0.75" />
        <path className="c-line" d="M 126 128 A 102 102 0 0 1 126 272" opacity="0.5" />
        {/* person */}
        <circle className="c-line" cx="210" cy="128" r="22" />
        <polyline className="c-line" points="172,262 178,184 210,166 242,184 248,262" />
        <polyline className="c-line" points="190,206 190,322" />
        <polyline className="c-line" points="230,206 230,322" />
        {/* breathing */}
        <path
          className="c-line"
          d="M 262 200 C 276 164 290 164 300 200 S 324 236 334 200 S 354 170 364 200"
          stroke="#FF9642"
        />
      </g>

      <g fill="#F4D27A">
        <circle className="c-star" cx="54" cy="200" r="6" fill="#FF9642" />
        <circle className="c-star" cx="178" cy="184" r="3.5" />
        <circle className="c-star" cx="242" cy="184" r="3.5" />
        <circle className="c-star" cx="210" cy="200" r="5" fill="#FF9642" />
        <circle className="c-star" cx="172" cy="262" r="3.5" />
        <circle className="c-star" cx="248" cy="262" r="3.5" />
        <circle className="c-star" cx="190" cy="322" r="3.5" />
        <circle className="c-star" cx="230" cy="322" r="3.5" />
        <circle className="c-star" cx="364" cy="200" r="5" />
      </g>
    </svg>
  );
}
