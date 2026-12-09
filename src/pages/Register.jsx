import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import FormField from '../components/FormField.jsx';
import Button from '../components/Button.jsx';
import StatusPanel from '../components/StatusPanel.jsx';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Password tidak cocok');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 800);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader title="Daftar" subtitle="Buat akun Ruang Diskusi baru" />

      <div className="max-w-md mx-auto">
        {error && (
          <StatusPanel type="error" title="Gagal mendaftar" description={error} />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField
            label="Nama Lengkap"
            id="register-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkapmu"
            required
          />
          <FormField
            label="Email"
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contoh@email.com"
            required
          />
          <FormField
            label="Password"
            id="register-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 8 karakter"
            required
          />
          <FormField
            label="Konfirmasi Password"
            id="register-confirm"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi password"
            required
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            className="w-full"
          >
            Daftar
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-[var(--accent-primary)] font-medium hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
