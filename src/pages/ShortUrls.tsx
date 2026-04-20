import { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Paper,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import AddLinkIcon from '@mui/icons-material/AddLink';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import { alpha } from '@mui/material/styles';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import ShortUrlForm, {
  type ShortUrlFormData,
} from '../components/short-url/ShortUrlForm';
import ShortUrlTable from '../components/short-url/ShortUrlTable';
import QrCodeDialog from '../components/short-url/QrCodeDialog';
import EditShortUrlDialog from '../components/short-url/EditShortUrlDialog';
import DeleteConfirmDialog from '../components/short-url/DeleteConfirmDialog';
import {
  createShortUrl,
  deleteShortUrl,
  getShortUrls,
  toggleShortUrl,
  updateShortUrl,
} from '../services/shortUrlService';
import type { ShortUrl } from '../types/shotUrl';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function StatCard({
  title,
  value,
  icon,
  accent,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  accent: string;
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        border: '1px solid',
        borderColor: 'divider',
        height: '100%',
        transition: 'all 0.2s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 12px 24px rgba(15,23,42,0.06)',
        },
      }}
    >
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Stack spacing={0.7}>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h5">{value}</Typography>
        </Stack>

        <Box
          sx={{
            width: 50,
            height: 50,
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: alpha(accent, 0.12),
            color: accent,
          }}
        >
          {icon}
        </Box>
      </Stack>
    </Paper>
  );
}

function HeroSection() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, md: 4 },
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
        position: 'relative',
        background:
          'linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.06) 100%)',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -40,
          right: -40,
          width: 180,
          height: 180,
          borderRadius: '50%',
          bgcolor: 'rgba(37,99,235,0.08)',
          filter: 'blur(8px)',
        }}
      />

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' }, position: 'relative' }}
      >
        <Stack spacing={1.2} sx={{ maxWidth: 760 }}>
          <Typography variant="h4">
            Encurte links com visual profissional e gestão simples
          </Typography>

          <Typography color="text.secondary" sx={{ maxWidth: 680 }}>
            Crie links curtos, gere QR Codes, acompanhe cliques e administre tudo
            em uma interface mais limpa, funcional e pronta para evoluir.
          </Typography>
        </Stack>

        <Button
          variant="contained"
          endIcon={<NorthEastIcon />}
          sx={{ minWidth: 180 }}
          onClick={() => {
            const form = document.getElementById('short-url-form');
            form?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        >
          Novo link
        </Button>
      </Stack>
    </Paper>
  );
}

export default function ShortUrls() {
  const queryClient = useQueryClient();

  const [selectedQr, setSelectedQr] = useState<ShortUrl | null>(null);
  const [selectedEdit, setSelectedEdit] = useState<ShortUrl | null>(null);
  const [selectedDelete, setSelectedDelete] = useState<ShortUrl | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [editError, setEditError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const { data = [], isLoading } = useQuery({
    queryKey: ['short-urls'],
    queryFn: getShortUrls,
  });

  const createMutation = useMutation({
    mutationFn: createShortUrl,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['short-urls'] });
      setFormError(null);
      setFeedback({ type: 'success', message: 'Link criado com sucesso' });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Erro ao criar o link';
      setFormError(message);
      setFeedback({ type: 'error', message });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: { originalUrl?: string; customAlias?: string } }) =>
      updateShortUrl(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['short-urls'] });
      setEditError(null);
      setSelectedEdit(null);
      setFeedback({ type: 'success', message: 'Link atualizado com sucesso' });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || 'Erro ao atualizar o link';
      setEditError(message);
      setFeedback({ type: 'error', message });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: toggleShortUrl,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['short-urls'] });
      setFeedback({ type: 'success', message: 'Status do link atualizado' });
    },
    onError: () => {
      setFeedback({ type: 'error', message: 'Erro ao alterar o status do link' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteShortUrl,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['short-urls'] });
      setSelectedDelete(null);
      setFeedback({ type: 'success', message: 'Link removido com sucesso' });
    },
    onError: () => {
      setFeedback({ type: 'error', message: 'Erro ao remover o link' });
    },
  });

  async function handleCreate(data: ShortUrlFormData) {
    await createMutation.mutateAsync({
      originalUrl: data.originalUrl,
      customAlias: data.customAlias || undefined,
      generateQrCode: data.generateQrCode,
    });
  }

  async function handleEdit(data: { originalUrl: string; customAlias: string }) {
    if (!selectedEdit) return;

    await updateMutation.mutateAsync({
      id: selectedEdit._id,
      payload: {
        originalUrl: data.originalUrl,
        customAlias: data.customAlias || undefined,
      },
    });
  }

  const filteredData = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return data;

    return data.filter((item) => {
      return (
        item.shortCode.toLowerCase().includes(term) ||
        item.originalUrl.toLowerCase().includes(term) ||
        (item.customAlias || '').toLowerCase().includes(term)
      );
    });
  }, [data, search]);

  const stats = useMemo(() => {
    const totalLinks = data.length;
    const totalQr = data.filter((item) => !!item.qrCodeDataUrl).length;
    const totalClicks = data.reduce((acc, item) => acc + item.clickCount, 0);
    const totalActive = data.filter((item) => item.isActive).length;

    return {
      totalLinks,
      totalQr,
      totalClicks,
      totalActive,
    };
  }, [data]);

  return (
    <Stack spacing={3}>
      <HeroSection />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            xl: 'repeat(4, 1fr)',
          },
          gap: 2,
        }}
      >
        <StatCard
          title="Total de links"
          value={stats.totalLinks}
          icon={<LinkIcon />}
          accent="#2563eb"
        />
        <StatCard
          title="Links ativos"
          value={stats.totalActive}
          icon={<AddLinkIcon />}
          accent="#16a34a"
        />
        <StatCard
          title="QR Codes gerados"
          value={stats.totalQr}
          icon={<QrCode2Icon />}
          accent="#7c3aed"
        />
        <StatCard
          title="Total de cliques"
          value={stats.totalClicks}
          icon={<AdsClickIcon />}
          accent="#f59e0b"
        />
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '400px 1fr',
          },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box id="short-url-form">
          <ShortUrlForm
            onSubmit={handleCreate}
            loading={createMutation.isPending}
            errorMessage={formError}
          />
        </Box>

        <Stack spacing={2}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              sx={{ justifyContent: 'space-between', alignItems: { xs: 'stretch', md: 'center' } }}
            >
              <Box>
                <Typography variant="h6">Links cadastrados</Typography>
                <Typography variant="body2" color="text.secondary">
                  Busque por código, alias ou URL original.
                </Typography>
              </Box>

              <TextField
                label="Buscar"
                placeholder="Ex.: campanha, site, cliente..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ minWidth: { xs: '100%', md: 320 } }}
              />
            </Stack>
          </Paper>

          <ShortUrlTable
            data={filteredData}
            loading={isLoading}
            onToggle={(id) => toggleMutation.mutate(id)}
            onDelete={(id) => {
              const item = data.find((x) => x._id === id) || null;
              setSelectedDelete(item);
            }}
            onShowQr={(item) => setSelectedQr(item)}
            onEdit={(item) => setSelectedEdit(item)}
            onCopySuccess={(message) =>
              setFeedback({ type: 'success', message })
            }
            apiBaseUrl={API_BASE_URL}
          />
        </Stack>
      </Box>

      <QrCodeDialog
        open={!!selectedQr}
        item={selectedQr}
        onClose={() => setSelectedQr(null)}
        onSaved={() => {
          queryClient.invalidateQueries({ queryKey: ['short-urls'] });
  }}
      />

      <EditShortUrlDialog
        open={!!selectedEdit}
        item={selectedEdit}
        onClose={() => {
          setSelectedEdit(null);
          setEditError(null);
        }}
        onSubmit={handleEdit}
        loading={updateMutation.isPending}
        errorMessage={editError}
      />

      <DeleteConfirmDialog
        open={!!selectedDelete}
        onClose={() => setSelectedDelete(null)}
        onConfirm={() => {
          if (selectedDelete) {
            deleteMutation.mutate(selectedDelete._id);
          }
        }}
        loading={deleteMutation.isPending}
      />

      <Snackbar
        open={!!feedback}
        autoHideDuration={2800}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        onClose={() => setFeedback(null)}
      >
        <Alert
          severity={feedback?.type || 'success'}
          onClose={() => setFeedback(null)}
          sx={{ width: '100%' }}
        >
          {feedback?.message || ''}
        </Alert>
      </Snackbar>
    </Stack>
  );
}