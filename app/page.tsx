import Image from "next/image";
import { petugas } from "./data";
import DaftarPetugas from "./daftar-petugas";

export default function Home() {
  return (
    <div className="min-h-full bg-white font-sans">
      <header className="bg-primary text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-2 sm:px-8">
          <Image
            src="/images/guandarma-logo.png"
            alt="Logo Universitas Gunadarma"
            width={100}
            height={100}
            className="h-25 sm:h-32 w-auto shrink-0 bg-primary rounded-lg p-1"
          />
          <div>
            <p className="text-[9px] sm:text-xs font-semibold tracking-widest uppercase opacity-80">
              Universitas Gunadarma
            </p>
            <h1 className="mt-1 text-sm font-bold sm:text-2xl md:text-3xl">
              Daftar Petugas Perpustakaan J1 
            </h1>
            <p className="mt-1 text-[10.5px] sm:text-sm opacity-80">
              {petugas.length} petugas — klik kartu untuk melihat profil
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <DaftarPetugas petugas={petugas} />
      </main>

      <footer className="border-t border-zinc-100 py-6 text-center text-xs text-zinc-400">
        Perpustakaan Universitas Gunadarma J1 - 2026
      </footer>
    </div>
  );
}
