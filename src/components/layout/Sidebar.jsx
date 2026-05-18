import { useState } from 'react';
import { ChevronRightIcon, ChevronDownIcon, FolderIcon } from '@heroicons/react/24/outline';

export default function Sidebar({ categories, onCategorySelect, selectedCategory }) {
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  const toggleCategory = (id) => {
    const next = new Set(expandedCategories);
    next.has(id) ? next.delete(id) : next.add(id);
    setExpandedCategories(next);
  };

  const renderCategory = (category, level = 0) => {
    const hasChildren = category.children?.length > 0;
    const isExpanded = expandedCategories.has(category.id);
    const isSelected = selectedCategory?.id === category.id;

    return (
      <div key={category.id}>
        <button
          onClick={() => {
            if (hasChildren) toggleCategory(category.id);
            onCategorySelect(category);
          }}
          className={`sidebar-item ${isSelected ? 'active' : ''}`}
          style={{ paddingLeft: level * 12 + 12 }}
        >
          {hasChildren ? (
            isExpanded
              ? <ChevronDownIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
              : <ChevronRightIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
          ) : (
            <span style={{ width: 16, flexShrink: 0 }} />
          )}
          <FolderIcon style={{ width: 16, height: 16, flexShrink: 0 }} />
          <span style={{ flex: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {category.name}
          </span>
          {category.assetCount > 0 && (
            <span style={{ fontSize: 11, color: 'var(--text-disabled)', flexShrink: 0 }}>
              {category.assetCount}
            </span>
          )}
        </button>

        {hasChildren && isExpanded && (
          <div>
            {category.children.map(child => renderCategory(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="sidebar" style={{ overflowY: 'auto', height: '100%' }}>
      <div style={{ padding: '16px 12px' }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-disabled)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
          Категорії
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {categories.map(cat => renderCategory(cat))}
        </div>
      </div>
    </aside>
  );
}
