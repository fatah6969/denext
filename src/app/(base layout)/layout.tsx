'use client'

import { Footer } from '@/components/layouts/footer/footer'
import { Navbar } from '@/components/layouts/navbar/navbar'
import { RightActionRail } from '@/components/layouts/rightRail/RightActionRail'
import { WhatsappFloating } from '@/components/layouts/whatsapp/whatsapp'
import { Box } from '@mantine/core'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Box bg="#ffffff" mih="100vh">
      <Navbar />
      <RightActionRail />
      <Box component="main" className="bcaContainer" pt={{ base: 92, sm: 112 }}>
        {children}
      </Box>
      <Footer />
      <WhatsappFloating />
    </Box>
  )
}
