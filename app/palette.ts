export const paletPetugas = [
  { pastel: "#FFCBC7", pekat: "#FF6B5B" },
  { pastel: "#FFEBBB", pekat: "#FFC53D" },
  { pastel: "#B8F0E7", pekat: "#2ED3B7" },
  { pastel: "#C6E6FF", pekat: "#5BB8FF" },
  { pastel: "#FFD6E9", pekat: "#FF8AC2" },
] as const;

export function warnaPetugas(index: number) {
  return paletPetugas[index % paletPetugas.length];
}
