'use client'

import { Footer } from '@/components/layouts/footer/footer'
import { Navbar } from '@/components/layouts/navbar/navbar'
import { RightActionRail } from '@/components/layouts/rightRail/RightActionRail'
import { WhatsappFloating } from '@/components/layouts/whatsapp/whatsapp'
import { AboutUs } from '@/components/ui/aboutUs/aboutUs'
import { Clients } from '@/components/ui/clients/clients'
import { GetInTouch } from '@/components/ui/contactUs/ContactUs'
import { Home } from '@/components/ui/home/home'
import { OurService } from '@/components/ui/ourServices/ourService'
import { Box } from '@mantine/core'

const Page = () => {
  return (
    <Box>
      <Navbar />
      <RightActionRail />
      <main>
        <Home />
        <OurService />
        <AboutUs />
        <Clients />
        <GetInTouch />
      </main>
      <Footer />
      <WhatsappFloating />
    </Box>
  )
}

export default Page
