import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

type InfoFieldProps = {
  label: string
  dir?: 'ltr' | 'rtl'
} & React.PropsWithChildren

export function InfoField({ label, children, dir }: InfoFieldProps) {
  return (
    <Stack
      spacing={0.5}
      sx={{
        flex: 1,
        minWidth: { xs: '100%', sm: 200 },
      }}
    >
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>

      <Stack sx={{ typography: 'body2' }} dir={dir}>
        {children}
      </Stack>
    </Stack>
  )
}
