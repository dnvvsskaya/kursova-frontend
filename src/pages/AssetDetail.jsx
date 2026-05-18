import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowDownTrayIcon,
  ClockIcon,
  DocumentIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { getAssetById, getAssetVersions } from '../api/assets';
import Header from '../components/layout/Header';
import Spinner from '../components/ui/Spinner';
import { formatFileSize, formatDate } from '../utils/helpers';

const row = (label, value) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</span>
    <span style={{ fontSize: 13, color: 'var(--text-primary)', fontFamily: 'monospace' }}>{value}</span>
  </div>
);

export default function AssetDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [versionsLoading, setVersionsLoading] = useState(false);

  useEffect(() => {
    getAssetById(id)
      .then((r) => setAsset(r.data))
      .catch(() => { toast.error('Не вдалося завантажити файл'); navigate('/'); })
      .finally(() => setLoading(false));

    setVersionsLoading(true);
    getAssetVersions(id)
      .then((r) => setVersions(r.data || []))
      .catch(() => setVersions([]))
      .finally(() => setVersionsLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
        <Header />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 52px)' }}>
          <Spinner size="lg" />
        </div>
      </div>
    );
  }

  if (!asset) return null;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
      <Header />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '24px 24px' }}>
        {/* Breadcrumb */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)', marginBottom: 24 }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Головна</Link>
          {asset.category && (
            <>
              <span>/</span>
              <Link to={`/catalog?categoryId=${asset.category.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {asset.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span style={{ color: 'var(--text-primary)' }}>{asset.name}</span>
        </nav>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          {/* Preview */}
          <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 320, padding: 24 }}>
            {asset.previewUrl ? (
              <img src={asset.previewUrl} alt={asset.name} style={{ maxWidth: '100%', maxHeight: 400, objectFit: 'contain', borderRadius: 6 }} />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, color: 'var(--text-disabled)' }}>
                <PhotoIcon style={{ width: 48, height: 48 }} />
                <span style={{ fontSize: 14, fontFamily: 'monospace', textTransform: 'uppercase' }}>{asset.format}</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16 }}>{asset.name}</h1>

            {asset.tags?.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                {asset.tags.map((tag, i) => (
                  <Link key={i} to={`/catalog?tag=${tag}`} className="tag tag-blue" style={{ textDecoration: 'none' }}>
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            <div className="card" style={{ padding: '4px 16px', marginBottom: 16 }}>
              {row('Формат', asset.format?.toUpperCase())}
              {row('Розмір', formatFileSize(asset.sizeBytes))}
              {asset.resolution && row('Роздільність', asset.resolution)}
              {asset.category && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Категорія</span>
                  <Link to={`/catalog?categoryId=${asset.category.id}`} style={{ fontSize: 13, color: 'var(--accent)', textDecoration: 'none' }}>
                    {asset.category.name}
                  </Link>
                </div>
              )}
              {row('Дата', formatDate(asset.createdAt))}
            </div>

            <a
              href={asset.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', textDecoration: 'none' }}
            >
              <ArrowDownTrayIcon style={{ width: 16, height: 16 }} />
              Завантажити
            </a>
          </div>
        </div>

        {/* Versions */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <ClockIcon style={{ width: 16, height: 16, color: 'var(--text-secondary)' }} />
            <h2 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>Історія версій</h2>
          </div>

          {versionsLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 32 }}>
              <Spinner />
            </div>
          ) : versions.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', padding: 32 }}>
              Версій поки немає
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {versions.map((v) => (
                <div key={v.id} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 12px',
                  background: 'var(--raised)', borderRadius: 6,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <DocumentIcon style={{ width: 16, height: 16, color: 'var(--text-disabled)', flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: 13, color: 'var(--text-primary)', margin: 0 }}>{v.name || asset.name}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: 0, fontFamily: 'monospace' }}>
                        {formatDate(v.createdAt)} · {formatFileSize(v.sizeBytes)} · {v.format}
                        {v.resolution && ` · ${v.resolution}`}
                      </p>
                    </div>
                  </div>
                  <a href={v.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm" style={{ textDecoration: 'none' }}>
                    Завантажити
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
