export default function Spinner({ size = 'md' }) {
  const dim = { sm: 16, md: 28, lg: 40 }[size] || 28;
  const bw  = { sm: 2,  md: 2,  lg: 3  }[size] || 2;
  return (
    <span
      className="spinner"
      style={{ width: dim, height: dim, borderWidth: bw, display: 'inline-block' }}
    />
  );
}
