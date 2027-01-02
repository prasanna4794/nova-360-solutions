export default function Logo() {
  return (
    <span className="logo" aria-label="N360S Nova 360 Solutions">
      <svg className="logo-symbol" viewBox="0 0 48 48" aria-hidden="true">
        <ellipse cx="24" cy="24" rx="20" ry="9" transform="rotate(-38 24 24)" fill="none" stroke="var(--royal)" strokeWidth="3.2" />
        <ellipse cx="24" cy="24" rx="20" ry="9" transform="rotate(38 24 24)" fill="none" stroke="var(--silver)" strokeWidth="3.2" />
        <path d="M24 15.5 26.7 21.3 32.5 24 26.7 26.7 24 32.5 21.3 26.7 15.5 24 21.3 21.3Z" fill="var(--brand-red)" />
      </svg>
      <span className="logo-wordmark"><b>N360S</b><small>Nova 360 Solutions</small></span>
    </span>
  );
}
