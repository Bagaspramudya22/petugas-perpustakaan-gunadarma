"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { inisial, type Petugas } from "./data";

const filterJabatan = ["Semua", "Staff", "Petugas"] as const;
type FilterJabatan = (typeof filterJabatan)[number];

export default function DaftarPetugas({ petugas }: { petugas: Petugas[] }) {
  const [query, setQuery] = useState("");
  const [jabatanAktif, setJabatanAktif] = useState<FilterJabatan>("Semua");
  const normalizedQuery = query.trim().toLocaleLowerCase("id");
  const hasil = petugas.filter(
    (p) =>
      (jabatanAktif === "Semua" || p.jabatan === jabatanAktif) &&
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
              width={48}
              height={48}
              priority
              className="directory-logo"
            />
            <span>Universitas Gunadarma</span>
          </div>
          <div className="directory-heading">
            <h1 className="directory-title">Daftar Petugas Perpustakaan J1</h1>
            <p className="directory-description">
              {petugas.length} petugas di Kalimalang. Pilih kartunya untuk melihat profil.
            </p>
          </div>
          <label htmlFor="cari-petugas" className="directory-sr-only">
            Cari petugas berdasarkan nama, jabatan, email, atau nomor
          </label>
          <div className="directory-controls">
            <input
              id="cari-petugas"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama, jabatan, email, atau nomor"
              className="directory-search"
            />
            <div className="directory-filters" aria-label="Filter jabatan">
              {filterJabatan.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`directory-filter${jabatanAktif === filter ? " is-active" : ""}`}
                  aria-pressed={jabatanAktif === filter}
                  onClick={() => setJabatanAktif(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="directory-main">
        {hasil.length > 0 ? (
          <div
            className="directory-grid"
            role="region"
            aria-label="Daftar petugas"
          >
            {hasil.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="directory-card"
                onMouseMove={(event) => {
                  const bounds = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--x",
                    `${event.clientX - bounds.left}px`,
                  );
                  event.currentTarget.style.setProperty(
                    "--y",
                    `${event.clientY - bounds.top}px`,
                  );
                }}
              >
                <span className="directory-card-top">
                  <span className="directory-avatar" aria-hidden="true">
                    {inisial(p.nama)}
                  </span>
                  <span className="directory-card-copy">
                    <span className="directory-name">{p.nama}</span>
                    <span className="directory-role">{p.jabatan}</span>
                  </span>
                </span>
                <span className="directory-card-contact">
                  <span className="directory-email">{p.email}</span>
                  <span className="directory-phone">{p.telepon}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="directory-empty">
            <p>
              Petugas tidak ditemukan. Coba kata kunci lain atau pilih Semua.
            </p>
          </div>
        )}
      </main>

      <footer className="directory-footer">
        Perpustakaan Universitas Gunadarma J1 - 2026
      </footer>
    </div>
  );
}
