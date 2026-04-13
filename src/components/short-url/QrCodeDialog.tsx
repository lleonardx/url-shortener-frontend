import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    Typography,
  } from '@mui/material';
import type { ShortUrl } from '../../types/shotUrl';
  
  interface Props {
    open: boolean;
    item: ShortUrl | null;
    onClose: () => void;
  }
  
  export default function QrCodeDialog({ open, item, onClose }: Props) {
    function handleDownload() {
      if (!item?.qrCodeDataUrl) return;
  
      const a = document.createElement('a');
      a.href = item.qrCodeDataUrl;
      a.download = `${item.shortCode}-qrcode.png`;
      a.click();
    }
  
    const shortLink = item ? `http://localhost:5000/${item.shortCode}` : '';
  
    return (
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle>QR Code</DialogTitle>
  
        <DialogContent>
        <Stack spacing={2} sx={{ pt: 1, alignItems: 'center' }}>
            {item?.qrCodeDataUrl ? (
              <img
                src={item.qrCodeDataUrl}
                alt={`QR Code ${item.shortCode}`}
                style={{ width: '100%', maxWidth: 280, height: 'auto' }}
              />
            ) : (
              <Typography>Esse link não possui QR Code.</Typography>
            )}
  
            {item && (
              <>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  Link curto
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ wordBreak: 'break-all', textAlign: 'center' }}
                >
                  {shortLink}
                </Typography>
              </>
            )}
          </Stack>
        </DialogContent>
  
        <DialogActions>
          <Button onClick={onClose}>Fechar</Button>
          <Button
            variant="contained"
            onClick={handleDownload}
            disabled={!item?.qrCodeDataUrl}
          >
            Baixar
          </Button>
        </DialogActions>
      </Dialog>
    );
  }