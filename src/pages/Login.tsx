import { useState } from 'react';
import {
  Alert,
  Button,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { login } from '../auth/authService';
import { saveAuth } from '../auth/authStore';
import AuthCard from '../auth/AuthCard';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const data = await login(form);
      saveAuth(data);

      const redirectTo = (location.state as any)?.from?.pathname || '/';
      navigate(redirectTo, { replace: true });
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || 'Erro ao fazer login'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Entrar na plataforma"
      subtitle="Acesse sua conta para gerenciar links, QR Codes e analytics."
    >
      <form onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <TextField
            label="E-mail"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
            fullWidth
          />

          <TextField
            label="Senha"
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, password: e.target.value }))
            }
            fullWidth
          />

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>

          <Typography variant="body2" color="text.secondary">
            Ainda não tem conta?{' '}
            <Link component={RouterLink} to="/register" underline="hover">
              Criar conta
            </Link>
          </Typography>
        </Stack>
      </form>
    </AuthCard>
  );
}