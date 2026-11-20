'use client'

import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import Logout from '@mui/icons-material/Logout'
import Storefront from '@mui/icons-material/Storefront'
import Alert from '@mui/material/Alert'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { useId, useState, type MouseEvent } from 'react'

import type { User } from '@/lib/auth/server'

import { Link } from '@/i18n/navigation'
import { useRouter } from '@/i18n/navigation'
import { authClient } from '@/lib/auth/client'

function stringToColor(value: string) {
  let hash = 0

  for (const char of value) {
    hash = char.charCodeAt(0) + ((hash << 5) - hash)
  }

  let color = '#'

  for (let i = 0; i < 3; i++) {
    const component = (hash >> (i * 8)) & 0xff
    color += `00${component.toString(16)}`.slice(-2)
  }

  return color
}

function stringAvatar(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => Array.from(part)[0]?.toLocaleUpperCase())
    .join('')

  return {
    sx: {
      bgcolor: stringToColor(name || 'User'),
    },
    children: initials || '?',
  }
}

type CustomerUserMenuProps = Pick<User, 'name' | 'email' | 'image'>

export function CustomerUserMenu({ email, name, image }: CustomerUserMenuProps) {
  const t = useTranslations('CustomerLayout.userMenu')
  const router = useRouter()

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState(false)

  const id = useId()
  const buttonId = `${id}-button`
  const menuId = `${id}-menu`

  const open = Boolean(anchorEl)
  const avatarProps = stringAvatar(name)

  function handleOpen(event: MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget)
  }

  function handleClose() {
    setAnchorEl(null)
  }

  function handleNavigate() {
    handleClose()
    router.push('/account/businesses')
  }

  async function handleSignOut() {
    if (isSigningOut) return

    await authClient.signOut({
      fetchOptions: {
        onRequest() {
          setSignOutError(false)
          setIsSigningOut(true)
        },
        onError() {
          setSignOutError(true)
        },
        onSuccess() {
          setAnchorEl(null)
          router.replace('/')
        },
        onResponse() {
          setIsSigningOut(false)
        },
      },
    })
  }

  return (
    <>
      <Tooltip title={t('openMenu', { name })}>
        <IconButton
          id={buttonId}
          onClick={handleOpen}
          size="medium"
          aria-label={t('openMenu', { name })}
          aria-controls={open ? menuId : undefined}
          aria-haspopup="true"
          aria-expanded={open}
        >
          <Avatar
            src={image ?? undefined}
            alt=""
            {...avatarProps}
            sx={{ width: 34, height: 34, ...avatarProps.sx }}
          />
        </IconButton>
      </Tooltip>

      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        aria-labelledby={buttonId}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          list: {
            'aria-labelledby': buttonId,
            sx: { py: 0.5 },
          },
          paper: {
            sx: {
              minWidth: 240,
              mt: 1,
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Avatar
              src={image ?? undefined}
              alt=""
              {...avatarProps}
              sx={{ width: 40, height: 40, ...avatarProps.sx }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" noWrap>
                {name}
              </Typography>
              <Typography variant="body2" color="text.secondary" noWrap>
                {email}
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        <MenuItem component={Link} href="/account/settings/profile" onClick={handleClose}>
          <ListItemIcon>
            <AccountCircleOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('profile')}</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleNavigate} divider>
          <ListItemIcon>
            <Storefront fontSize="small" />
          </ListItemIcon>
          {t('businesses')}
        </MenuItem>

        <MenuItem onClick={() => void handleSignOut()} disabled={isSigningOut}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          {isSigningOut ? t('signingOut') : t('signOut')}
        </MenuItem>
      </Menu>

      <Snackbar
        open={signOutError}
        autoHideDuration={5000}
        onClose={() => setSignOutError(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" variant="filled" onClose={() => setSignOutError(false)}>
          {t('signOutError')}
        </Alert>
      </Snackbar>
    </>
  )
}
