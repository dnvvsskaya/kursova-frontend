export default function Card({ children, className = '', interactive = false }) {
  return (
    <div className={`card ${interactive ? 'card-interactive' : ''} ${className}`}>
      {children}
    </div>
  );
}
