import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getAllAssets, createAsset, updateAsset, deleteAsset } from '../../api/assets';
import { getCategories } from '../../api/categories';
import Table from '../../components/ui/Table';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Dropdown from '../../components/ui/Dropdown';
import Spinner from '../../components/ui/Spinner';

function flattenTree(nodes, depth = 0) {
  const result = [];
  for (const node of nodes) {
    result.push({ ...node, depth });
    if (node.children && node.children.length > 0) {
      result.push(...flattenTree(node.children, depth + 1));
    }
  }
  return result;
}

export default function AssetsManager() {
  const [assets, setAssets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    format: '',
    sizeBytes: '',
    resolution: '',
    previewUrl: '',
    downloadUrl: '',
    categoryId: '',
    tags: '',
    adminOnly: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadAssets();
    loadCategories();
  }, []);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const response = await getAllAssets();
      setAssets(response.data || []);
    } catch (error) {
      console.error('Failed to load assets:', error);
      toast.error('Не вдалося завантажити ассети');
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(flattenTree(response.data || []));
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  };

  const openCreateModal = () => {
    setEditingAsset(null);
    setFormData({ name: '', format: '', sizeBytes: '', resolution: '', previewUrl: '', downloadUrl: '', categoryId: '', tags: '', adminOnly: false });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (asset) => {
    setEditingAsset(asset);
    setFormData({
      name: asset.name,
      format: asset.format || '',
      sizeBytes: asset.sizeBytes ?? '',
      resolution: asset.resolution || '',
      previewUrl: asset.previewUrl || '',
      downloadUrl: asset.downloadUrl,
      categoryId: asset.category?.id || '',
      tags: asset.tags?.join(', ') || '',
      adminOnly: asset.adminOnly || false,
    });
    setErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Назва обов'язкова";
    if (!formData.format) newErrors.format = "Формат обов'язковий";
    if (!formData.sizeBytes) newErrors.sizeBytes = "Розмір обов'язковий";
    if (!formData.resolution) newErrors.resolution = "Роздільність обов'язкова";
    if (!formData.downloadUrl) newErrors.downloadUrl = "URL завантаження обов'язковий";
    if (!formData.categoryId) newErrors.categoryId = "Категорія обов'язкова";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const data = {
        name: formData.name,
        format: formData.format,
        sizeBytes: Number(formData.sizeBytes),
        resolution: formData.resolution,
        previewUrl: formData.previewUrl || null,
        downloadUrl: formData.downloadUrl,
        categoryId: formData.categoryId,
        tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        adminOnly: formData.adminOnly,
      };

      if (editingAsset) {
        await updateAsset(editingAsset.id, data);
        toast.success('Ассет оновлено');
      } else {
        await createAsset(data);
        toast.success('Ассет створено');
      }

      setModalOpen(false);
      loadAssets();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Помилка збереження');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Видалити цей ассет?')) return;
    try {
      await deleteAsset(id);
      toast.success('Ассет видалено');
      loadAssets();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Помилка видалення');
    }
  };

  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: '\u00A0'.repeat(cat.depth * 4) + (cat.depth > 0 ? '└ ' : '') + cat.name,
  }));

  const columns = [
    {
      header: "Прев'ю",
      key: 'preview',
      render: (row) => (
        <div
          className="w-16 h-16 rounded flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          {row.previewUrl ? (
            <img src={row.previewUrl} alt={row.name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {row.format}
            </span>
          )}
        </div>
      ),
    },
    { header: 'Назва', key: 'name' },
    { header: 'Категорія', key: 'category', render: (row) => row.category?.name || '—' },
    {
      header: 'Теги',
      key: 'tags',
      render: (row) => row.tags?.length ? row.tags.join(', ') : '—',
    },
    {
      header: 'Дії',
      key: 'actions',
      render: (row) => (
        <div className="flex gap-2">
          <button onClick={() => openEditModal(row)} className="text-sm" style={{ color: 'var(--accent)' }}>
            Редагувати
          </button>
          <button onClick={() => handleDelete(row.id)} className="text-sm" style={{ color: '#f87171' }}>
            Видалити
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "var(--text-primary)" }}>Управління ассетами</h1>
        <Button onClick={openCreateModal}>Створити ассет</Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner size="lg" /></div>
      ) : (
        <div className="card p-3 sm:p-6 overflow-x-auto">
          <Table columns={columns} data={assets} />
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingAsset ? 'Редагувати ассет' : 'Створити ассет'}
      >
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Назва</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={errors.name}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Формат</label>
              <Input
                value={formData.format}
                onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                placeholder="png, gif, mp4..."
                error={errors.format}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Роздільність</label>
              <Input
                value={formData.resolution}
                onChange={(e) => setFormData({ ...formData, resolution: e.target.value })}
                placeholder="1920x1080"
                error={errors.resolution}
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Розмір (байти)</label>
            <Input
              type="number"
              value={formData.sizeBytes}
              onChange={(e) => setFormData({ ...formData, sizeBytes: e.target.value })}
              placeholder="1048576"
              error={errors.sizeBytes}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>URL завантаження</label>
            <Input
              value={formData.downloadUrl}
              onChange={(e) => setFormData({ ...formData, downloadUrl: e.target.value })}
              error={errors.downloadUrl}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>URL прев'ю</label>
            <Input
              value={formData.previewUrl}
              onChange={(e) => setFormData({ ...formData, previewUrl: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Категорія</label>
            <Dropdown
              value={formData.categoryId}
              onChange={(value) => setFormData({ ...formData, categoryId: value })}
              options={categoryOptions}
              placeholder="Оберіть категорію"
            />
            {errors.categoryId && (
              <p className="mt-1 text-sm" style={{ color: '#f87171' }}>{errors.categoryId}</p>
            )}
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Теги (через кому)</label>
            <Input
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="tag1, tag2, tag3"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="adminOnly"
              checked={formData.adminOnly}
              onChange={(e) => setFormData({ ...formData, adminOnly: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="adminOnly" style={{ fontSize: 12, color: "var(--text-secondary)" }}>Тільки для адміністраторів</label>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button type="submit" disabled={submitting} className="flex-1">
              {submitting ? <Spinner size="sm" /> : editingAsset ? 'Зберегти' : 'Створити'}
            </Button>
            <Button type="button" onClick={() => setModalOpen(false)} className="flex-1 btn-ghost">
              Скасувати
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}