import type { Comercio } from "../types";
import { calcularStatus } from "../utils/statusHorario";

export function CardComercio({ comercio }: { comercio: Comercio }) {
  // Calculamos o status aqui para o card saber o que exibir
  const status = calcularStatus(
    comercio.horarioAbertura,
    comercio.horarioFechamento,
  );

  // Verificamos se no texto do status existe a palavra "Aberto"
  const estaRealmenteAberto = status.texto.includes("Aberto");

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all border border-gray-100 relative">
      {/* Etiqueta Automática */}
      <div
        className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase shadow-sm z-10 ${estaRealmenteAberto ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}
      >
        {estaRealmenteAberto ? "Aberto" : "Fechado"}
      </div>

      <div className="h-48 overflow-hidden">
        <img
          src={comercio.imagem}
          className="w-full h-full object-cover"
          alt={comercio.nome}
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-sgp-blue mb-1">
          {comercio.nome}
        </h3>
        {/* Mostra o texto detalhado (ex: Fecha em 20 min) no card também! */}
        <p className={`text-xs font-bold mb-3 ${status.cor}`}>{status.texto}</p>

        <div className="flex flex-wrap gap-2">
          {comercio.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] bg-gray-100 text-gray-400 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
