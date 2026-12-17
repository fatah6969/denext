import Link from 'next/link'
import Image, { StaticImageData } from 'next/image'
import { IconBulb, IconChevronRight } from '@tabler/icons-react'
import aboutus from '../../../assets/aboutus.png'
import cross from '../../../assets/Cross_Platform.png'
import expert from '../../../assets/Expert_Team.png'
import fast from '../../../assets/Fast,_Efficient.png'
import flexible from '../../../assets/Flexible_Support.png'
import transparent from '../../../assets/Transparent_Flexible.png'
import styles from './aboutUs.module.css'

type EditorialItem = {
  meta: string
  title: string
  desc: string
  img?: StaticImageData
  icon?: React.ElementType
}

const HIGHLIGHTS: EditorialItem[] = [
  {
    meta: 'Keunggulan · 01',
    title: 'Tim Profesional & Berpengalaman',
    desc: 'Didukung tim IT berpengalaman untuk kebutuhan operasional UMKM hingga perusahaan.',
    img: expert,
  },
  {
    meta: 'Keunggulan · 02',
    title: 'Solusi Cepat & Efisien',
    desc: 'Penanganan cepat, tepat sasaran, dan disesuaikan dengan kebutuhan bisnis Anda.',
    img: fast,
  },
  {
    meta: 'Keunggulan · 03',
    title: 'Support Fleksibel',
    desc: 'Layanan dukungan teknis tersedia secara remote maupun on-site di area Jabodetabek.',
    img: flexible,
  },
  {
    meta: 'Keunggulan · 04',
    title: 'Harga Transparan & Fleksibel',
    desc: 'Skema biaya jelas dan dapat disesuaikan dengan skala serta anggaran perusahaan.',
    img: transparent,
  },
  {
    meta: 'Keunggulan · 05',
    title: 'Dukungan Multi Platform',
    desc: 'Mendukung ekosistem Windows, Linux, dan macOS untuk fleksibilitas operasional.',
    img: cross,
  },
  {
    meta: 'Misi Kami · DENEXT',
    title: 'Inovatif, Terpercaya & Berkelanjutan',
    desc: 'Teknologi sebagai strategi meningkatkan efisiensi dan mempersiapkan masa depan bisnis.',
    icon: IconBulb,
  },
]

export function AboutUs() {
  return (
    <section id="about-us" className={styles.section}>
      <div className="bcaContainer">
        {/* BCA "News & Features" Style Header */}
        <div className={styles.headerRow}>
          <div className={styles.headingGroup}>
            <h2 className={styles.sectionTitle}>Tentang &amp; Keunggulan DENEXT</h2>
          </div>

          <Link href="/about" className={styles.viewAllLink}>
            <span>Profil lengkap DENEXT</span>
            <IconChevronRight size={16} />
          </Link>
        </div>

        {/* Asymmetric 1fr : 2fr Editorial Bento Grid (exact BCA News & Features structure) */}
        <div className={styles.bentoGrid}>
          {/* Left Tall Featured Card */}
          <article className={styles.featuredCard}>
            <div className={styles.featuredMedia}>
              <Image
                src={aboutus}
                alt="Tim DENEXT IT Support dan Service Komputer"
                fill
                sizes="(max-width: 992px) 100vw, 420px"
                className={styles.featuredImg}
              />
            </div>
            <div className={styles.featuredBody}>
              <span className={styles.meta}>Profil Perusahaan · Jabodetabek</span>
              <h3 className={styles.featuredTitle}>
                Partner Teknologi yang Membantu Pertumbuhan Bisnis Anda
              </h3>
              <p className={styles.featuredText}>
                Di DENEXT, kami bukan sekadar penyedia layanan IT — kami menghadirkan
                solusi cerdas, handal, dan efisien biaya untuk mendukung UMKM hingga
                perusahaan berkembang lebih cepat dan berkelanjutan.
              </p>
            </div>
          </article>

          {/* Right 2x3 Compact Horizontal Split Cards */}
          <div className={styles.rightGrid}>
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className={styles.splitCard}>
                  <div className={styles.splitThumb}>
                    {item.img ? (
                      <Image
                        src={item.img}
                        alt={item.title}
                        width={92}
                        height={92}
                        className={styles.splitImg}
                      />
                    ) : Icon ? (
                      <div className={styles.splitIconBadge} aria-hidden="true">
                        <Icon size={40} stroke={1.6} />
                      </div>
                    ) : null}
                  </div>
                  <div className={styles.splitBody}>
                    <span className={styles.meta}>{item.meta}</span>
                    <h3 className={styles.splitTitle}>{item.title}</h3>
                    <p className={styles.splitDesc}>{item.desc}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
