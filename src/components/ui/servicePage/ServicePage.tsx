import Link from 'next/link'
import { Button, Container, Stack, Text, Title } from '@mantine/core'
import { IconArrowLeft, IconHeadset } from '@tabler/icons-react'

export type ServiceFaq = {
  question: string
  answer: string
}

type ServicePageProps = {
  title: string
  description: string
  intro: string
  services: { title: string; description: string }[]
  whyUs: string[]
  areas: string[]
  faqs: ServiceFaq[]
}

export function ServicePage({
  title,
  description,
  intro,
  services,
  whyUs,
  areas,
  faqs,
}: ServicePageProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <Container size="lg" py={{ base: 8, sm: 16 }} pb={{ base: 48, sm: 64 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Stack gap={40}>
        <Stack gap={16}>
          <Text
            component="h1"
            fw={800}
            lh={1.15}
            style={{ fontSize: 'clamp(2rem, 5vw, 2.75rem)' }}
          >
            {title}
          </Text>
          <Text size="lg" lh={1.8} c="dimmed">
            {description}
          </Text>
          <Text lh={1.9}>{intro}</Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Layanan Kami
          </Title>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
            {services.map((service) => (
              <li key={service.title}>
                <Text fw={700}>{service.title}</Text>
                <Text c="dimmed">{service.description}</Text>
              </li>
            ))}
          </ul>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Kenapa Memilih DENEXT
          </Title>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
            {whyUs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Area Layanan
          </Title>
          <Text lh={1.9}>
            Kami melayani {areas.join(', ')} dan sekitarnya, baik onsite maupun
            remote. Untuk kebutuhan di luar area tersebut, silakan konsultasikan
            kebutuhan Anda.
          </Text>
        </Stack>

        <Stack gap={16}>
          <Title order={2} size="1.75rem" fw={800} c="#166534">
            Konsultasi Gratis
          </Title>
          <Text lh={1.9}>
            Ceritakan kebutuhan Anda dan tim DENEXT akan membantu menyusun
            solusi yang sesuai dengan skala dan anggaran bisnis.
          </Text>
          <Button
            component="a"
            href="/contact"
            size="lg"
            radius="xl"
            color="green.8"
            leftSection={<IconHeadset size={20} />}
          >
            Konsultasi Gratis
          </Button>
          <Link
            href="/services"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <IconArrowLeft size={16} />
            Lihat semua layanan
          </Link>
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
      </Stack>
    </Container>
  )
}