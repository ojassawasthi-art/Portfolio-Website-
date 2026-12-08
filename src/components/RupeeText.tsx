import { Fragment } from 'react';

/**
 * Ensures the rupee glyph (₹) always renders cleanly using Mukta,
 * even inside display fonts that omit U+20B9.
 */
export function RupeeText({ text }: { text: string }) {
  if (!text.includes('₹')) return <>{text}</>;
  const parts = text.split('₹');
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <span className="font-mukta">₹</span>}
        </Fragment>
      ))}
    </>
  );
}
