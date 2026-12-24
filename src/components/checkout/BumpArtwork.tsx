import { useState } from 'react';
import type { ComboId, OrderBumpId } from '../../config/offer';

interface BumpArtworkProps {
  id: OrderBumpId | ComboId;
  imageSrc?: string;
  alt: string;
  selected: boolean;
}

function OriginalBumpSvg({
  id,
  selected,
}: {
  id: OrderBumpId | ComboId;
  selected: boolean;
}) {
  const ink = '#1D2F6F';
  const salmon = '#FF6B57';
  const mint = selected ? '#A8DFC6' : '#BDE7D3';
  const paper = '#FFFFFF';

  if (id === 'combo-4') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="12" fill={selected ? '#D7F1E4' : '#EEF3FA'} />
        <rect x="10" y="14" width="24" height="30" rx="4" fill={paper} stroke={ink} strokeWidth="2" />
        <path d="M15 22H29M15 28H25M15 34H27" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        <rect x="24" y="20" width="28" height="30" rx="5" fill={mint} stroke={ink} strokeWidth="2" />
        <circle cx="38" cy="35" r="7" fill={salmon} />
        <path d="M36 31.8L41.5 35L36 38.2V31.8Z" fill={paper} />
        <circle cx="50" cy="16" r="6" fill={ink} />
        <path d="M47.5 16L49.3 17.8L52.8 14.3" stroke={paper} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (id === 'videos') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="12" fill={selected ? '#D7F1E4' : '#EEF3FA'} />
        <rect x="12" y="15" width="40" height="28" rx="6" fill={paper} stroke={ink} strokeWidth="2" />
        <circle cx="32" cy="29" r="8" fill={salmon} />
        <path d="M29.8 25.4L36 29L29.8 32.6V25.4Z" fill={paper} />
        <path
          d="M18 50H22M26 48V52M30 46V54M34 48V52M38 47V53M42 49V51M46 50H48"
          stroke={ink}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const levelLabel = id === 'ex-a' ? 'A1–A2' : id === 'ex-b' ? 'B1–B2' : 'C1–C2';
  const accentFill = id === 'ex-a' ? mint : id === 'ex-b' ? '#DCE6F9' : '#FFE2DD';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="12" fill={selected ? '#D7F1E4' : '#EEF3FA'} />
      <rect x="13" y="10" width="38" height="44" rx="5" fill={paper} stroke={ink} strokeWidth="2" />
      <rect x="18" y="15" width="28" height="12" rx="3" fill={accentFill} />
      <text
        x="32"
        y="24"
        textAnchor="middle"
        fill={ink}
        fontSize="8.5"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {levelLabel}
      </text>
      <path d="M19 34H37" stroke={ink} strokeWidth="2" strokeLinecap="round" />
      <path d="M19 40H33" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.55" />
      <path d="M19 46H29" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
      <circle cx="43" cy="43" r="6" fill={selected ? ink : salmon} />
      <path
        d="M40.5 43L42.3 44.8L45.8 41.2"
        stroke={paper}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BumpArtwork({ id, imageSrc, alt, selected }: BumpArtworkProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(!imageSrc);

  return (
    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0">
      <OriginalBumpSvg id={id} selected={selected} />
      {imageSrc && !imageFailed && (
        <img
          src={imageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
