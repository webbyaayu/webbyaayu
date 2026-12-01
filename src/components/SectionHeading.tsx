import type { ReactNode } from 'react';

interface Props {
  id?: string;
  eyebrow: string;
  title?: string;
  children?: ReactNode;
  className?: string;
}

export default function SectionHeading({ id, eyebrow, title, children, className = '' }: Props) {
  return (
    <div id={id} className={`reveal ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      {title && (
        <h2
          className="font-display mt-4 text-4xl md:text-6xl leading-[1.05]"
          style={{ fontWeight: 600, letterSpacing: '-0.02em' }}
        >
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}
