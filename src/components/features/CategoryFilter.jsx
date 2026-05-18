import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getCategories } from '../../api/categories';
import { ChevronRightIcon, ChevronDownIcon, FolderIcon } from '@heroicons/react/24/outline';
import Spinner from '../ui/Spinner';

function CategoryItem({ category, activeId, onSelect, level = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = category.children?.length > 0;
  const isActive = category.id === activeId;

  const handleClick = () => {
    onSelect(category.id);
    if (hasChildren) setExpanded(!expanded);
  };

  return (
    <div>
      <button
        onClick={handleClick}
        className={`sidebar-item ${isActive ? 'active' : ''}`}
        style={{ paddingLeft: level * 12 + 12 }}
      >
        {hasChildren ? (
          expanded
            ? <ChevronDownIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
            : <ChevronRightIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
        ) : (
          <span style={{ width: 16, flexShrink: 0 }} />
        )}
        <FolderIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
        <span style={{ flex: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {category.name}
        </span>
      </button>
      {expanded && category.children?.length > 0 && (
        <div>
          {category.children.map((child) => (
            <CategoryItem
              key={child.id}
              category={child}
              activeId={activeId}
              onSelect={onSelect}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CategoryFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const activeCategoryId = searchParams.get('categoryId');

  useEffect(() => {
    getCategories()
      .then((r) => setCategories(r.data || []))
      .catch(() => toast.error('Не вдалося завантажити категорії'))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = (id) => {
    const p = new URLSearchParams();
    if (id !== activeCategoryId) p.set('categoryId', id);
    setSearchParams(p);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 24 }}>
        <Spinner />
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-disabled)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Категорії
        </p>
        {activeCategoryId && (
          <button
            onClick={() => setSearchParams(new URLSearchParams())}
            style={{ fontSize: 11, color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Скинути
          </button>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {categories.map((cat) => (
          <CategoryItem
            key={cat.id}
            category={cat}
            activeId={activeCategoryId}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}
