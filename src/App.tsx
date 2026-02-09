import { useState } from "react";
import { DADOS_SGP } from "./data/comercioData";
import { CardComercio } from "./components/CardComercio";
import { BannerPlantao } from "./components/BannerPlantao";
import { ModalDetalhes } from "./components/ModalDetalhes";
import type { Comercio } from "./types";
import { calcularStatus } from "./utils/statusHorario";

function App() {
const [busca, setBusca] = useState("");
const [tagSelecionada, setTagSelecionada] = useState("");
const [apenasAbertos, setApenasAbertos] = useState(false);
const [menuAberto, setMenuAberto] = useState(false); // Restaurado!
const [comercioSelecionado, setComercioSelecionado] = useState<Comercio | null>(
  null,
);

const todasTags = Array.from(new Set(DADOS_SGP.flatMap((c) => c.tags)));

  // Filtro 
const filtrados = DADOS_SGP.filter((c) => {
  const status = calcularStatus(c.horarioAbertura, c.horarioFechamento);

  const bateAberto = apenasAbertos ? status.aberto : true;
  const bateTexto = c.nome.toLowerCase().includes(busca.toLowerCase());
  const bateTag = tagSelecionada === "" || c.tags.includes(tagSelecionada);

  return bateAberto && bateTexto && bateTag;
});

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* HEADER */}
      <header className="bg-sgp-blue p-6 shadow-lg flex justify-between items-center px-6 md:px-10 sticky top-0 z-40">
        <button
          onClick={() => setMenuAberto(true)}
          className="text-white text-3xl cursor-pointer hover:text-sgp-yellow transition-colors"
        >
          ☰
        </button>
        <h1 className="text-3xl font-black text-sgp-yellow tracking-tighter">
          TUDO SGP
        </h1>
        <div className="w-10"></div>
      </header>

      {/* MENU LATERAL (DRAWER) */}
      {menuAberto && (
        <div className="fixed inset-0 z-50 flex animate-in fade-in duration-300">
          <div className="bg-sgp-blue w-72 h-full p-8 text-white shadow-2xl relative z-20">
            <button
              onClick={() => setMenuAberto(false)}
              className="mb-10 text-sgp-yellow font-black text-xl cursor-pointer"
            >
              ✕ FECHAR
            </button>
            <nav className="flex flex-col gap-8">
              <a
                href="#"
                className="text-xl font-bold hover:translate-x-2 transition-transform"
              >
                🏠 Início
              </a>
              <a
                href="#"
                className="text-xl font-bold hover:translate-x-2 transition-transform"
              >
                💊 Farmácias
              </a>
              <a
                href="#"
                className="text-xl font-bold hover:translate-x-2 transition-transform"
              >
                📞 Telefones Úteis
              </a>
              <a
                href="#"
                className="text-xl font-bold hover:translate-x-2 transition-transform"
              >
                📅 Eventos
              </a>
            </nav>
          </div>
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10"
            onClick={() => setMenuAberto(false)}
          ></div>
        </div>
      )}

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 max-w-6xl mx-auto p-4 md:p-8 w-full">
        <BannerPlantao />

        {/* PESQUISA E FILTROS */}
        <section className="mb-12">
          <input
            type="text"
            placeholder="O que você procura em São Gabriel?"
            className="w-full p-5 rounded-2xl border-2 border-gray-100 bg-white focus:border-sgp-yellow outline-none text-lg shadow-sm mb-6"
            onChange={(e) => setBusca(e.target.value)}
          />

          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setTagSelecionada("")}
              className={`px-5 py-2 rounded-full font-bold cursor-pointer transition-all ${tagSelecionada === "" ? "bg-sgp-blue text-white" : "bg-white text-gray-400 border border-gray-200"}`}
            >
              #Todos
            </button>
            {todasTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setTagSelecionada(tag)}
                className={`px-5 py-2 rounded-full font-bold cursor-pointer transition-all ${tagSelecionada === tag ? "bg-sgp-yellow text-sgp-blue" : "bg-white text-gray-400 border border-gray-200"}`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </section>
        {/** Abertos agora */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setApenasAbertos(!apenasAbertos)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black transition-all cursor-pointer ${
              apenasAbertos
                ? "bg-green-500 text-white shadow-lg scale-105"
                : "bg-white text-gray-400 border-2 border-gray-100"
            }`}
          >
            <span className={apenasAbertos ? "animate-pulse" : ""}>●</span>
            {apenasAbertos
              ? "MOSTRANDO APENAS ABERTOS"
              : "FILTRAR POR ABERTOS AGORA"}
          </button>
        </div>

        {/* GRID DE CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtrados.map((item) => (
            <div
              key={item.id}
              onClick={() => setComercioSelecionado(item)}
              className="cursor-pointer"
            >
              <CardComercio comercio={item} />
            </div>
          ))}
        </section>
        {comercioSelecionado && (
          <ModalDetalhes
            comercio={comercioSelecionado}
            onClose={() => setComercioSelecionado(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
