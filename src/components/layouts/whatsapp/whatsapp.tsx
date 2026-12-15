'use client'

import { ActionIcon, Box, Tooltip } from '@mantine/core'
import { IconBrandWhatsapp } from '@tabler/icons-react'

export function WhatsappFloating() {
  return (
    <Box hiddenFrom="md">
      <Tooltip label="Chat WhatsApp DENEXT" position="left" withArrow>
        <ActionIcon
          component="a"
          href="https://wa.me/6285117477481?text=Halo%2C%20saya%20tertarik%20untuk%20mengetahui%20lebih%20lanjut%20tentang%20layanan%20Denext.%20Mohon%20informasinya%20ya."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp DENEXT"
          variant="filled"
          color="green.8"
          radius="100%"
          size={50}
          style={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 999,
            boxShadow: '0 10px 26px rgba(20, 77, 37, 0.35)',
          }}
        >
          <IconBrandWhatsapp size={26} stroke={1.8} />
        </ActionIcon>
      </Tooltip>
    </Box>
  )
}
