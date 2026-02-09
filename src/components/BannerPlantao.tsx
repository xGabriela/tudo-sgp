import { LISTA_FARMACIAS_PLANTAO, DATA_ANCORA } from "../data/escalaPlantao";

export function BannerPlantao() {
  const hoje = new Date();

  // Calculamos a diferença de tempo em milissegundos
  const diferencaTempo = hoje.getTime() - DATA_ANCORA.getTime();

  // Convertemos para semanas (1000ms * 60s * 60m * 24h * 7 dias)
  const semanasPassadas = Math.floor(
    diferencaTempo / (1000 * 60 * 60 * 24 * 7),
  );

  // O operador % (resto da divisão) faz a lista "dar a volta" quando chegar na 15ª
  const indiceAtual = semanasPassadas % LISTA_FARMACIAS_PLANTAO.length;

  // Se o resultado for negativo (data antes da âncora), tratamos para não quebrar
  const plantaoAtual =
    LISTA_FARMACIAS_PLANTAO[indiceAtual < 0 ? 0 : indiceAtual];

  return (
    <section className="bg-linear-to-r from-red-600 to-red-500 text-white p-6 rounded-3xl shadow-lg mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="bg-white p-3 rounded-2xl text-2xl shadow-inner">💊</div>
        <div>
          <h3 className="font-black text-sm uppercase opacity-80">
            Plantão Semanal (Sexta a Sexta)
          </h3>
          <p className="text-white font-bold text-2xl">{plantaoAtual.nome}</p>
        </div>
      </div>

      <a
        href={`tel:${plantaoAtual.telefone}`}
        className="bg-white text-red-600 font-black px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-md"
      >
        📞 LIGAR PARA FARMÁCIA
      </a>
    </section>
  );
}
