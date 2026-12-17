import type { Metadata } from 'next'
import Link from 'next/link'
import { Button, Container, Group, Stack, Text, Title } from '@mantine/core'
import { IconArrowRight, IconCheck } from '@tabler/icons-react'

export const metadata: Metadata = {
  title: 'Tentang Kami - Partner IT UMKM & Perusahaan',
  description:
    'Kenali DENEXT: partner IT support & konsultan teknologi untuk UMKM, startup, dan perusahaan di Jakarta, Bogor, Depok, Tangerang, Bekasi. Solusi teknologi handal, fleksibel, terjangkau.',
  keywords: [
    'tentang denext',
    'perusahaan IT support jakarta',
    'konsultan IT jabodetabek',
    'partner teknologi UMKM',
    'jasa IT support perusahaan',
  ],
  alternates: { canonical: 'https://www.denext.biz.id/about' },
  openGraph: {
    title: 'Tentang DENEXT - Partner IT UMKM & Perusahaan',
    description:
      'DENEXT menghadirkan solusi teknologi handal, fleksibel, terjangkau untuk UMKM, startup, dan perusahaan.',
    url: 'https://www.denext.biz.id/about',
    images: ['/og-banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tentang DENEXT - Partner IT UMKM & Perusahaan',
    description:
      'DENEXT menghadirkan solusi teknologi handal, fleksibel, terjangkau untuk UMKM, startup, dan perusahaan.',
    images: ['/og-banner.png'],
  },
}

const services = [
  'Service komputer & laptop',
  'IT support onsite & remote',
  'Maintenance komputer kantor',
  'Setup Linux server & virtualisasi',
  'Konfigurasi jaringan & Mikrotik',
  'Instalasi CCTV & keamanan digital',
  'Email server Zimbra & cloud hosting',
  'Backup & disaster recovery',
]

const approach = [
  'Solusi disesuaikan dengan kebutuhan dan skala bisnis',
  'Pelayanan cepat, profesional, dan transparan',
  'Dukungan onsite maupun remote',
  'Fokus pada efisiensi dan keberlanjutan',
]

export default function AboutPage() {
  return (
    <Container size="lg" py={{ base: 8, sm: 16 }} pb={{ base: 48, sm: 64 }}>
      <Stack gap={32}>
        <Stack gap={16}>
          <Title order={1} style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)' }} fw={800} lh={1.15}>
            Tentang Kami
          </Title>
          <Text size="lg" lh={1.8} c="dimmed">
            DENEXT adalah perusahaan IT Support & Konsultan Teknologi modern
            yang berkomitmen menghadirkan solusi teknologi yang handal,
            fleksibel, dan terjangkau bagi UMKM, startup, hingga perusahaan
            berskala besar.
          </Text>
          <Text lh={1.9}>
            Kami memandang teknologi bukan sekadar alat bantu, melainkan sebagai
            strategi utama dalam mendorong pertumbuhan dan efisiensi bisnis.
            Dengan pendekatan yang berpusat pada manusia dan berorientasi pada
            hasil, kami hadir sebagai mitra terpercaya dalam mendampingi
            transformasi digital bisnis Anda.
          </Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Siapa Kami
          </Title>
          <Text lh={1.9}>
            Tim profesional di bidang IT yang berpengalaman menangani berbagai
            kebutuhan teknologi, mulai dari perbaikan komputer, jaringan kantor,
            server, email, hingga CCTV. Kami bekerja sama dengan UMKM, startup,
            dan perusahaan untuk menyediakan solusi yang praktis dan sesuai
            anggaran.
          </Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Layanan IT Kami
          </Title>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {services.map((service) => (
              <li key={service} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <IconCheck size={16} color="#166534" style={{ marginTop: 4 }} />
                <span>
                  <Link href="/services" style={{ color: 'inherit' }}>
                    {service}
                  </Link>
                </span>
              </li>
            ))}
          </ul>
          <Button
            component="a"
            href="/services"
            variant="light"
            color="green.8"
            radius="xl"
            rightSection={<IconArrowRight size={16} />}
          >
            Lihat semua layanan
          </Button>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Visi & Misi
          </Title>
          <Stack gap={12}>
            <Text fw={700}>Visi</Text>
            <Text c="dimmed" lh={1.8}>
              Menjadi partner teknologi terpercaya yang membantu bisnis berkembang
              melalui solusi IT yang efisien, aman, dan berkelanjutan.
            </Text>
            <Text fw={700} mt="sm">
              Misi
            </Text>
            <Text c="dimmed" lh={1.8}>
              Memberikan solusi IT yang inovatif, terpercaya, dan efisien biaya,
              serta mendukung klien berkembang lebih cepat dan berkelanjutan.
            </Text>
          </Stack>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Pendekatan Kami
          </Title>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {approach.map((item) => (
              <li key={item} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <IconCheck size={16} color="#166534" style={{ marginTop: 4 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Area Layanan
          </Title>
          <Text lh={1.9}>
            Kami melayani Jakarta, Bogor, Depok, Tangerang, dan Bekasi, serta
            sekitarnya. Untuk konsultasi, kunjungi halaman kontak atau hubungi
            tim kami via WhatsApp.
          </Text>
          <Group>
            <Button
              component="a"
              href="/contact"
              size="lg"
              radius="xl"
              color="green.8"
            >
              Konsultasi Gratis
            </Button>
            <Button
              component="a"
              href="/services"
              variant="outline"
              size="lg"
              radius="xl"
            >
              Lihat Layanan
            </Button>
          </Group>
        </Stack>
      </Stack>
    </Container>
  )
}