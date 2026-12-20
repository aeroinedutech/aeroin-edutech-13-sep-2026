import { Bricolage_Grotesque } from 'next/font/google';
import { DOMAINS } from '@/lib/revamp-data';

const sans = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: '700',
  adjustFontFallback: false,
  display: 'swap',
  variable: '--dt-sans',
});

export function DomainTicker() {
  return (
    <section
      aria-label="Domains we teach"
      tabIndex={0}
      className={`dt-section ${sans.variable}`}
    >
      <div className="dt-row">
        <ul className="dt-track">
          {[...DOMAINS, ...DOMAINS].map((term, index) => (
            <li
              key={`${term}-${index}`}
              aria-hidden={index >= DOMAINS.length ? true : undefined}
              className="dt-item"
            >
              <span className="dt-term">{term}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
