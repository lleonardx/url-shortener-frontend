import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import type { ShortUrl } from '../../types/shotUrl';

interface FormData {
  originalUrl: string;
  customAlias: string;
}

interface Props {
  open: boolean;
  item: ShortUrl | null;
  loading?: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onSubmit: (data: FormData) => Promise<void>;
}

export default function EditShortUrlDialog({
  open,
  item,
  loading = false,
  errorMessage = null,
  onClose,
  onSubmit,
}: Props) {
  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      originalUrl: '',
      customAlias: '',
    },
  });

  useEffect(() => {
    if (item) {
      reset({
        originalUrl: item.originalUrl,
        customAlias: item.customAlias ?? '',
      });
    }
  }, [item, reset]);

  async function submit(data: FormData) {
    await onSubmit({
      originalUrl: data.originalUrl,
      customAlias: data.customAlias.trim(),
    });
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1.2}  sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'rgba(37,99,235,0.12)',
              color: 'primary.main',
            }}
          >
            <EditOutlinedIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="h6">Editar link</Typography>
            <Typography variant="body2" color="text.secondary">
              Atualize a URL original e o alias do link curto.
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ pt: 3 }}>
        <Stack spacing={2.2}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <TextField
            label="URL original"
            fullWidth
            {...register('originalUrl')}
            helperText="Informe o novo destino do link."
          />

          <TextField
            label="Alias customizado"
            fullWidth
            {...register('customAlias')}
            helperText="Opcional. Se vazio, mantém sem alias customizado."
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit(submit)} variant="contained" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar alterações'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}