import { Button, Card, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main>
      <Card variant="outlined" sx={{ p: 4, display: 'grid', gap: 2 }}>
        <Stack spacing={1}>
          <Typography variant="h4" component="h2">
            404 — страница не найдена
          </Typography>
          <Typography>
            Проверьте адрес или вернитесь на главную страницу.
          </Typography>
        </Stack>
        <Button component={Link} to="/" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          На главную
        </Button>
      </Card>
    </main>
  );
}

export default NotFoundPage;