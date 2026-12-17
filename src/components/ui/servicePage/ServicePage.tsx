import { Badge, Box, Button, Group, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { IconArrowLeft, IconCheck, IconHeadset } from '@tabler/icons-react'

export type ServiceFaq = {
  question: string
  answer: string
}

type ServicePageProps = {
  title: string
  description: string
  intro: string
  slug?: string
  services: { title: string; description: string }[]
  whyUs: string[]
  areas: string[]
  faqs: ServiceFaq[]
}

export function ServicePage({
  title,
  description,
  intro,
  slug,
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

  const breadcrumbSchema = slug
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: 'https://www.denext.biz.id/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Layanan',
            item: 'https://www.denext.biz.id/services',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: title,
            item: `https://www.denext.biz.id${slug}`,
          },
        ],
      }
    : null

  return (
    <Box maw={1040} mx="auto" py={{ base: 8, sm: 20 }} pb={{ base: 48, sm: 72 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {breadcrumbSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      ) : null}

      <Stack gap={40}>
        {/* Hero Header */}
        <Paper
          radius="xl"
          p={{ base: 'lg', sm: 36 }}
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #f4faf2 100%)',
            border: '1px solid rgba(46, 125, 50, 0.14)',
          }}
        >
          <Stack gap="md">
            <Badge size="md" variant="light" color="green" radius="xl" w="fit-content">
              Layanan DENEXT
            </Badge>
            <Text
              component="h1"
              fw={800}
              lh={1.15}
              c="#111827"
              m={0}
              style={{ fontSize: 'clamp(1.85rem, 4.5vw, 2.75rem)' }}
            >
              {title}
            </Text>
            <Text size="lg" lh={1.75} c="#374151">
              {description}
            </Text>
            <Text lh={1.8} c="#4b5563">
              {intro}
            </Text>
          </Stack>
        </Paper>

        {/* Services List */}
        <Stack gap="md">
          <Title order={2} size="1.65rem" fw={800} c="#1b5e20">
            Layanan Kami
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            {services.map((service) => (
              <Paper
                key={service.title}
                radius="lg"
                p="lg"
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(31, 41, 55, 0.08)',
                }}
              >
                <Text fw={700} c="#111827" mb={6}>
                  {service.title}
                </Text>
                <Text size="sm" c="#4b5563" lh={1.65}>
                  {service.description}
                </Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Stack>

        {/* Why Us */}
        <Stack gap="md">
          <Title order={2} size="1.65rem" fw={800} c="#1b5e20">
            Kenapa Memilih DENEXT
          </Title>
          <Paper
            radius="lg"
            p="lg"
            style={{
              background: '#ffffff',
              border: '1px solid rgba(31, 41, 55, 0.08)',
            }}
          >
            <Stack gap="sm">
              {whyUs.map((item) => (
                <Group key={item} gap="sm" wrap="nowrap" align="flex-start">
                  <Box
                    mt={2}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      background: 'rgba(46, 125, 50, 0.12)',
                      color: '#1b5e20',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <IconCheck size={14} stroke={2.5} />
                  </Box>
                  <Text c="#374151" lh={1.6}>
                    {item}
                  </Text>
                </Group>
              ))}
            </Stack>
          </Paper>
        </Stack>

        {/* Areas */}
        <Stack gap="md">
          <Title order={2} size="1.65rem" fw={800} c="#1b5e20">
            Area Layanan
          </Title>
          <Group gap="xs">
            {areas.map((area) => (
              <Badge key={area} size="lg" variant="light" color="green" radius="xl">
                {area}
              </Badge>
            ))}
          </Group>
          <Text lh={1.8} c="#4b5563">
            Kami melayani {areas.join(', ')} dan sekitarnya, baik onsite maupun
            remote. Untuk kebutuhan di luar area tersebut, silakan konsultasikan
            kebutuhan Anda.
          </Text>
        </Stack>

        {/* CTA */}
        <Paper
          radius="xl"
          p={{ base: 'lg', sm: 32 }}
          style={{
            background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)',
            color: '#ffffff',
          }}
        >
          <Stack gap="md" align="flex-start">
            <Title order={2} size="1.65rem" fw={800} c="#ffffff">
              Konsultasi Gratis
            </Title>
            <Text lh={1.75} c="rgba(255, 255, 255, 0.9)" maw={640}>
              Ceritakan kebutuhan Anda dan tim DENEXT akan membantu menyusun
              solusi yang sesuai dengan skala dan anggaran bisnis.
            </Text>
            <Group gap="md" wrap="wrap">
              <Button
                component="a"
                href="/contact"
                size="md"
                radius="xl"
                color="white"
                variant="white"
                c="#1b5e20"
                leftSection={<IconHeadset size={18} />}
              >
                Konsultasi Gratis
              </Button>
              <Button
                component="a"
                href="/services"
                size="md"
                radius="xl"
                variant="outline"
                color="white"
                leftSection={<IconArrowLeft size={16} />}
              >
                Lihat semua layanan
              </Button>
            </Group>
          </Stack>
        </Paper>

        {/* FAQ */}
        <Stack gap="md">
          <Title order={2} size="1.65rem" fw={800} c="#1b5e20">
            FAQ
          </Title>
          {faqs.map((faq) => (
            <details
              key={faq.question}
              style={{
                background: '#ffffff',
                border: '1px solid rgba(31, 41, 55, 0.1)',
                borderRadius: 14,
                padding: '16px 20px',
              }}
            >
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: '#111827' }}>
                {faq.question}
              </summary>
              <Text c="#4b5563" mt="xs" lh={1.7}>
                {faq.answer}
              </Text>
            </details>
          ))}
        </Stack>
      </Stack>
    </Box>
  )
}
