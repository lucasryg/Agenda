const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:50043/api";

export async function getProfissionais() {
  const res = await fetch(`http://localhost:50043/api/Profissional`, { cache: "no-store" });
  if (!res.ok) throw new Error("Erro ao buscar profissionais");
  return res.json();
}