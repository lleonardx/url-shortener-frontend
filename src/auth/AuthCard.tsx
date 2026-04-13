import { Box, Paper, Stack, Typography } from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';

export default function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        px: 2,
        background:
          'linear-gradient(180deg, #f8fafc 0%, #eef4ff 50%, #f5f7fb 100%)',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 460,
          border: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            p: 4,
            background:
              'linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.06) 100%)',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Stack spacing={1.5}>
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                color: '#fff',
                boxShadow: '0 10px 24px rgba(37, 99, 235, 0.22)',
              }}
            >
              <LinkIcon fontSize="small" />
            </Box>

            <Box>
              <Typography variant="h5">{title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ p: 4 }}>{children}</Box>
      </Paper>
    </Box>
  );
}