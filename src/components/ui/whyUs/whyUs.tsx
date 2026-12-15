'use client'

import { Badge, Box, Grid, Stack, Text } from '@mantine/core'
import Image, { StaticImageData } from 'next/image'
import cross from '../../../assets/Cross_Platform.png'
import expert from '../../../assets/Expert_Team.png'
import fast from '../../../assets/Fast,_Efficient.png'
import flexible from '../../../assets/Flexible_Support.png'
import transparent from '../../../assets/Transparent_Flexible.png'
import styles from './whyUs.module.css'

type WhyUsItem = {
  title: string
  desc: string
  img: StaticImageData
  span: { base: number; sm: number; md: number }
}

const ITEMS: WhyUsItem[] = [
  {
    title: 'Tim Profesional & Berpengalaman',
    desc: 'Didukung oleh tim IT berpengalaman yang siap menangani berbagai kebutuhan teknologi bisnis Anda.',
    img: expert,
    span: { base: 24, sm: 12, md: 12 },
  },
  {
    title: 'Dukungan Multi Platform',
    desc: 'Mendukung berbagai sistem seperti Windows, Linux, dan macOS untuk fleksibilitas maksimal.',
    img: cross,
    span: { base: 24, sm: 12, md: 12 },
  },
  {
    title: 'Solusi Cepat & Efisien',
    desc: 'Kami menghadirkan solusi IT yang cepat, tepat, dan disesuaikan dengan kebutuhan bisnis Anda.',
    img: fast,
    span: { base: 24, sm: 12, md: 8 },
  },
  {
    title: 'Support Fleksibel',
    desc: 'Layanan support tersedia secara remote maupun onsite sesuai kebutuhan Anda.',
    img: flexible,
    span: { base: 24, sm: 12, md: 8 },
  },
  {
    title: 'Harga Transparan & Fleksibel',
    desc: 'Skema harga yang jelas dan fleksibel, disesuaikan dengan kebutuhan dan skala bisnis Anda.',
    img: transparent,
    span: { base: 24, sm: 24, md: 8 },
  },
]

export function WhyUs() {
  return (
    <Box component="section" className={styles.section}>
      <Stack align="center" gap="xs" mb={36}>
        <Badge size="md" variant="light" color="green" radius="xl">
          Keunggulan Kami
        </Badge>
        <Text component="h2" className={styles.sectionTitle} ta="center">
          Mengapa DENEXT?
        </Text>
        <Text size="md" c="#4b5563" maw={640} ta="center" lh={1.7}>
          Lebih dari sekadar penyedia layanan IT, DENEXT hadir sebagai partner strategis
          yang mendukung pertumbuhan bisnis Anda melalui solusi teknologi yang cerdas,
          scalable, dan berkelanjutan.
        </Text>
      </Stack>

      <Grid columns={24} gutter="lg" align="stretch">
        {ITEMS.map((item) => (
          <Grid.Col key={item.title} span={item.span}>
            <CardItem title={item.title} desc={item.desc} img={item.img} />
          </Grid.Col>
        ))}
      </Grid>
    </Box>
  )
}

function CardItem({
  title,
  desc,
  img,
}: {
  title: string
  desc: string
  img: StaticImageData
}) {
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <Text component="h3" className={styles.cardTitle}>
          {title}
        </Text>
        <Text size="sm" c="#4b5563" lh={1.65} className={styles.cardDesc}>
          {desc}
        </Text>
      </div>

      <div className={styles.cardMedia}>
        <Image
          src={img}
          alt={title}
          width={96}
          height={96}
          className={styles.cardImage}
        />
      </div>
    </div>
  )
}
