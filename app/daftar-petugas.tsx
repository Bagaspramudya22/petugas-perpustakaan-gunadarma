"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { inisial, type Petugas } from "./data";
import { warnaPetugas } from "./palette";

export default function DaftarPetugas({ petugas }: { petugas: Petugas[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("id");
  const hasil = petugas.filter((p) =>
    [p.nama, p.jabatan, p.email, p.telepon].some((nilai) =>
      nilai.toLocaleLowerCase("id").includes(normalizedQuery),
    ),
  );

  return (
    <div className="directory-page">
      <header className="directory-header">
        <div className="directory-header-content">
          <div className="directory-brand">
            <Image
              src="/images/guandarma-logo.png"
              alt="Logo Universitas Gunadarma"
              width={56}
              height={56}
              priority
              className="directory-logo"
            />
            <span>Universitas Gunadarma</span>
          </div>
          <h1 className="directory-title">
            Daftar Petugas Perpustakaan J1
          </h1>
          <p className="directory-description">
            {petugas.length} petugas di Kalimalang. Pilih kartunya untuk melihat profil.
          </p>
          <label htmlFor="cari-petugas" className="directory-sr-only">
            Cari petugas berdasarkan nama, jabatan, email, atau nomor
          </label>
          <input
            id="cari-petugas"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama, jabatan, email, atau nomor"
            className="directory-search"
          />
        </div>
      </header>

      <main className="directory-main">
        {hasil.length > 0 ? (
          <div
            className="directory-grid-scroll"
            tabIndex={0}
            role="region"
            aria-label="Daftar petugas"
          >
            <div className="directory-grid">
              {hasil.map((p, index) => {
                const warna = warnaPetugas(
                  petugas.findIndex((person) => person.slug === p.slug),
                );
                return (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    className="directory-card"
                    style={
                      {
                        "--petugas-pastel": warna.pastel,
                        "--petugas-strong": warna.pekat,
                        "--card-delay": `${(index % 3) * 50}ms`,
                      } as CSSProperties
                    }
                  >
                    <span className="directory-avatar" aria-hidden="true">
                      {inisial(p.nama)}
                    </span>
                    <span className="directory-card-copy">
                      <span className="directory-name">{p.nama}</span>
                      <span className="directory-role">{p.jabatan}</span>
                      <span className="directory-email">{p.email}</span>
                      <span className="directory-phone">{p.telepon}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          <p className="directory-empty">
            Tidak ada petugas yang cocok. Coba kata lain.
          </p>
        )}
      </main>

      <footer className="directory-footer">
        Perpustakaan Universitas Gunadarma J1 - 2026
      </footer>
    </div>
  );
}
