// ponytail: data placeholder, ganti langsung di array ini kalau data asli sudah ada
const daftarPetugas = [
  {
    nama: "Achmad Zaenuddin Dani",
    jabatan: "Petugas",
    email: "achmadzaenuddindani@student.gunadarma.ac.id",
    telepon: "0878-3456-7895",
  },
  {
    nama: "Bagas Pramudya",
    jabatan: "Staff",
    email: "bagaspramudya22@student.gunadarma.ac.id",
    telepon: "0852-8170-1342",
  },
  {
    nama: "Cindy Amanda Juwiyta Rahayu",
    jabatan: "Petugas",
    email: "cindyamanda@student.gunadarma.ac.id",
    telepon: "0838-7524-1433",
  },
  {
    nama: "Dio Andima",
    jabatan: "Petugas",
    email: "dioandima@student.gunadarma.ac.id",
    telepon: "0895-1270-6241",
  },
  {
    nama: "Galuh Ayunesti",
    jabatan: "Petugas",
    email: "ayunestiii@student.gunadarma.ac.id",
    telepon: "0895-3851-47578",
  },
  {
    nama: "Hanum Adya Sekar Pratiwi",
    jabatan: "Staff",
    email: "hanumadya@student.gunadarma.ac.id",
    telepon: "0855-8874-633",
  },
  {
    nama: "Jauzi Tyas Candralaksmi",
    jabatan: "Petugas",
    email: "jauzityascl@student.gunadarma.ac.id",
    telepon: "0898-8703-818",
  },
  {
    nama: "Muhammad Afriza Maulana",
    jabatan: "Petugas",
    email: "afrizaa@student.gunadarma.ac.id",
    telepon: "0857-8115-5552",
  },
  {
    nama: "Muzdalifah Aliah",
    jabatan: "Petugas",
    email: "allysmrl@student.gunadarma.ac.id",
    telepon: "0857-8888-5779",
  },
  {
    nama: "Nanda Tazkia Zahra",
    jabatan: "Staff",
    email: "nandatazkiaa@student.gunadarma.ac.id",
    telepon: "0857-8284-9370",
  },
  {
    nama: "Nayla Nazwa Kezia Syhwa",
    jabatan: "Petugas",
    email: "nksnayla@student.gunadarma.ac.id",
    telepon: "0896-5752-5588",
  },
  {
    nama: "Putri Wahyuningsih",
    jabatan: "Petugas",
    email: "putriyuni@student.gunadarma.ac.id",
    telepon: "0813-8006-5751",
  },
  {
    nama: "Reihan Achmad Susilo",
    jabatan: "Staff",
    email: "reihanachmadsusilo@student.gunadarma.ac.id",
    telepon: "0895-3831-16665",
  },
  {
    nama: "Reni Febrianti",
    jabatan: "Staff",
    email: "renifeb@student.gunadarma.ac.id",
    telepon: "0838-0427-7617",
  },
  {
    nama: "Zalfa Humaira",
    jabatan: "Petugas",
    email: "zalfahumaira@student.gunadarma.ac.id",
    telepon: "0813-8907-5115",
  },
]; 

// ponytail: slug otomatis dari nama — spasi jadi dash, huruf kecil, tanpa field slug manual
export function slugify(nama: string) {
  return nama
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const petugas = daftarPetugas.map((p) => ({
  ...p,
  slug: slugify(p.nama),
}));

export type Petugas = (typeof petugas)[number];

export const getPetugas = (slug: string) =>
  petugas.find((p) => p.slug === slugify(slug));

export function inisial(nama: string) {
  return nama
    .split(" ")
    .slice(0, 2)
    .map((k) => k[0])
    .join("")
    .toUpperCase();
}
