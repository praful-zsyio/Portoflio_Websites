import { useState } from 'react';

export function ProjectArtwork({ slug, index, imageUrl, alt }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt || slug}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  const variant = index % 4;

  if (slug.includes('leave') || variant === 0) {
    return (
      <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="g0" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b2634" />
            <stop offset="100%" stopColor="#0d1117" />
          </linearGradient>
        </defs>
        <rect width="640" height="420" fill="url(#g0)" />
        <rect x="48" y="42" width="544" height="336" rx="16" fill="#12161c" stroke="#2c3540" />
        <rect x="48" y="42" width="140" height="336" rx="16" fill="#161b22" />
        <circle cx="80" cy="76" r="10" fill="#89AACC" opacity="0.85" />
        <rect x="102" y="70" width="64" height="12" rx="4" fill="#2f3a47" />
        <rect x="70" y="114" width="96" height="10" rx="4" fill="#4E85BF" opacity="0.65" />
        <rect x="70" y="140" width="84" height="8" rx="4" fill="#262e38" />
        <rect x="70" y="162" width="92" height="8" rx="4" fill="#262e38" />
        <rect x="70" y="184" width="76" height="8" rx="4" fill="#262e38" />
        <rect x="214" y="72" width="160" height="86" rx="10" fill="#192029" stroke="#2c3540" />
        <rect x="394" y="72" width="170" height="86" rx="10" fill="#192029" stroke="#2c3540" />
        <rect x="234" y="94" width="72" height="10" rx="3" fill="#89AACC" />
        <rect x="234" y="116" width="110" height="22" rx="4" fill="#26303d" />
        <rect x="414" y="94" width="84" height="10" rx="3" fill="#4E85BF" />
        <rect x="414" y="116" width="124" height="22" rx="4" fill="#26303d" />
        <rect x="214" y="182" width="350" height="168" rx="10" fill="#151b22" stroke="#262f3a" />
        <line x1="234" y1="224" x2="544" y2="224" stroke="#252e39" />
        <line x1="234" y1="264" x2="544" y2="264" stroke="#252e39" />
        <line x1="234" y1="304" x2="544" y2="304" stroke="#252e39" />
        <rect x="234" y="198" width="140" height="10" rx="3" fill="#89AACC" opacity="0.6" />
        <rect x="478" y="236" width="60" height="18" rx="9" fill="#4E85BF" opacity="0.45" />
        <rect x="478" y="276" width="60" height="18" rx="9" fill="#89AACC" opacity="0.35" />
      </svg>
    );
  }

  if (slug.includes('cake') || variant === 1) {
    return (
      <svg viewBox="0 0 640 480" className="w-full h-full" aria-hidden="true">
        <rect width="640" height="480" fill="#131518" />
        <circle cx="480" cy="120" r="140" fill="#4E85BF" opacity="0.08" />
        <rect x="56" y="54" width="528" height="372" rx="18" fill="#181a1f" stroke="#292d35" />
        <rect x="84" y="84" width="144" height="18" rx="4" fill="#89AACC" opacity="0.8" />
        <rect x="470" y="84" width="86" height="26" rx="13" fill="#232831" stroke="#4E85BF" />
        <rect x="84" y="132" width="146" height="164" rx="12" fill="#1e2229" stroke="#2d333d" />
        <rect x="247" y="132" width="146" height="164" rx="12" fill="#1e2229" stroke="#2d333d" />
        <rect x="410" y="132" width="146" height="164" rx="12" fill="#1e2229" stroke="#2d333d" />
        <circle cx="157" cy="196" r="34" fill="#89AACC" opacity="0.22" />
        <circle cx="320" cy="196" r="34" fill="#4E85BF" opacity="0.25" />
        <circle cx="483" cy="196" r="34" fill="#89AACC" opacity="0.2" />
        <rect x="84" y="320" width="472" height="76" rx="12" fill="#14171c" stroke="#2b313a" />
        <rect x="108" y="346" width="180" height="10" rx="4" fill="#3a4350" />
        <rect x="430" y="340" width="102" height="32" rx="16" fill="#89AACC" opacity="0.75" />
      </svg>
    );
  }

  if (slug.includes('classroom') || variant === 2) {
    return (
      <svg viewBox="0 0 640 480" className="w-full h-full" aria-hidden="true">
        <rect width="640" height="480" fill="#101318" />
        <rect x="52" y="56" width="356" height="248" rx="14" fill="#171c24" stroke="#2f3744" />
        <polygon points="205,150 205,210 258,180" fill="#89AACC" opacity="0.85" />
        <rect x="424" y="56" width="164" height="368" rx="14" fill="#161a20" stroke="#2a313c" />
        <rect x="444" y="84" width="124" height="44" rx="8" fill="#1f252e" />
        <rect x="444" y="142" width="124" height="44" rx="8" fill="#1f252e" />
        <rect x="444" y="200" width="124" height="44" rx="8" fill="#1f252e" />
        <rect x="52" y="324" width="356" height="100" rx="14" fill="#151920" stroke="#2a313c" />
        <rect x="76" y="350" width="220" height="12" rx="4" fill="#4E85BF" opacity="0.7" />
        <rect x="76" y="376" width="160" height="10" rx="4" fill="#2c3542" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 420" className="w-full h-full" aria-hidden="true">
      <rect width="640" height="420" fill="#121417" />
      <rect x="64" y="48" width="512" height="324" rx="18" fill="#171a20" stroke="#2c323b" />
      <circle cx="170" cy="175" r="68" fill="#89AACC" opacity="0.16" stroke="#89AACC" strokeOpacity="0.4" />
      <rect x="276" y="106" width="246" height="22" rx="5" fill="#d4dde8" opacity="0.8" />
      <rect x="276" y="146" width="196" height="12" rx="4" fill="#3a4350" />
      <rect x="276" y="170" width="220" height="12" rx="4" fill="#3a4350" />
      <rect x="276" y="210" width="110" height="36" rx="18" fill="#4E85BF" opacity="0.8" />
      <rect x="400" y="210" width="110" height="36" rx="18" fill="#20252d" stroke="#3c4654" />
      <rect x="94" y="286" width="452" height="54" rx="10" fill="#13161b" stroke="#272c35" />
    </svg>
  );
}
