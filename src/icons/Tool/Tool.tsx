import { FC } from 'react';
import { CUTTER_TYPE_ID } from '../../types';

export interface ToolProps {
  width?: number;
  height?: number;
  cutterTypeId?: CUTTER_TYPE_ID;
  diameterMm?: number;
  teethCount?: number;
  surfaceLengthMm?: number;
  approachMm?: number;
  overrunMm?: number;
  depthMm?: number;
}

export const Tool: FC<ToolProps> = ({
  width = 321,
  height = 240,
  cutterTypeId = CUTTER_TYPE_ID.FaceMill,
  diameterMm = 100,
  teethCount = 6,
  surfaceLengthMm = 220,
  approachMm = 18.5,
  overrunMm = 4,
  depthMm = 3,
}) => {
  const isFaceOrEnd =
    cutterTypeId === CUTTER_TYPE_ID.FaceMill ||
    cutterTypeId === CUTTER_TYPE_ID.EndMill ||
    cutterTypeId === CUTTER_TYPE_ID.SlotMill;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 360 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Схема фрезы и расчётных перемещений"
      style={{ maxWidth: '100%', height: 'auto' }}
    >
      {/* Engineering Grid Backdrop */}
      <rect x="1" y="1" width="358" height="248" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
      <defs>
        <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
        </pattern>
        <pattern id="hatchPattern" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="8" y="8" width="344" height="234" fill="url(#gridPattern)" opacity="0.65" />

      {/* Workpiece Base */}
      <rect
        x="75"
        y="158"
        width="210"
        height="48"
        fill="url(#hatchPattern)"
        stroke="#334155"
        strokeWidth="1.5"
      />
      {/* Cut Layer Allowance Highlight */}
      <rect
        x="75"
        y="148"
        width="210"
        height="10"
        fill="#DBEAFE"
        stroke="#2563EB"
        strokeWidth="1"
        strokeDasharray="3 2"
      />

      {/* Cutter Geometry */}
      {isFaceOrEnd ? (
        <g>
          {/* Arbor / Shank */}
          <rect
            x="162"
            y="28"
            width="36"
            height="48"
            fill="#CBD5E1"
            stroke="#1E293B"
            strokeWidth="1.5"
          />
          {/* Cutter Body */}
          <rect
            x={cutterTypeId === CUTTER_TYPE_ID.FaceMill ? 122 : 148}
            y="76"
            width={cutterTypeId === CUTTER_TYPE_ID.FaceMill ? 116 : 64}
            height="72"
            rx="3"
            fill="#E2E8F0"
            stroke="#0F172A"
            strokeWidth="1.75"
          />
          {/* Carbide Inserts / Flutes */}
          {cutterTypeId === CUTTER_TYPE_ID.FaceMill ? (
            <>
              <polygon points="122,136 134,148 122,148" fill="#1D4ED8" />
              <polygon points="238,136 226,148 238,148" fill="#1D4ED8" />
              <line x1="150" y1="76" x2="150" y2="148" stroke="#64748B" strokeWidth="1" />
              <line x1="180" y1="76" x2="180" y2="148" stroke="#64748B" strokeWidth="1" />
              <line x1="210" y1="76" x2="210" y2="148" stroke="#64748B" strokeWidth="1" />
            </>
          ) : (
            <>
              <line x1="156" y1="86" x2="204" y2="112" stroke="#1D4ED8" strokeWidth="1.5" />
              <line x1="156" y1="112" x2="204" y2="138" stroke="#1D4ED8" strokeWidth="1.5" />
              <line x1="156" y1="138" x2="182" y2="148" stroke="#1D4ED8" strokeWidth="1.5" />
            </>
          )}
          {/* Center Axis */}
          <line
            x1="180"
            y1="18"
            x2="180"
            y2="165"
            stroke="#DC2626"
            strokeWidth="1"
            strokeDasharray="6 3 2 3"
          />
          {/* Diameter Callout */}
          <line
            x1={cutterTypeId === CUTTER_TYPE_ID.FaceMill ? 122 : 148}
            y1="62"
            x2={cutterTypeId === CUTTER_TYPE_ID.FaceMill ? 238 : 212}
            y2="62"
            stroke="#0F172A"
            strokeWidth="1"
          />
          <text x="180" y="56" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Ø{diameterMm} мм (z={teethCount})
          </text>
        </g>
      ) : (
        <g>
          {/* Horizontal Arbor */}
          <rect x="95" y="102" width="170" height="16" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
          {/* Cylindrical / Disc Mill */}
          <circle cx="180" cy="110" r="42" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.75" />
          <circle cx="180" cy="110" r="14" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.2" />
          {/* Teeth around circle */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 180 + Math.cos(rad) * 35;
            const y1 = 110 + Math.sin(rad) * 35;
            const x2 = 180 + Math.cos(rad + 0.14) * 45;
            const y2 = 110 + Math.sin(rad + 0.14) * 45;
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#1D4ED8"
                strokeWidth="2"
              />
            );
          })}
          <line x1="180" y1="54" x2="180" y2="165" stroke="#DC2626" strokeWidth="1" strokeDasharray="6 3 2 3" />
          <text x="180" y="44" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Ø{diameterMm} мм · z={teethCount}
          </text>
        </g>
      )}

      {/* Feed Direction Arrow */}
      <line x1="25" y1="138" x2="65" y2="138" stroke="#1D4ED8" strokeWidth="2" />
      <polygon points="65,134 73,138 65,142" fill="#1D4ED8" />
      <text x="44" y="131" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        Sм
      </text>

      {/* Depth of Cut Callout t */}
      <line x1="295" y1="148" x2="295" y2="158" stroke="#DC2626" strokeWidth="1.5" />
      <text x="302" y="156" fill="#DC2626" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        t={depthMm}мм
      </text>

      {/* Travel Length Breakdown: l1 + l + l2 = L */}
      <line x1="42" y1="224" x2="75" y2="224" stroke="#0284C7" strokeWidth="1.5" />
      <line x1="75" y1="224" x2="285" y2="224" stroke="#0F172A" strokeWidth="1.75" />
      <line x1="285" y1="224" x2="312" y2="224" stroke="#0284C7" strokeWidth="1.5" />
      <line x1="42" y1="218" x2="42" y2="230" stroke="#0284C7" strokeWidth="1" />
      <line x1="75" y1="210" x2="75" y2="230" stroke="#334155" strokeWidth="1" />
      <line x1="285" y1="210" x2="285" y2="230" stroke="#334155" strokeWidth="1" />
      <line x1="312" y1="218" x2="312" y2="230" stroke="#0284C7" strokeWidth="1" />

      <text x="58" y="217" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        l₁={approachMm}
      </text>
      <text x="180" y="218" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        l = {surfaceLengthMm} мм
      </text>
      <text x="299" y="217" textAnchor="middle" fill="#0284C7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        l₂={overrunMm}
      </text>
    </svg>
  );
};
