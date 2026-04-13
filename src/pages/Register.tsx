import { useState } from 'react';
import {
  Alert,
  Button,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

import { register } from '../auth/authService';
import { saveAuth } from '../auth/authStore';
import AuthCard from '../auth/AuthCard';

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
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
      const data = await register(form);
      saveAuth(data);
      navigate('/', { replace: true });
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || 'Erro ao criar conta'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Criar conta"
      subtitle="Cadastre-se para começar a encurtar links e acompanhar acessos."
    >
      <form onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <TextField
            label="Nome"
            value={form.name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, name: e.target.value }))
            }
            fullWidth
          />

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
            {loading ? 'Criando conta...' : 'Criar conta'}
          </Button>

          <Typography variant="body2" color="text.secondary">
            Já tem conta?{' '}
            <Link component={RouterLink} to="/login" underline="hover">
              Fazer login
            </Link>
          </Typography>
        </Stack>
      </form>
    </AuthCard>
  );
}