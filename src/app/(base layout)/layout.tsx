'use client'

import { Footer } from '@/components/layouts/footer/footer'
import { Navbar } from '@/components/layouts/navbar/navbar'
import { Box, Container, Stack } from '@mantine/core'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Container fluid px="md">
      <Stack>
        <Navbar />
        <Box pt={{ base: 96, sm: 112 }}>{children}</Box>
      </Stack>
      <Footer />
    </Container>
  )
}
