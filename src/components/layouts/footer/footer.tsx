"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Flex, Text } from "@mantine/core";
import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import iconLogo from "../../../../public/favicon.png";

export function Footer() {
  return (
    <Box
      component="footer"
      bg="#051629"
      c="#ffffff"
      pt={48}
      pb={36}
    >
      <div className="bcaContainer">
        {/* Top White Logo Mark (BCA corporate footer style) */}
        <Flex align="center" gap={12} mb={32}>
          <Box
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 4,
            }}
          >
            <Image src={iconLogo} alt="Logo DENEXT" width={36} height={36} />
          </Box>
          <Box>
            <Text fw={800} size="1.45rem" c="#ffffff" lh={1.05} style={{ letterSpacing: "0.04em" }}>
              DENEXT
            </Text>
            <Text size="10px" c="rgba(255, 255, 255, 0.7)">
              Delivering The Next Innovation
            </Text>
          </Box>
        </Flex>

        {/* 3-Column Horizontal Info Row (BCA Layout) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "36px",
          }}
        >
          {/* Column 1: Kantor & Area */}
          <div>
            <Text size="xs" fw={600} c="rgba(255,255,255,0.65)" mb={10} tt="uppercase" style={{ letterSpacing: "0.06em" }}>
              Kantor &amp; Area Layanan
            </Text>
            <Text size="sm" c="#ffffff" lh={1.7} maw={240} mb={12}>
              Bogor, Jawa Barat, Indonesia. Melayani on-site &amp; remote untuk Jakarta, Bogor, Depok, Tangerang, dan Bekasi.
            </Text>
            <Link
              href="/service-komputer-jakarta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#86efac",
                fontSize: "0.875rem",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              <IconMapPin size={15} />
              <span>Area Layanan Jabodetabek</span>
            </Link>
          </div>

          {/* Column 2: Hubungi Kami */}
          <div>
            <Text size="xs" fw={600} c="rgba(255,255,255,0.65)" mb={10} tt="uppercase" style={{ letterSpacing: "0.06em" }}>
              Hubungi Kami
            </Text>
            <Flex direction="column" gap={10}>
              <a
                href="tel:+6285117477481"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#ffffff",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                }}
              >
                <IconPhone size={16} color="#86efac" />
                <span>+62 851 1747 7481</span>
              </a>
              <a
                href="mailto:info@denext.biz.id"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#ffffff",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                }}
              >
                <IconMail size={16} color="#86efac" />
                <span>info@denext.biz.id</span>
              </a>
              <a
                href="https://wa.me/6285117477481"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#ffffff",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                }}
              >
                <IconBrandWhatsapp size={16} color="#86efac" />
                <span>WhatsApp Support DENEXT</span>
              </a>
            </Flex>
          </div>

          {/* Column 3: Layanan & Media Sosial */}
          <div>
            <Text size="xs" fw={600} c="rgba(255,255,255,0.65)" mb={10} tt="uppercase" style={{ letterSpacing: "0.06em" }}>
              Layanan &amp; Media Sosial
            </Text>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "10px 18px",
                marginBottom: 14,
              }}
            >
              <Link href="/service-komputer-jakarta" style={{ color: "#ffffff", textDecoration: "none", fontSize: "0.85rem" }}>
                Service Komputer
              </Link>
              <Link href="/it-support-jakarta" style={{ color: "#ffffff", textDecoration: "none", fontSize: "0.85rem" }}>
                IT Support Kantor
              </Link>
              <Link href="/virtualisasi-server" style={{ color: "#ffffff", textDecoration: "none", fontSize: "0.85rem" }}>
                Server &amp; Linux
              </Link>
              <Link href="/jasa-instalasi-cctv-jakarta" style={{ color: "#ffffff", textDecoration: "none", fontSize: "0.85rem" }}>
                Instalasi CCTV
              </Link>
            </div>
            <a
              href="https://www.instagram.com/denext.id"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "#86efac",
                fontSize: "0.85rem",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              <IconBrandInstagram size={15} />
              <span>@denext.id</span>
            </a>
          </div>
        </div>

        {/* Hairline Divider */}
        <Box
          mt={44}
          mb={22}
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.2)",
          }}
        />

        {/* Bottom Legal & Utility Strip */}
        <Flex justify="space-between" align="center" wrap="wrap" gap="md">
          <Text size="xs" c="rgba(255, 255, 255, 0.75)" lh={1.6}>
            © {new Date().getFullYear()} DENEXT — Service Komputer, IT Support, Server &amp; Infrastruktur Jaringan Jabodetabek. All rights reserved.
          </Text>
          <Flex gap={10} align="center" wrap="wrap" style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.8)" }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
              Beranda
            </Link>
            <span>|</span>
            <Link href="/about" style={{ color: "inherit", textDecoration: "none" }}>
              Tentang Kami
            </Link>
            <span>|</span>
            <Link href="/services" style={{ color: "inherit", textDecoration: "none" }}>
              Layanan
            </Link>
            <span>|</span>
            <Link href="/contact" style={{ color: "inherit", textDecoration: "none" }}>
              Kontak
            </Link>
          </Flex>
        </Flex>
      </div>
    </Box>
  );
}
