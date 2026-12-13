import { petugas } from "./data";
import DaftarPetugas from "./daftar-petugas";
import "./directory.css";

export default function Home() {
  return <DaftarPetugas petugas={petugas} />;
}
