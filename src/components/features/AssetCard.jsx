import { useNavigate } from 'react-router-dom';
import {
  DocumentIcon,
  PhotoIcon,
  VideoCameraIcon,
  MusicalNoteIcon,
  CodeBracketIcon,
} from '@heroicons/react/24/outline';
import { formatFileSize } from '../../utils/helpers';

const getFileIcon = (format) => {
  const f = format?.toLowerCase();
  if (['jpg','jpeg','png','gif','webp','svg'].includes(f)) return <PhotoIcon style={{ width: 24, height: 24, color: 'var(--text-disabled)' }} />;
  if (['mp4','mov','avi','webm'].includes(f))              return <VideoCameraIcon style={{ width: 24, height: 24, color: 'var(--text-disabled)' }} />;
  if (['mp3','wav','ogg'].includes(f))                    return <MusicalNoteIcon style={{ width: 24, height: 24, color: 'var(--text-disabled)' }} />;
  if (['js','jsx','ts','tsx','css','html'].includes(f))   return <CodeBracketIcon style={{ width: 24, height: 24, color: 'var(--text-disabled)' }} />;
  return <DocumentIcon style={{ width: 24, height: 24, color: 'var(--text-disabled)' }} />;
};

export default function AssetCard({ asset }) {
  const navigate = useNavigate();

  return (
    <div
      className="card card-interactive"
      onClick={() => navigate(`/items/${asset.id}`)}
      style={{ overflow: 'hidden' }}
    >
      {/* Preview */}
      <div style={{
        aspectRatio: '16/9',
        background: 'var(--bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {asset.previewUrl ? (
          <img
            src={asset.previewUrl}
            alt={asset.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            {getFileIcon(asset.format)}
            <span style={{ fontSize: 11, color: 'var(--text-disabled)', textTransform: 'uppercase', fontFamily: 'monospace' }}>
              {asset.format}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '10px 12px' }}>
        <p style={{
          fontSize: 13, fontWeight: 500, color: 'var(--text-primary)',
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          marginBottom: 4,
        }}>
          {asset.name}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-disabled)', fontFamily: 'monospace' }}>
          <span style={{ textTransform: 'uppercase' }}>{asset.format}</span>
          <span>·</span>
          <span>{formatFileSize(asset.sizeBytes)}</span>
          {asset.resolution && (
            <>
              <span>·</span>
              <span>{asset.resolution}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}