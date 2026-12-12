"use client";

import Link from "next/link";
import { useState } from "react";
import { inisial, type Petugas } from "./data";

export default function DaftarPetugas({ petugas }: { petugas: Petugas[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase("id");
  const hasil = petugas.filter((p) =>
    [p.nama, p.email, p.telepon].some((nilai) =>
      nilai.toLocaleLowerCase("id").includes(normalizedQuery),
    ),
  );

  return (
    <>
      <label htmlFor="cari-petugas" className="sr-only">
        Cari petugas berdasarkan nama, email, atau nomor telepon
      </label>
      <input
        id="cari-petugas"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari nama, email, atau nomor telepon..."
        className="mb-6 w-full rounded-md border border-zinc-300 px-4 py-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-primary focus:ring-2 focus:ring-primary/20"
      />

      {hasil.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((p) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              className="flex min-w-0 flex-col gap-2 rounded-md border border-zinc-200 bg-white p-3 shadow-lg transition hover:-translate-y-0.5 hover:border-primary/100 hover:shadow-md lg:flex-row lg:items-start"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {inisial(p.nama)}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="break-words text-sm font-semibold leading-5 text-zinc-900 sm:text-base">
                  {p.nama}
                </h2>
                <p className="whitespace-nowrap text-[10px] leading-5 text-zinc-500">
                  {p.email}
                </p>
                <p className="break-words text-xs leading-5 text-zinc-500 sm:text-sm">
                  {p.telepon}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-md border border-dashed border-zinc-300 px-5 py-10 text-center text-sm text-zinc-500">
          Tidak ada petugas yang cocok dengan “{query}”.
        </p>
      )}
    </>
  );
}
