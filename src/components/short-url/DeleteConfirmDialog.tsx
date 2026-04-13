import {
Box,
Button,
Dialog,
DialogActions,
DialogContent,
DialogTitle,
Divider,
Stack,
Typography,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
  
  interface Props {
open: boolean;
loading?: boolean;
onClose: () => void;
onConfirm: () => void;
}
  
  export default function DeleteConfirmDialog({
    open,
    loading = false,
    onClose,
    onConfirm,
  }: Props) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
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
                bgcolor: 'rgba(220,38,38,0.10)',
                color: 'error.main',
              }}
            >
              <DeleteOutlineIcon fontSize="small" />
            </Box>
  
            <Box>
              <Typography variant="h6">Excluir link</Typography>
              <Typography variant="body2" color="text.secondary">
                Essa ação não poderá ser desfeita.
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>
  
        <Divider />
  
        <DialogContent sx={{ pt: 3 }}>
          <Typography color="text.secondary">
            Tem certeza que deseja excluir este link? O histórico e os dados
            relacionados deixarão de ficar disponíveis na interface.
          </Typography>
        </DialogContent>
  
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button
            color="error"
            variant="contained"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Excluindo...' : 'Excluir link'}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }