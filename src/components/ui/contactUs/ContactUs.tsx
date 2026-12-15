"use client";

import {
  Button,
  Group,
  SimpleGrid,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { IconSend } from "@tabler/icons-react";
import { ContactIconsList } from "./ContactIcons";
import classes from "./GetInTouch.module.css";

export function GetInTouch() {
  return (
    <section id="contact-us" className={classes.section}>
      <div className="bcaContainer">
        <div className={classes.headerRow}>
          <h2 className={classes.sectionTitle}>Hubungi &amp; Konsultasi</h2>
          <p className={classes.headerNote}>
            Respon cepat untuk konsultasi proyek, maintenance kantor, dan IT support
          </p>
        </div>

        <div className={classes.wrapper}>
          {/* LEFT SIDE */}
          <div className={classes.contacts}>
            <div className={classes.contactsContent}>
              <Text component="h3" size="1.35rem" fw={700} c="#ffffff" mb={6}>
                Informasi Kontak
              </Text>
              <Text size="sm" c="rgba(255, 255, 255, 0.8)" mb={24} lh={1.6}>
                Hubungi tim DENEXT melalui email, telepon, atau WhatsApp untuk
                penjadwalan survei dan penawaran layanan.
              </Text>
              <ContactIconsList />
            </div>
          </div>

          {/* FORM */}
          <form
            className={classes.form}
            action="https://formspree.io/f/movwpgqv"
            method="POST"
          >
            <div className={classes.formHeader}>
              <Text component="h3" fz="1.25rem" fw={700} className={classes.title}>
                Webform Konsultasi
              </Text>
              <Text size="sm" c="#6c6c6c" className={classes.subtitle}>
                Isi detail kebutuhan IT bisnis Anda dan tim kami akan segera menghubungi Anda.
              </Text>
            </div>

            <div className={classes.fields}>
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                <TextInput
                  label="Nama"
                  name="name"
                  placeholder="Masukkan nama Anda"
                  required
                  radius="md"
                  className={classes.input}
                />

                <TextInput
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="email@perusahaan.com"
                  required
                  radius="md"
                  className={classes.input}
                />
              </SimpleGrid>

              <TextInput
                mt="md"
                label="Subjek"
                name="subject"
                placeholder="Contoh: Setup Server / Maintenance Kantor"
                required
                radius="md"
                className={classes.input}
              />

              <Textarea
                mt="md"
                label="Pesan"
                name="message"
                placeholder="Jelaskan kebutuhan Anda secara singkat..."
                minRows={4}
                autosize
                required
                radius="md"
                className={classes.textarea}
              />

              <Group justify="flex-end" mt="xl">
                <Button
                  type="submit"
                  radius="xl"
                  size="md"
                  rightSection={<IconSend size={16} />}
                  className={classes.control}
                >
                  Kirim Pesan
                </Button>
              </Group>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
