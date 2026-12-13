import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CopyButton from "./copy-button";
import "./profile.css";
import { petugas, getPetugas, inisial } from "../data";
import { warnaPetugas } from "../palette";

const styles = {
  loading: "profile-loading",
  page: "profile-page",
  header: "profile-header",
  brand: "profile-brand",
  logo: "profile-logo",
  backLink: "profile-back-link",
  main: "profile-main",
  hero: "profile-hero",
  cardStage: "profile-card-stage",
  identityCard: "profile-identity-card",
  lanyardHole: "profile-lanyard-hole",
  cardLabel: "profile-card-label",
  cardInitials: "profile-card-initials",
  cardRule: "profile-card-rule",
  profileContent: "profile-content",
  nameBlock: "profile-name-block",
  name: "profile-name",
  nameWord: "profile-name-word",
  nameCharacter: "profile-name-character",
  jobTitle: "profile-job-title",
  profileSubtitle: "profile-subtitle",
  contacts: "profile-contacts",
  contactCard: "profile-contact-card",
  emailCard: "profile-email-card",
  phoneCard: "profile-phone-card",
  contactDetails: "profile-contact-details",
  contactLabel: "profile-contact-label",
  emailValue: "profile-email-value",
  phoneValue: "profile-phone-value",
  contactActions: "profile-contact-actions",
  emailAction: "profile-email-action",
  whatsappAction: "profile-whatsapp-action",
  copyFeedback: "profile-copy-feedback",
  ticker: "profile-ticker",
  tickerTrack: "profile-ticker-track",
  tickerGroup: "profile-ticker-group",
  tickerStar: "profile-ticker-star",
  others: "profile-others",
  othersHeading: "profile-others-heading",
  sectionEyebrow: "profile-section-eyebrow",
  bookShelf: "profile-book-shelf",
  book: "profile-book",
  activeBook: "profile-active-book",
} as const;

const bookHeights = [144, 168, 152, 184, 160, 176, 148, 190, 156, 172, 146, 182, 162, 188, 150];

export function generateStaticParams() {
  return petugas.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPetugas(slug);
  if (!p) return { title: "Petugas tidak ditemukan" };
  return { title: `${p.nama} — Petugas Perpustakaan Gunadarma J1` };
}

// ponytail: params adalah runtime data — dibungkus Suspense agar navigasi tetap instant (Cache Components)
export default function ProfilPetugas({ params }: PageProps<"/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className={styles.loading}>Memuat profil petugas…</div>
      }
    >
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPetugas(slug);
  if (!p) notFound();

  const petugasIndex = petugas.findIndex((person) => person.slug === p.slug);
  const warna = warnaPetugas(petugasIndex);
  let animatedCharacterIndex = 0;

  return (
    <div
      className={styles.page}
      style={
        {
          "--petugas-pastel": warna.pastel,
          "--petugas-strong": warna.pekat,
        } as CSSProperties
      }
    >
      <header className={styles.header}>
        <div className={styles.brand}>
          <Image
            src="/images/guandarma-logo.png"
            alt="Logo Universitas Gunadarma"
            width={56}
            height={56}
            priority
            className={styles.logo}
          />
          <span>Perpustakaan J1 Kalimalang</span>
        </div>
        <Link href="/" className={styles.backLink}>
          <span aria-hidden="true">←</span> Kembali ke daftar petugas
        </Link>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-label={`Profil ${p.nama}`}>
          <div className={styles.cardStage}>
            <article className={styles.identityCard}>
              <span className={styles.lanyardHole} aria-hidden="true" />
              <span className={styles.cardLabel}>IDENTITAS PETUGAS</span>
              <span className={styles.cardInitials} aria-hidden="true">
                {inisial(p.nama)}
              </span>
              <span className={styles.cardRule} aria-hidden="true" />
              <p>Petugas Perpustakaan Universitas Gunadarma</p>
            </article>
          </div>

          <div className={styles.profileContent}>
            <div className={styles.nameBlock}>
              <h1 className={styles.name} aria-label={p.nama}>
                <span aria-hidden="true">
                  {p.nama.split(" ").map((word, wordIndex) => (
                    <span className={styles.nameWord} key={`${word}-${wordIndex}`}>
                      {Array.from(word).map((character, characterIndex) => {
                        const delay = animatedCharacterIndex * 35;
                        animatedCharacterIndex += 1;
                        return (
                          <span
                            className={styles.nameCharacter}
                            key={`${wordIndex}-${characterIndex}`}
                            style={{ animationDelay: `${delay}ms` }}
                          >
                            {character}
                          </span>
                        );
                      })}
                    </span>
                  ))}
                </span>
              </h1>
              <p
                className={styles.jobTitle}
                style={{ "--typing-steps": p.jabatan.length } as CSSProperties}
              >
                {p.jabatan}
              </p>
              <p className={styles.profileSubtitle}>
                {p.jabatan} Perpustakaan J1 Kalimalang
              </p>
            </div>

            <div className={styles.contacts}>
              <article className={`${styles.contactCard} ${styles.emailCard}`}>
                <div className={styles.contactDetails}>
                  <p className={styles.contactLabel}>EMAIL</p>
                  <a className={styles.emailValue} href={`mailto:${p.email}`}>
                    {p.email}
                  </a>
                </div>
                <div className={styles.contactActions}>
                  <CopyButton value={p.email} label="alamat email" tone="light" />
                  <a className={styles.emailAction} href={`mailto:${p.email}`}>
                    Kirim email
                  </a>
                </div>
              </article>

              <article className={`${styles.contactCard} ${styles.phoneCard}`}>
                <div className={styles.contactDetails}>
                  <p className={styles.contactLabel}>TELEPON</p>
                  <a
                    className={styles.phoneValue}
                    href={`tel:${p.telepon.replace(/-/g, "").replace(/^0/, "+62")}`}
                  >
                    {p.telepon}
                  </a>
                </div>
                <div className={styles.contactActions}>
                  <CopyButton
                    value={p.telepon}
                    label="nomor telepon"
                    tone="dark"
                  />
                  <a
                    className={styles.whatsappAction}
                    href={`https://wa.me/${p.telepon.replace(/\D/g, "").replace(/^0/, "62")}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat WhatsApp
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <div className={styles.ticker} aria-label="Perpustakaan J1 Universitas Gunadarma">
          <div className={styles.tickerTrack}>
            {[0, 1].map((repeat) => (
              <div
                className={styles.tickerGroup}
                key={repeat}
                aria-hidden={repeat === 1}
              >
                <span>{p.nama}</span>
                <span className={styles.tickerStar} aria-hidden="true">
                  ✳
                </span>
                <span>Perpustakaan J1</span>
                <span className={styles.tickerStar} aria-hidden="true">
                  ✳
                </span>
                <span>Universitas Gunadarma</span>
                <span className={styles.tickerStar} aria-hidden="true">
                  ✳
                </span>
              </div>
            ))}
          </div>
        </div>

        <section className={styles.others} aria-labelledby="others-heading">
          <div className={styles.othersHeading}>
            <p className={styles.sectionEyebrow}>KENALI TIM KAMI</p>
            <h2 id="others-heading">Petugas lainnya</h2>
          </div>
          <nav className={styles.bookShelf} aria-label="Pilih profil petugas">
            {petugas.map((person, index) => {
              const isActive = person.slug === p.slug;
              const bookColor = warnaPetugas(index);
              return (
                <Link
                  key={person.slug}
                  href={`/${person.slug}`}
                  className={`${styles.book} ${isActive ? styles.activeBook : ""}`}
                  aria-label={`Lihat profil ${person.nama}`}
                  aria-current={isActive ? "page" : undefined}
                  title={person.nama}
                  style={
                    {
                      "--petugas-pastel": bookColor.pastel,
                      "--petugas-strong": bookColor.pekat,
                      "--book-height": `${bookHeights[index % bookHeights.length]}px`,
                    } as CSSProperties
                  }
                >
                  <span>{inisial(person.nama)}</span>
                </Link>
              );
            })}
          </nav>
        </section>
      </main>
    </div>
  );
}
