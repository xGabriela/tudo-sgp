import type { Comercio } from "../types";
import { calcularStatus } from "../utils/statusHorario";


export function ModalDetalhes({
  comercio,
  onClose,
}: {
  comercio: Comercio;
  onClose: () => void;
}) {
  const status = calcularStatus(
    comercio.horarioAbertura,
    comercio.horarioFechamento,
  );

  const compartilharWhatsApp = () => {
    const texto = `Olha o que eu encontrei no Tudo SGP: *${comercio.nome}*! %0A%0AConfira aqui: ${window.location.href}`;
    window.open(`https://wa.me/?text=${texto}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      ></div>

      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl z-10 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full font-bold shadow-lg cursor-pointer"
        >
          ✕
        </button>

        <img src={comercio.imagem} className="w-full h-72 object-cover" />

        <div className="p-8">
          <h2 className="text-4xl font-black text-sgp-blue mb-4">
            {comercio.nome}
          </h2>

          <div
            className={`flex items-center gap-3 mb-8 font-bold text-lg ${status.cor}`}
          >
            <span>⏰</span>
            <span>{status.texto}</span>
          </div>

          <p className="text-gray-600 mb-8">{comercio.descricao}</p>

          <div className="grid grid-cols-1 gap-3">
            {/* Botão Principal: Maps (Sempre aparece) */}
            <a
              href={comercio.linkMaps}
              target="_blank"
              className="bg-gray-100 text-center py-4 rounded-2xl font-black hover:bg-gray-200"
            >
              📍 COMO CHEGAR
            </a>

            {/* Redes Sociais Condicionais */}
            <div className="grid grid-cols-2 gap-3">
              {comercio.instagram && (
                <a
                  href={`https://instagram.com/${comercio.instagram}`}
                  target="_blank"
                  className="bg-linear-to-tr from-yellow-400 via-red-500 to-purple-600 text-white text-center py-4 rounded-2xl font-black"
                >
                  INSTAGRAM
                </a>
              )}

              {comercio.whatsapp && (
                <a
                  href={`https://wa.me/55${comercio.whatsapp}`}
                  target="_blank"
                  className="bg-green-500 text-white text-center py-4 rounded-2xl font-black"
                >
                  WHATSAPP
                </a>
              )}
            </div>

            {/* Botão de Compartilhar */}
            <button
              onClick={compartilharWhatsApp}
              className="bg-sgp-blue text-sgp-yellow text-center py-4 rounded-2xl font-black mt-2 hover:bg-blue-500"
            >
              🚀 COMPARTILHAR GUIA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
