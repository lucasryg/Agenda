const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:50043/;.api";

export async function getServicos() {
    const res = await fetch(`${API_URL}/Servico`, { cache: "no-store" });
    if (!res.ok) throw new Error("Erro ao buscar serviços");
    return res.json();
}