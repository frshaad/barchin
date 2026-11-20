import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { getTranslations } from 'next-intl/server'

import { CustomerUserMenu } from '@/components/layouts/customer/customer-user-menu'
import { Link } from '@/i18n/navigation'
import { getSession } from '@/lib/session'

export async function CustomerHeader() {
  const [session, t, tCommon] = await Promise.all([
    getSession(),
    getTranslations('CustomerLayout'),
    getTranslations('Common'),
  ])

  return (
    <AppBar
      component="header"
      position="static"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 64, gap: 2 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }} color="text.primary">
              {tCommon('brand')}
            </Typography>
          </Link>

          <Box sx={{ flex: 1 }} />

          <Stack direction="row" sx={{ alignItems: 'center' }} spacing={1}>
            {session ? (
              <CustomerUserMenu
                name={session.user.name}
                email={session.user.email}
                image={session.user.image}
              />
            ) : (
              <>
                <Link href="/login" style={{ textDecoration: 'none' }}>
                  <Button color="inherit">{t('login')}</Button>
                </Link>

                <Link href="/signup" style={{ textDecoration: 'none' }}>
                  <Button variant="contained">{t('signup')}</Button>
                </Link>
              </>
            )}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
