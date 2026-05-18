export default function Input({ className = '', error, ...props }) {
  return (
    <div className="w-full">
      <input
        className={`input ${error ? 'input-error' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p style={{ marginTop: 4, fontSize: 12, color: '#f87171' }}>{error}</p>
      )}
    </div>
  );
}
