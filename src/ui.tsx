import Link from 'next/link';
import mark from './mark.json';

export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 823 486" className={className} aria-hidden="true">
      <path d={mark.path} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

export function Logo({ onClick }: { onClick?: () => void } = {}) {
  return (
    <Link className="logo" href="/" aria-label="INDE DIGITAL home" onClick={onClick}>
      <Mark />
      <span>
        <b>INDE</b> DIGITAL
      </span>
    </Link>
  );
}
