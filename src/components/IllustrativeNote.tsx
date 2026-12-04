type Props = {
  tone?: 'light' | 'dark';
  className?: string;
};

/** Visible disclosure placed next to editorial stock photography. */
export default function IllustrativeNote({ tone = 'light', className = '' }: Props) {
  return (
    <p className={`illustrative-note ${tone === 'dark' ? 'illustrative-note--dark' : ''} ${className}`.trim()}>
      Illustrative photography — not Kericho High School.
    </p>
  );
}
