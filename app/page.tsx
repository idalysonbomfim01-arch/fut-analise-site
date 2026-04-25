"use client";

import { useState } from "react";

const jogosMock = [
  {
    id: 1,
    liga: "Brasileirão Série A",
    casa: "Flamengo",
    fora: "Palmeiras",
    hora: "21:00",
    estadio: "Maracanã",
    status: "Pré-jogo",
  },
  {
    id: 2,
    liga: "Brasileirão Série A",
    casa: "São Paulo",
    fora: "Grêmio",
    hora: "18:30",
    estadio: "Morumbi",
    status: "Pré-jogo",
  },
];

export default function Home() {
  const [jogoSelecionado, setJogoSelecionado] = useState<any>(null);
  const [carregando, setCarregando] = useState(false);
  const [analise, setAnalise] = useState("");

  async function analisar() {
    setCarregando(true);
    setAnalise("");

    // simulação de IA
    setTimeout(() => {
      setAnalise(
        "Jogo equilibrado. Alta probabilidade de gols. Flamengo levemente favorito jogando em casa."
      );
      setCarregando(false);
    }, 1500);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-green-400">
        Fut Análise IA
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {/* LISTA DE JOGOS */}
        <div className="space-y-4">
          {jogosMock.map((jogo) => (
            <button
              key={jogo.id}
              onClick={() => setJogoSelecionado(jogo)}
              className={`w-full rounded-xl border p-4 text-left ${
                jogoSelecionado?.id === jogo.id
                  ? "border-green-500 bg-green-500/10"
                  : "border-slate-800 bg-slate-900"
              }`}
            >
              <p className="text-sm text-green-400">{jogo.liga}</p>
              <h3 className="font-bold">
                {jogo.casa} x {jogo.fora}
              </h3>
              <p className="text-sm text-slate-400">
                {jogo.hora} • {jogo.estadio}
              </p>
            </button>
          ))}
        </div>

        {/* DETALHES */}
        {jogoSelecionado && (
          <div className="md:col-span-2 space-y-4">
            <div className="bg-slate-900 p-5 rounded-xl">
              <h2 className="text-xl font-bold">
                {jogoSelecionado.casa} x {jogoSelecionado.fora}
              </h2>
              <p className="text-slate-400">
                {jogoSelecionado.hora} • {jogoSelecionado.estadio} •{" "}
                {jogoSelecionado.status}
              </p>
            </div>

            <button
              onClick={analisar}
              disabled={carregando}
              className="bg-green-600 px-5 py-3 rounded-lg font-bold hover:bg-green-500 disabled:opacity-50"
            >
              {carregando ? "Analisando..." : "Analisar com IA"}
            </button>

            {analise && (
              <div className="bg-green-500/10 border border-green-500 p-4 rounded-xl">
                <h3 className="font-bold mb-2">Análise da IA</h3>
                <p>{analise}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}