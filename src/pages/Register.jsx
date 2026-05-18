import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Header from '../components/layout/Header';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', password: '', age: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.firstName) e.firstName = "Імʼя обовʼязкове";
    if (!formData.lastName)  e.lastName  = "Прізвище обовʼязкове";
    if (!formData.email) e.email = 'Email обовʼязковий';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Невірний формат email';
    if (!formData.password) e.password = 'Пароль обовʼязковий';
    else if (formData.password.length < 8) e.password = 'Мінімум 8 символів';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const ok = await register(formData);
      if (ok) navigate('/', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
      <Header />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 52px)', padding: 24 }}>
        <div className="card" style={{ width: '100%', maxWidth: 360, padding: 32 }}>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 24, textAlign: 'center' }}>
            Реєстрація
          </h1>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>Імʼя</label>
                <Input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Іван" error={errors.firstName} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>Прізвище</label>
                <Input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Іваненко" error={errors.lastName} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>Email</label>
              <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" error={errors.email} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>Пароль</label>
              <Input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" error={errors.password} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>Вік</label>
              <Input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="25" error={errors.age} />
            </div>

            <Button type="submit" loading={loading} style={{ width: '100%', marginTop: 4 }}>
              Зареєструватись
            </Button>
          </form>

          <p style={{ marginTop: 20, textAlign: 'center', fontSize: 13, color: 'var(--text-secondary)' }}>
            Вже є акаунт?{' '}
            <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'none' }}>
              Увійти
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
