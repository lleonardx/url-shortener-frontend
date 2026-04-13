import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddLinkIcon from '@mui/icons-material/AddLink';
import QrCode2Icon from '@mui/icons-material/QrCode2';

const schema = z.object({
  originalUrl: z.string().url('Informe uma URL válida'),
  customAlias: z.string().optional(),
  generateQrCode: z.boolean(),
});

export type ShortUrlFormData = z.infer<typeof schema>;

interface Props {
  onSubmit: (data: ShortUrlFormData) => Promise<void>;
  loading?: boolean;
  errorMessage?: string | null;
}

export default function ShortUrlForm({
  onSubmit,
  loading = false,
  errorMessage = null,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<ShortUrlFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      originalUrl: '',
      customAlias: '',
      generateQrCode: true,
    },
  });

  const generateQrCode = watch('generateQrCode');

  async function submit(data: ShortUrlFormData) {
    await onSubmit({
      ...data,
      customAlias: data.customAlias?.trim() || undefined,
    });

    reset({
      originalUrl: '',
      customAlias: '',
      generateQrCode: true,
    });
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
      <Box sx={{ p: 3 }}>
        <Stack spacing={1}>
                    <Stack
            direction="row"
            spacing={1.2}
            sx={{ alignItems: 'center' }}
            >
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'rgba(37,99,235,0.10)',
                color: 'primary.main',
              }}
            >
              <AddLinkIcon fontSize="small" />
            </Box>

            <Box>
              <Typography variant="h6">Criar novo link</Typography>
              <Typography variant="body2" color="text.secondary">
                Cadastre uma URL curta com alias e QR Code opcional.
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Box>

      <Divider />

      <Box sx={{ p: 3 }}>
        <Stack spacing={2.5}>
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <form onSubmit={handleSubmit(submit)}>
            <Stack spacing={2.5}>
              <TextField
                label="URL original"
                placeholder="https://exemplo.com/pagina"
                fullWidth
                {...register('originalUrl')}
                error={!!errors.originalUrl}
                helperText={
                  errors.originalUrl?.message ||
                  'Informe o endereço completo que será aberto.'
                }
              />

              <TextField
                label="Alias customizado"
                placeholder="campanha-verao"
                fullWidth
                {...register('customAlias')}
                error={!!errors.customAlias}
                helperText={
                  errors.customAlias?.message ||
                  'Opcional. Se não preencher, o sistema gera automaticamente.'
                }
              />

              <Box
                sx={{
                  p: 1.5,
                  border: '1px dashed',
                  borderColor: 'divider',
                  borderRadius: 3,
                  bgcolor: generateQrCode ? 'rgba(124,58,237,0.04)' : '#fff',
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={generateQrCode}
                      onChange={(e) =>
                        setValue('generateQrCode', e.target.checked, {
                          shouldValidate: true,
                        })
                      }
                    />
                  }
                  label={
                    <Stack spacing={0.2}>
                      <Stack direction="row" spacing={1} sx ={{ alignItems:"center"}}>
                        <QrCode2Icon fontSize="small" />
                        <Typography sx={{ fontWeight: 700 }}>
                          Gerar QR Code
                        </Typography>
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        Cria automaticamente um QR Code para o link curto.
                      </Typography>
                    </Stack>
                  }
                  sx={{ alignItems: 'flex-start', m: 0 }}
                />
              </Box>

              <Button
                type="submit"
                variant="contained"
                disabled={loading}
                sx={{ mt: 0.5 }}
              >
                {loading ? 'Criando link...' : 'Criar link'}
              </Button>
            </Stack>
          </form>
        </Stack>
      </Box>
    </Paper>
  );
}