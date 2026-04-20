import { useEffect, useRef, useState } from 'react';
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
import QrCode2Icon from '@mui/icons-material/QrCode2';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import DownloadIcon from '@mui/icons-material/Download';
import SaveIcon from '@mui/icons-material/Save';
import { QRCodeCanvas } from 'qrcode.react';
import { toPng } from 'html-to-image';
import { updateQrStyle } from '../../services/shortUrlService';
import type { ShortUrl } from '../../types/shotUrl';
interface Props {
  open: boolean;
  item: ShortUrl | null;
  onClose: () => void;
  onSaved?: () => void;
}

export default function QrCodeDialog({
  open,
  item,
  onClose,
  onSaved,
}: Props) {
  const qrWrapperRef = useRef<HTMLDivElement | null>(null);

  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!item) return;

    setFgColor(item.qrForegroundColor || '#000000');
    setBgColor(item.qrBackgroundColor || '#ffffff');
    setLogoDataUrl(item.qrLogoDataUrl || null);
    setFeedback(null);
    setErrorMessage(null);
  }, [item]);

  const shortLink = item ? `http://localhost:5000/${item.shortCode}` : '';

  async function handleDownload() {
    if (!qrWrapperRef.current || !item) return;

    const dataUrl = await toPng(qrWrapperRef.current, {
      cacheBust: true,
      pixelRatio: 2,
    });

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${item.shortCode}-custom-qrcode.png`;
    a.click();
  }

  function handleLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setLogoDataUrl(String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  }

  async function handleSave() {
    if (!item) return;

    setSaving(true);
    setFeedback(null);
    setErrorMessage(null);

    try {
      await updateQrStyle(item._id, {
        qrForegroundColor: fgColor,
        qrBackgroundColor: bgColor,
        qrLogoDataUrl: logoDataUrl,
      });

      setFeedback('Configuração do QR salva com sucesso');
      onSaved?.();
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || 'Erro ao salvar configuração do QR'
      );
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setFgColor('#000000');
    setBgColor('#ffffff');
    setLogoDataUrl(null);
    setFeedback(null);
    setErrorMessage(null);
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'rgba(124,58,237,0.12)',
              color: '#7c3aed',
            }}
          >
            <QrCode2Icon fontSize="small" />
          </Box>

          <Box>
            <Typography variant="h6">QR Code personalizado</Typography>
            <Typography variant="body2" color="text.secondary">
              Ajuste cor, fundo e logo e salve para esse link.
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ pt: 3 }}>
        <Stack spacing={3}>
          {feedback && <Alert severity="success">{feedback}</Alert>}
          {errorMessage && <Alert severity="error">{errorMessage}</Alert>}

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 2,
            }}
          >
            <TextField
              label="Cor do QR"
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
            />

            <TextField
              label="Cor de fundo"
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>

          <Stack spacing={1}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              Logo central
            </Typography>

            <Button
              component="label"
              variant="outlined"
              startIcon={<UploadFileIcon />}
            >
              Selecionar logo
              <input
                hidden
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleLogoChange}
              />
            </Button>

            <Typography variant="caption" color="text.secondary">
              Use preferencialmente imagem quadrada com fundo transparente.
            </Typography>
          </Stack>

          <Box
            sx={{
              p: 3,
              borderRadius: 4,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: '#f8fafc',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Box
              ref={qrWrapperRef}
              sx={{
                width: 320,
                height: 320,
                bgcolor: bgColor,
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                p: 2,
              }}
            >
              {item ? (
                <>
                  <QRCodeCanvas
                    value={shortLink}
                    size={260}
                    fgColor={fgColor}
                    bgColor={bgColor}
                    level="H"
                    includeMargin
                  />

                  {logoDataUrl && (
                    <Box
                      component="img"
                      src={logoDataUrl}
                      alt="Logo"
                      sx={{
                        width: 64,
                        height: 64,
                        objectFit: 'contain',
                        position: 'absolute',
                        borderRadius: 2,
                        p: 0.5,
                        bgcolor: '#fff',
                        boxShadow: '0 6px 18px rgba(15,23,42,0.15)',
                      }}
                    />
                  )}
                </>
              ) : (
                <Typography>Nenhum link selecionado.</Typography>
              )}
            </Box>
          </Box>

          {item && (
            <Box
              sx={{
                width: '100%',
                p: 2,
                borderRadius: 3,
                bgcolor: '#f8fafc',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Link curto
              </Typography>

              <Typography
                variant="body2"
                sx={{ mt: 0.5, wordBreak: 'break-all', fontWeight: 600 }}
              >
                {shortLink}
              </Typography>
            </Box>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={handleReset}>Resetar</Button>
        <Button onClick={onClose}>Fechar</Button>
        <Button
          variant="outlined"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          disabled={!item || saving}
        >
          {saving ? 'Salvando...' : 'Salvar estilo'}
        </Button>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          onClick={handleDownload}
          disabled={!item}
        >
          Baixar QR
        </Button>
      </DialogActions>
    </Dialog>
  );
}