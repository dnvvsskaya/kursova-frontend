import AssetCard from './AssetCard';

export default function AssetGrid({ assets, loading }) {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 12,
  };

  if (loading) {
    return (
      <div style={gridStyle}>
        {[...Array(8)].map((_, i) => (
          <div key={i} className="card" style={{ overflow: 'hidden' }}>
            <div className="skeleton" style={{ aspectRatio: '16/9' }} />
            <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="skeleton" style={{ height: 14, width: '70%' }} />
              <div className="skeleton" style={{ height: 12, width: '45%' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!assets || assets.length === 0) {
    return (
      <div className="empty-state">
        <DocumentPlaceholder />
        <p className="empty-state-title">Файли не знайдено</p>
        <p className="empty-state-desc">Спробуйте змінити фільтри або пошуковий запит</p>
      </div>
    );
  }

  return (
    <div style={gridStyle}>
      {assets.map((asset) => (
        <AssetCard key={asset.id} asset={asset} />
      ))}
    </div>
  );
}

function DocumentPlaceholder() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}
