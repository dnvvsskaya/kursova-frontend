import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAssets } from '../api/assets';
import Header from '../components/layout/Header';
import CategoryFilter from '../components/features/CategoryFilter';
import AssetGrid from '../components/features/AssetGrid';

export default function Catalog() {
  const [searchParams] = useSearchParams();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const categoryId = searchParams.get('categoryId');
  const tag = searchParams.get('tag');

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (categoryId) params.categoryId = categoryId;
    else if (tag) params.tag = tag;

    getAssets(params)
      .then((r) => setAssets(r.data || []))
      .catch(() => setAssets([]))
      .finally(() => setLoading(false));
  }, [categoryId, tag]);

  const filteredAssets = useMemo(() => {
    if (!searchQuery.trim()) return assets;
    const q = searchQuery.toLowerCase();
    return assets.filter(
      (a) => a.name.toLowerCase().includes(q) || a.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [assets, searchQuery]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <div className="sidebar" style={{ display: 'none' }} id="catalog-sidebar">
          <div style={{ padding: '16px 12px' }}>
            <CategoryFilter />
          </div>
        </div>
        <aside className="sidebar" style={{ overflowY: 'auto' }}>
          <div style={{ padding: '16px 12px' }}>
            <CategoryFilter />
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ padding: '20px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h1 style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                {categoryId ? 'Категорія' : 'Всі файли'}
              </h1>
              <span style={{ fontSize: 12, color: 'var(--text-disabled)' }}>
                {filteredAssets.length} файлів
              </span>
            </div>

            <AssetGrid assets={filteredAssets} loading={loading} />
          </div>
        </main>
      </div>
    </div>
  );
}
