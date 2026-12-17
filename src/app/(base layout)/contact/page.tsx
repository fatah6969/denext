import type { Metadata } from 'next'
import { Button, Container, Group, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { IconBrandWhatsapp, IconMail, IconMapPin, IconWorld } from '@tabler/icons-react'

export const metadata: Metadata = {
  title: 'Kontak - Hubungi Tim IT DENEXT',
  description:
    'Hubungi DENEXT untuk konsultasi gratis seputar service komputer, IT support, jaringan, server, dan CCTV di Jakarta, Bogor, Depok, Tangerang, Bekasi. Via WA, email, atau form.',
  keywords: [
    'kontak denext',
    'hubungi IT support jakarta',
    'konsultasi IT gratis',
    'service komputer bogor',
    'WA IT support jakarta',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/contact' },
  openGraph: {
    title: 'Kontak DENEXT - Konsultasi IT Gratis',
    description:
      'Hubungi tim DENEXT via WhatsApp, email, atau form untuk konsultasi kebutuhan IT bisnis Anda.',
    url: 'https://www.denext.biz.id/contact',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kontak DENEXT - Konsultasi IT Gratis',
    description:
      'Hubungi tim DENEXT via WhatsApp, email, atau form untuk konsultasi kebutuhan IT bisnis Anda.',
    images: ['/og-banner.png'],
  },
}

const channels = [
  {
    icon: IconBrandWhatsapp,
    title: 'WhatsApp',
    value: '+62 851-1747-7481',
    href: 'https://wa.me/6285117477481',
  },
  {
    icon: IconMail,
    title: 'Email',
    value: 'info@denext.biz.id',
    href: 'mailto:info@denext.biz.id',
  },
  {
    icon: IconMapPin,
    title: 'Lokasi',
    value: 'Bogor, Jawa Barat',
    href: 'https://www.google.com/maps/search/?api=1&query=Bogor%2C+Jawa+Barat',
  },
  {
    icon: IconWorld,
    title: 'Website',
    value: 'www.denext.biz.id',
    href: 'https://www.denext.biz.id',
  },
]

const faqs = [
  {
    question: 'Apakah konsultasi benar-benar gratis?',
    answer:
      'Ya, konsultasi awal mengenai kebutuhan dan estimasi biaya dilakukan tanpa biaya.',
  },
  {
    question: 'Berapa lama merespons permintaan?',
    answer:
      'Tim kami akan menindaklanjuti pesan melalui WhatsApp atau email secepatnya. Untuk kecepatan terbaik, hubungi via WhatsApp.',
  },
  {
    question: 'Apakah bisa layanan di luar Jabodetabek?',
    answer:
      'Tergantung kebutuhan dan jangkauan lapangan. Silakan konsultasikan agar dapat dikonfirmasi.',
  },
]

export default function ContactPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <Container size="lg" py={{ base: 8, sm: 16 }} pb={{ base: 48, sm: 64 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Stack gap={32}>
        <Stack gap={16}>
          <Title order={1} style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)' }} fw={800} lh={1.15}>
            Kontak Kami
          </Title>
          <Text size="lg" lh={1.8} c="dimmed">
            Hubungi tim DENEXT untuk konsultasi gratis seputar service komputer,
            IT support, jaringan, server, dan CCTV di Jabodetabek.
          </Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Hubungi Kami
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
            {channels.map((channel) => (
              <Paper
                key={channel.title}
                withBorder
                radius="lg"
                p="xl"
                bg="white"
                component="a"
                href={channel.href}
                target={channel.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{ display: 'block' }}
              >
                <Stack gap={8}>
                  <channel.icon size={26} color="#166534" stroke={1.5} />
                  <Text fw={700}>{channel.title}</Text>
                  <Text c="dimmed">{channel.value}</Text>
                </Stack>
              </Paper>
            ))}
          </SimpleGrid>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Konsultasi IT Gratis
          </Title>
          <Text lh={1.9}>
            Ceritakan kebutuhan Anda — service komputer, jaringan kantor, setup
            server, atau CCTV. Tim DENEXT siap membantu area Jabodetabek.
          </Text>
          <Group>
            <Button
              component="a"
              href="https://wa.me/6285117477481"
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              radius="xl"
              color="green.8"
              leftSection={<IconBrandWhatsapp size={20} />}
            >
              Chat WhatsApp
            </Button>
            <Button
              component="a"
              href="mailto:info@denext.biz.id"
              size="lg"
              radius="xl"
              variant="outline"
              leftSection={<IconMail size={20} />}
            >
              Kirim Email
            </Button>
          </Group>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Area Layanan
          </Title>
          <Text lh={1.9}>
            Kami melayani Jakarta, Bogor, Depok, Tangerang, dan Bekasi, serta
            sekitarnya. Untuk kebutuhan di luar area tersebut, silakan
            konsultasikan terlebih dahulu.
          </Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            FAQ
          </Title>
          {faqs.map((faq) => (
            <details
              key={faq.question}
              style={{
                border: '1px solid #e5e7eb',
                borderRadius: 12,
                padding: '16px 20px',
              }}
            >
              <summary style={{ cursor: 'pointer', fontWeight: 700 }}>
                {faq.question}
              </summary>
              <Text c="dimmed" mt="xs">
                {faq.answer}
              </Text>
            </details>
          ))}
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Lihat Layanan Kami
          </Title>
          <Text lh={1.9}>
            Ingin tahu solusi mana yang sesuai? Lihat daftar layanan atau langsung
            konsultasikan kebutuhan Anda.
          </Text>
          <Button
            component="a"
            href="/services"
            size="lg"
            radius="xl"
            variant="light"
            color="green.8"
          >
            Lihat Semua Layanan
          </Button>
        </Stack>
      </Stack>
    </Container>
  )
}