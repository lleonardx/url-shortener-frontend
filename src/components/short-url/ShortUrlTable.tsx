import { useState } from 'react';
import {
  Box,
  Chip,
  IconButton,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import LinkOffOutlinedIcon from '@mui/icons-material/LinkOffOutlined';
import { useNavigate } from 'react-router-dom';
import type { ShortUrl } from '../../types/shotUrl';

interface Props {
  data: ShortUrl[];
  loading?: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onShowQr: (item: ShortUrl) => void;
  onEdit: (item: ShortUrl) => void;
  onCopySuccess?: (message: string) => void;
  apiBaseUrl?: string;
}

function TableSkeleton() {
  return (
    <Box sx={{ p: 2 }}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Box
          key={index}
          sx={{
            py: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Stack spacing={1.2}>
            <Skeleton variant="text" width="18%" height={28} />
            <Skeleton variant="text" width="60%" height={22} />
          </Stack>
        </Box>
      ))}
    </Box>
  );
}

export default function ShortUrlTable({
  data,
  loading = false,
  onToggle,
  onDelete,
  onShowQr,
  onEdit,
  onCopySuccess,
  apiBaseUrl = 'http://localhost:5000',
}: Props) {
  const navigate = useNavigate();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(item: ShortUrl) {
    const shortLink = `${apiBaseUrl.replace(/\/$/, '')}/${item.shortCode}`;
    await navigator.clipboard.writeText(shortLink);
    setCopiedId(item._id);
    onCopySuccess?.('Link copiado com sucesso');

    window.setTimeout(() => {
      setCopiedId((current) => (current === item._id ? null : current));
    }, 1600);
  }

  function openShortLink(shortCode: string) {
    const shortLink = `${apiBaseUrl.replace(/\/$/, '')}/${shortCode}`;
    window.open(shortLink, '_blank');
  }

  return (
    <Paper
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          px: 3,
          py: 2.2,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: '#fbfcfe',
        }}
      >
        <Typography variant="h6">Lista de links</Typography>
        <Typography variant="body2" color="text.secondary">
          Visualize, edite, copie e acompanhe o desempenho dos links curtos.
        </Typography>
      </Box>

      {loading ? (
        <TableSkeleton />
      ) : (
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
                <TableCell>Código</TableCell>
                <TableCell>Destino</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Cliques</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} sx={{ py: 9 }}>
                    <Stack spacing={1.5} sx={{ alignItems: 'center', textAlign: 'center' }}>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: 'rgba(100,116,139,0.08)',
                          color: 'text.secondary',
                        }}
                      >
                        <LinkOffOutlinedIcon />
                      </Box>

                      <Typography variant="h6">Nenhum link encontrado</Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ maxWidth: 420 }}
                      >
                        Crie seu primeiro link curto para começar a acompanhar
                        acessos, QR Codes e desempenho.
                      </Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : (
                data.map((item) => (
                  <TableRow
                    key={item._id}
                    hover
                    sx={{
                      cursor: 'default',
                      transition: 'background-color 0.2s ease',
                      '& td': {
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        py: 2.1,
                      },
                    }}
                  >
                    <TableCell>
                      <Stack spacing={0.6}>
                        <Typography sx={{ fontWeight: 800 }}>
                          {item.shortCode}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.customAlias
                            ? 'Alias customizado'
                            : 'Código gerado automaticamente'}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell sx={{ maxWidth: 430 }}>
                      <Stack spacing={0.5}>
                        <Typography
                          variant="body2"
                          sx={{
                            wordBreak: 'break-all',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {item.originalUrl}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          Criado em{' '}
                          {new Date(item.createdAt).toLocaleDateString('pt-BR')}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={item.isActive ? 'Ativo' : 'Inativo'}
                        color={item.isActive ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={String(item.clickCount)}
                        variant="outlined"
                        size="small"
                        sx={{ minWidth: 52 }}
                      />
                    </TableCell>

                    <TableCell align="right">
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ justifyContent: 'flex-end', flexWrap: 'wrap' }}
                      >
                        <Tooltip title="Analytics">
                          <IconButton
                            onClick={() => navigate(`/analytics/${item._id}`)}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            <InsightsOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Editar">
                          <IconButton
                            onClick={() => onEdit(item)}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title={copiedId === item._id ? 'Copiado' : 'Copiar link curto'}>
                          <IconButton
                            onClick={() => handleCopy(item)}
                            color={copiedId === item._id ? 'success' : 'default'}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            {copiedId === item._id ? (
                              <CheckIcon fontSize="small" />
                            ) : (
                              <ContentCopyIcon fontSize="small" />
                            )}
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Abrir link curto">
                          <IconButton
                            onClick={() => openShortLink(item.shortCode)}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            <OpenInNewIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Ver QR Code">
                          <IconButton
                            onClick={() => onShowQr(item)}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            <QrCode2Icon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Ativar ou desativar">
                          <IconButton
                            onClick={() => onToggle(item._id)}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            <SyncAltIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Excluir">
                          <IconButton
                            color="error"
                            onClick={() => onDelete(item._id)}
                            sx={{
                              transition: 'all 0.2s ease',
                              '&:hover': { transform: 'translateY(-1px)' },
                            }}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Box>
      )}
    </Paper>
  );
}