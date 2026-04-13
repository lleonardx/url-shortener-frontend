import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import {
  Box,
  Chip,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import LinkIcon from '@mui/icons-material/Link';
import ScheduleIcon from '@mui/icons-material/Schedule';
import LanguageIcon from '@mui/icons-material/Language';
import { alpha } from '@mui/material/styles';
import { getShortUrlAnalytics } from '../services/shortUrlService';

function MetricCard({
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
      }}
    >
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Stack spacing={0.5}>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h5">{value}</Typography>
        </Stack>

        <Box
          sx={{
            width: 48,
            height: 48,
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

function AnalyticsSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="text" width="30%" height={48} />
      <Skeleton variant="rectangular" height={140} sx={{ borderRadius: 4 }} />
      <Skeleton variant="rectangular" height={280} sx={{ borderRadius: 4 }} />
    </Stack>
  );
}

export default function ShortUrlAnalyticsPage() {
  const { id = '' } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['short-url-analytics', id],
    queryFn: () => getShortUrlAnalytics(id),
    enabled: !!id,
  });

  const lastClick = useMemo(() => {
    if (!data?.clicks?.length) return '-';
    return new Date(data.clicks[0].createdAt).toLocaleString('pt-BR');
  }, [data]);

  if (isLoading) {
    return <AnalyticsSkeleton />;
  }

  if (!data) {
    return <Typography>Analytics não encontrado.</Typography>;
  }

  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Typography variant="h4">Analytics do link</Typography>
        <Typography color="text.secondary">
          Acompanhe os acessos, origem e atividade do link curto.
        </Typography>
      </Stack>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack spacing={1.5}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={1.5}
            sx={{ justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'center' } }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                {data.shortUrl.shortCode}
              </Typography>
              <Typography sx={{ wordBreak: 'break-all' }}>
                {data.shortUrl.originalUrl}
              </Typography>
            </Box>

            <Chip
              label={data.shortUrl.isActive ? 'Ativo' : 'Inativo'}
              color={data.shortUrl.isActive ? 'success' : 'default'}
              size="small"
            />
          </Stack>
        </Stack>
      </Paper>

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
        <MetricCard
          title="Total de cliques"
          value={data.shortUrl.clickCount}
          icon={<AdsClickIcon />}
          accent="#2563eb"
        />
        <MetricCard
          title="Código curto"
          value={data.shortUrl.shortCode}
          icon={<LinkIcon />}
          accent="#7c3aed"
        />
        <MetricCard
          title="Último acesso"
          value={lastClick}
          icon={<ScheduleIcon />}
          accent="#f59e0b"
        />
        <MetricCard
          title="Eventos"
          value={data.clicks.length}
          icon={<LanguageIcon />}
          accent="#16a34a"
        />
      </Box>

      <Paper
        elevation={0}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: 3, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h6">Eventos de clique</Typography>
          <Typography variant="body2" color="text.secondary">
            Histórico detalhado de acessos registrados.
          </Typography>
        </Box>

        <Box sx={{ overflowX: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  '& th': {
                    bgcolor: '#f8fafc',
                    color: 'text.secondary',
                    fontWeight: 700,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                  },
                }}
              >
                <TableCell>IP</TableCell>
                <TableCell>User Agent</TableCell>
                <TableCell>Referrer</TableCell>
                <TableCell>Data</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data.clicks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} sx={{ py: 7 }}>
                    <Stack spacing={1} sx={{ alignItems: 'center' }}>
                      <Typography variant="h6">Nenhum clique registrado</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Os acessos aparecerão aqui assim que o link for utilizado.
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : (
                data.clicks.map((click) => (
                  <TableRow
                    key={click._id}
                    hover
                    sx={{
                      '& td': {
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        py: 2,
                      },
                    }}
                  >
                    <TableCell>{click.ip || '-'}</TableCell>
                    <TableCell sx={{ maxWidth: 360, wordBreak: 'break-word' }}>
                      {click.userAgent || '-'}
                    </TableCell>
                    <TableCell sx={{ maxWidth: 260, wordBreak: 'break-word' }}>
                      {click.referrer || '-'}
                    </TableCell>
                    <TableCell>
                      {new Date(click.createdAt).toLocaleString('pt-BR')}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Box>
      </Paper>
    </Stack>
  );
}