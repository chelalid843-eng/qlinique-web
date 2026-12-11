import React from 'react';

interface KlykiumWordmarkProps {
  className?: string;
  color?: string;
  includeDot?: boolean;
}

/**
 * Custom geometric stencil SVG wordmark matching the KLYKIUM letterforms:
 * - K1 with upper-left circular cutout dot and stacked rounded petal lobes
 * - L with vertical pillar and quarter-circle right foot
 * - Y with modular vertical stem and descending right hook
 * - K2 positioned so its vertical stem sits left of x=492 and its lobes sit right of x=502
 * - I vertical block
 * - U dual-leg connected rounded base
 * - M triple-leg connected rounded top arch
 */
export const KlykiumWordmark: React.FC<KlykiumWordmarkProps> = ({
  className = 'w-full h-auto',
  color = '#141416',
  includeDot = true,
}) => {
  return (
    <svg
      viewBox="0 0 1000 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="KLYKIUM"
    >
      <g fill={color}>
        {/* K1: vertical stem (with optional upper-left circular cutout) + 2 curved lobes */}
        {includeDot ? (
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0H48V145H0V0ZM21 27C25.4183 27 29 23.4183 29 19C29 14.5817 25.4183 11 21 11C16.5817 11 13 14.5817 13 19C13 23.4183 16.5817 27 21 27Z"
          />
        ) : (
          <rect x="0" y="0" width="48" height="145" />
        )}
        {/* K1 top lobe (flat bottom, rounded top-right) */}
        <path d="M56 0H66C95 0 118 23 118 52V69H56V0Z" />
        {/* K1 bottom lobe (flat top, rounded bottom-right) */}
        <path d="M56 76H118V93C118 122 95 145 66 145H56V76Z" />

        {/* L: vertical pillar + rounded quarter-circle right foot */}
        <rect x="144" y="0" width="48" height="145" />
        <path d="M200 76H210C239 76 262 99 262 128V145H200V76Z" />

        {/* Y: left pillar + right pillar descending smoothly below baseline */}
        <rect x="288" y="0" width="48" height="145" />
        <path d="M344 0H398V152C398 171 383 185 364 185H344V0Z" />

        {/* K2: vertical stem ends at x=486 (left panel), lobes start at x=504 (right black panel) */}
        <rect x="430" y="0" width="56" height="145" />
        {/* K2 top lobe */}
        <path d="M504 0H514C543 0 566 23 566 52V69H504V0Z" />
        {/* K2 bottom lobe */}
        <path d="M504 76H566V93C566 122 543 145 514 145H504V76Z" />

        {/* I: clean solid block */}
        <rect x="594" y="0" width="52" height="145" />

        {/* U: dual stems connected at rounded bottom */}
        <path d="M674 0H726V102H754V0H806V105C806 128 787 145 764 145H716C693 145 674 128 674 105V0Z" />

        {/* M: triple legs connected at rounded top shoulders */}
        <path d="M834 38C834 16 852 0 874 0H960C982 0 1000 16 1000 38V145H950V44H939V145H895V44H884V145H834V38Z" />
      </g>
    </svg>
  );
};
