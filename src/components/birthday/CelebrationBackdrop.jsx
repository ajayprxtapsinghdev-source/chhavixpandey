import '../../styles/celebration.css';

export default function CelebrationBackdrop({ className = '' }) {
  return <div className={`celebration-backdrop ${className}`} aria-hidden="true"><span /><span /><span /></div>;
}
