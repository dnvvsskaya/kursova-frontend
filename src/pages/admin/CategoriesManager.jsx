import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../api/categories';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Dropdown from '../../components/ui/Dropdown';
import Spinner from '../../components/ui/Spinner';
import client from '../../api/client';

async function fetchAllCategories() {
  const rootRes = await getCategories();
  const roots = rootRes.data || [];

  const result = [];

  async function traverse(categories) {
    for (const cat of categories) {
      result.push(cat);
      if (cat.children && cat.children.length > 0) {
        await traverse(cat.children);
      } else {
        try {
          const res = await client.get(`/categories/${cat.id}`);
          const full = res.data;
          if (full.children && full.children.length > 0) {
            await traverse(full.children);
          }
        } catch {
          // ignore
        }
      }
    }
  }

  await traverse(roots);
  return result;
}

function buildTree(categories) {
  const map = {};
  const roots = [];

  categories.forEach((cat) => {
    map[cat.id] = { ...cat, children: [] };
  });

  categories.forEach((cat) => {
    const parentId = cat.parentId ?? null;
    if (parentId && map[parentId]) {
      map[parentId].children.push(map[cat.id]);
    } else {
      roots.push(map[cat.id]);
    }
  });

  return roots;
}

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

function CategoryTree({ categories, onEdit, onDelete, level = 0 }) {
  return (
    <div className="space-y-1">
      {categories.map((category) => (
        <div key={category.id}>
          <div
            className="flex items-center justify-between p-3 rounded-lg transition-colors"
            style={{
              marginLeft: `${level * 20}px`,
              backgroundColor: level === 0 ? 'var(--raised)' : 'var(--surface)',
              borderLeft: level > 0 ? '2px solid var(--border-ghost)' : 'none',
            }}
          >
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {category.name}
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => onEdit(category)}
                className="text-sm"
                style={{ color: 'var(--accent)' }}
              >
                Редагувати
              </button>
              <button
                onClick={() => onDelete(category.id)}
                className="text-sm"
                style={{ color: '#f87171' }}
              >
                Видалити
              </button>
            </div>
          </div>
          {category.children && category.children.length > 0 && (
            <CategoryTree
              categories={category.children}
              onEdit={onEdit}
              onDelete={onDelete}
              level={level + 1}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function CategoriesManager() {
  const [treeCategories, setTreeCategories] = useState([]);
  const [flatCategories, setFlatCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', parentId: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const all = await fetchAllCategories();
      const tree = buildTree(all);
      setTreeCategories(tree);
      setFlatCategories(flattenTree(tree));
    } catch (error) {
      console.error('Failed to load categories:', error);
      toast.error('Не вдалося завантажити категорії');
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingCategory(null);
    setFormData({ name: '', parentId: '' });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      parentId: category.parentId ?? '',
    });
    setErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Назва обов'язкова";
    }
    if (editingCategory && formData.parentId === editingCategory.id) {
      newErrors.parentId = 'Категорія не може бути батьком самої себе';
    }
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
        parentId: formData.parentId || null,
      };

      if (editingCategory) {
        await updateCategory(editingCategory.id, data);
        toast.success('Категорію оновлено');
      } else {
        await createCategory(data);
        toast.success('Категорію створено');
      }

      setModalOpen(false);
      loadCategories();
    } catch (error) {
      console.error('Category save error:', error.response?.data);
      toast.error(error.response?.data?.message || 'Помилка збереження');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Видалити цю категорію?')) return;
    try {
      await deleteCategory(id);
      toast.success('Категорію видалено');
      loadCategories();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Помилка видалення');
    }
  };

  const parentOptions = [
    { value: '', label: 'Без батька (коренева)' },
    ...flatCategories
      .filter((cat) => !editingCategory || cat.id !== editingCategory.id)
      .map((cat) => ({
        value: cat.id,
        label: '\u00A0'.repeat(cat.depth * 4) + (cat.depth > 0 ? '└ ' : '') + cat.name,
      })),
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "var(--text-primary)" }}>Управління категоріями</h1>
        <Button onClick={openCreateModal}>Створити категорію</Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="card p-6">
          {treeCategories.length === 0 ? (
            <div className="text-center py-8" style={{ color: 'var(--text-secondary)' }}>
              Категорій поки немає
            </div>
          ) : (
            <CategoryTree
              categories={treeCategories}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          )}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? 'Редагувати категорію' : 'Створити категорію'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Назва</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={errors.name}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Батьківська категорія</label>
            <Dropdown
              value={formData.parentId}
              onChange={(value) => setFormData({ ...formData, parentId: value })}
              options={parentOptions}
            />
            {errors.parentId && (
              <p className="mt-1 text-sm" style={{ color: '#f87171' }}>
                {errors.parentId}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={submitting} className="flex-1">
              {submitting ? <Spinner size="sm" /> : editingCategory ? 'Зберегти' : 'Створити'}
            </Button>
            <Button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 btn-ghost"
            >
              Скасувати
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}