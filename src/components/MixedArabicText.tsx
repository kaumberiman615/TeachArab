import React from 'react';
import { splitMixedArabicSegments } from '../utils/arabic';

interface MixedArabicTextProps {
  text?: string | null;
  className?: string;
}

/**
 * Renders mixed Indonesian/Latin and Arabic text cleanly:
 * - Non-Arabic portions inherit --font-ui
 * - Arabic portions are wrapped in <span lang="ar" dir="rtl" className="font-arab">
 */
export const MixedArabicText: React.FC<MixedArabicTextProps> = ({ text, className }) => {
  if (!text) return null;
  const segments = splitMixedArabicSegments(text);

  if (segments.length === 1 && !segments[0].isArabic) {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((seg, i) =>
        seg.isArabic ? (
          <span key={i} lang="ar" dir="rtl" className={`font-arab ${className || ''}`}>
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
};

export default MixedArabicText;
