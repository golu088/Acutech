'use client'

import * as React from 'react'
import { Card, Typography, Stack, CircularProgress, Box } from '@mui/joy'
import Sym_abdm_data_transfer_countup from './Sym_abdm_data_transfer_countup'

interface StatusCountCardProps {
  title: string
  count: number
  color?: 'primary' | 'success' | 'danger' | 'neutral' | 'warning';
  isLoading: boolean,
  onClick?: () => void;
  bgcolor?: string;
}

const Sym_abdm_data_transfer_card = ({
  title,
  count,
  color = 'primary',
  isLoading,
  onClick,
  bgcolor
}: StatusCountCardProps) => {
  //const isLoading = true;
  return (
    <Card
      variant="soft"
      color={color}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'lg',
        padding: 0.3,
        bgcolor: bgcolor,
      }}
    >

      <Box
        onClick={onClick}
        sx={{
          display: 'inline-block',
          cursor: onClick ? 'pointer' : 'default',
          '&:hover': onClick
            ? {
              opacity: 0.85,
              transform: 'scale(1.02)'
            }
            : {}
        }}
      >
        <Stack alignItems="center" spacing={0.5} pb={'4px'}>
          <Typography level="body-sm" sx={{ color: 'black' }}>
            {title}
          </Typography>

          {isLoading ? (
            <CircularProgress
              size="sm"

              thickness={2}
              color={color}
              sx={{
                '--CircularProgress-size': '16px',
                lineHeight: 0.6
              }}
            />
          ) : (
            <Typography level="body-md" fontWeight="lg" lineHeight={0.6}>
              <Sym_abdm_data_transfer_countup value={count} />
            </Typography>
          )}
        </Stack>
      </Box>


    </Card>
  )
}

export default React.memo(Sym_abdm_data_transfer_card)
