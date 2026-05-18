import { useState, useEffect } from 'react';
import Input from '../ui/Input';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const t = setTimeout(() => onSearch(query), 300);
    return () => clearTimeout(t);
  }, [query, onSearch]);

  return (
    <Input
      type="text"
      placeholder="Пошук за назвою..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
