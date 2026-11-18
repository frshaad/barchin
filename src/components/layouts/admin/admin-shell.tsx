'use client'

import AdminPanelSettingsOutlined from '@mui/icons-material/AdminPanelSettingsOutlined'
import AssignmentOutlined from '@mui/icons-material/AssignmentOutlined'
import BusinessOutlined from '@mui/icons-material/BusinessOutlined'
import CategoryOutlined from '@mui/icons-material/CategoryOutlined'
import DashboardOutlined from '@mui/icons-material/DashboardOutlined'
import Inventory2Outlined from '@mui/icons-material/Inventory2Outlined'
import MenuIcon from '@mui/icons-material/Menu'
import PeopleAltOutlined from '@mui/icons-material/PeopleAltOutlined'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined'
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { useTranslations } from 'next-intl'
import { useState, type PropsWithChildren, type ReactNode } from 'react'

import { Link, usePathname } from '@/i18n/navigation'

type AdminNavigationProps = {
  onNavigate?: () => void
}

type NavigationGroupKey = 'overview' | 'businesses' | 'catalog' | 'commerce' | 'users' | 'system'

type NavigationItemKey =
  | 'dashboard'
  | 'businessRequests'
  | 'allBusinesses'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'adminUsers'
  | 'settings'

type NavigationItem = {
  key: NavigationItemKey
  icon: ReactNode
  href?: string
}

type NavigationGroup = {
  key: NavigationGroupKey
  items: NavigationItem[]
}

function AdminNavigation({ onNavigate }: AdminNavigationProps) {
  const t = useTranslations('AdminLayout')
  const pathname = usePathname()

  const groups: NavigationGroup[] = [
    {
      key: 'overview',
      items: [
        {
          key: 'dashboard',
          icon: <DashboardOutlined fontSize="small" />,
        },
      ],
    },
    {
      key: 'businesses',
      items: [
        {
          key: 'businessRequests',
          href: '/admin/business-requests',
          icon: <AssignmentOutlined fontSize="small" />,
        },
        {
          key: 'allBusinesses',
          icon: <BusinessOutlined fontSize="small" />,
        },
      ],
    },
    {
      key: 'catalog',
      items: [
        {
          key: 'products',
          icon: <Inventory2Outlined fontSize="small" />,
        },
        {
          key: 'categories',
          icon: <CategoryOutlined fontSize="small" />,
        },
      ],
    },
    {
      key: 'commerce',
      items: [
        {
          key: 'orders',
          icon: <ShoppingBagOutlined fontSize="small" />,
        },
      ],
    },
    {
      key: 'users',
      items: [
        {
          key: 'customers',
          icon: <PeopleAltOutlined fontSize="small" />,
        },
        {
          key: 'adminUsers',
          icon: <AdminPanelSettingsOutlined fontSize="small" />,
        },
      ],
    },
    {
      key: 'system',
      items: [
        {
          key: 'settings',
          icon: <SettingsOutlined fontSize="small" />,
        },
      ],
    },
  ]

  function isActive(href?: string) {
    if (!href) return false

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <Box component="nav" aria-label={t('navigation.label')}>
      {groups.map((group, index) => (
        <Box key={group.key}>
          {index > 0 && <Divider />}

          <Typography
            component="h2"
            variant="overline"
            color="text.secondary"
            sx={{ display: 'block', px: 2.5, pt: 1.5, pb: 0.25 }}
          >
            {t(`navigation.groups.${group.key}`)}
          </Typography>

          <List sx={{ px: 1.25, py: 0.25 }}>
            {group.items.map((item) => {
              const selected = isActive(item.href)

              const content = (
                <>
                  <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={t(`navigation.items.${item.key}`)} />
                </>
              )

              return item.href ? (
                <ListItemButton
                  key={item.key}
                  component={Link}
                  href={item.href}
                  selected={selected}
                  onClick={onNavigate}
                  sx={{
                    borderRadius: 1.5,
                    px: 1.25,
                    py: 0.625,
                    minHeight: 40,
                    '&.Mui-selected': {
                      bgcolor: 'action.selected',
                    },
                  }}
                >
                  {content}
                </ListItemButton>
              ) : (
                <ListItemButton
                  key={item.key}
                  disabled
                  sx={{
                    borderRadius: 1.5,
                    px: 1.25,
                    py: 0.625,
                    minHeight: 40,
                    '&.Mui-selected': {
                      bgcolor: 'action.selected',
                    },
                  }}
                >
                  {content}
                </ListItemButton>
              )
            })}
          </List>
        </Box>
      ))}
    </Box>
  )
}

export function AdminShell({ children }: PropsWithChildren) {
  const t = useTranslations('AdminLayout')
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleOpenNavigation() {
    setMobileOpen(true)
  }

  function handleCloseNavigation() {
    setMobileOpen(false)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <AppBar
        component="header"
        position="static"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: 'divider' }}
      >
        <Toolbar sx={{ minHeight: 64, gap: 1.5 }}>
          <IconButton
            onClick={handleOpenNavigation}
            aria-label={t('openNavigation')}
            aria-expanded={mobileOpen}
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="subtitle1" sx={{ fontWeight: 700, flex: 1 }}>
            {t('brand')}
          </Typography>

          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <StorefrontOutlined fontSize="small" />
            <Typography variant="body2">{t('storefront')}</Typography>
          </Link>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            width: 264,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              position: 'relative',
              width: 264,
              boxSizing: 'border-box',
              height: '100%',
              border: 0,
              borderInlineEnd: '1px solid',
              borderColor: 'divider',
            },
          }}
        >
          <AdminNavigation />
        </Drawer>

        <Drawer
          variant="temporary"
          anchor="left"
          open={mobileOpen}
          onClose={handleCloseNavigation}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              width: 280,
              boxSizing: 'border-box',
            },
          }}
        >
          <AdminNavigation onNavigate={handleCloseNavigation} />
        </Drawer>

        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            width: '100%',
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: 1120,
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              py: { xs: 3, sm: 5 },
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
