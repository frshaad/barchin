'use client'

import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TextField, { type TextFieldProps } from '@mui/material/TextField'
import { useState } from 'react'

type AuthPasswordFieldProps = Omit<TextFieldProps, 'type' | 'inputRef' | 'slotProps'> & {
  inputRef?: React.Ref<HTMLInputElement>
  showPasswordLabel: string
  hidePasswordLabel: string
}

export function AuthPasswordField({
  inputRef,
  showPasswordLabel,
  hidePasswordLabel,
  ...textFieldProps
}: AuthPasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <TextField
      {...textFieldProps}
      inputRef={inputRef}
      type={visible ? 'text' : 'password'}
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label={visible ? hidePasswordLabel : showPasswordLabel}
                onClick={() => setVisible((current) => !current)}
                edge="end"
                tabIndex={-1}
              >
                {visible ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  )
}
