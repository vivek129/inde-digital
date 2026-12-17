import type { StudioServiceKey } from '../../content';
import { Mark } from '../../ui';

const icons = {
  strategy: <><circle cx="12" cy="12" r="9" /><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z" /></>,
  creative: <><path d="m4 20 1-5L17 3l4 4L9 19Zm10-14 4 4" /></>,
  growth: <path d="m3 17 6-6 4 4 8-9m-7 0h7v7" />,
  software: <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
  automation: <path d="M10 4Q10 12 2 12q8 0 8 8 0-8 8-8-8 0-8-8ZM19 2v6m-3-3h6" />,
  agents: <><rect x="3" y="6" width="18" height="14" rx="5" /><path d="M12 3v3m-4 6v2m8-2v2" /></>,
  business: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /><path d="M14 6h2a2 2 0 0 1 2 2v2M6 14v2a2 2 0 0 0 2 2h2" /></>,
};

export function ServiceIcon({ kind }: { kind: StudioServiceKey }) {
  return (
    <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[kind]}
    </svg>
  );
}

export function NoteArt({ slug }: { slug: string }) {
  return (
    <div className="note-art" aria-hidden="true">
      {slug === 'identity-that-moves' ? (
        <div className="mark-guide"><Mark /></div>
      ) : (
        <svg viewBox="0 0 160 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {slug === 'attention-is-a-start' ? (
            <>
              <rect x="23" y="11" width="105" height="73" rx="9" fill="white" />
              <path d="M23 30h105M34 21h1m7 0h1m7 0h1" />
              <rect x="49" y="48" width="54" height="17" rx="8.5" fill="var(--ed-orange)" stroke="none" />
              <path d="m88 56 13 37 7-13 15-4Z" fill="currentColor" stroke="white" />
            </>
          ) : (
            <>
              <path d="M30 50h12q10 0 10-10v-9q0-10 10-10h43M52 39v30q0 10 10 10h43" />
              <circle cx="21" cy="50" r="13" fill="var(--ed-orange)" stroke="none" />
              <rect x="105" y="6" width="34" height="30" rx="7" fill="white" />
              <path d="m106 11 16 12 16-12" />
              <rect x="105" y="64" width="34" height="30" rx="7" fill="white" />
              <path d="m115 79 5 5 10-11" stroke="var(--ed-orange)" />
            </>
          )}
        </svg>
      )}
    </div>
  );
}
