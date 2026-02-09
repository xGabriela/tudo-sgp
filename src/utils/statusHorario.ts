export function calcularStatus(abertura: number, fechamento: number) {
  const agora = new Date();
  const horaAtual = agora.getHours();
  const minutoAtual = agora.getMinutes();

  const estaAberto = horaAtual >= abertura && horaAtual < fechamento;

  if (estaAberto) {
    if (horaAtual === fechamento - 1) {
      const minutosRestantes = 60 - minutoAtual;
      return { 
        texto: `Aberto (Fecha em ${minutosRestantes} min!)`, 
        cor: "text-orange-600",
        aberto: true
      };
    }
    return { 
      texto: `Aberto Agora (Até às ${fechamento}:00)`, 
      cor: "text-green-600",
      aberto: true 
    };
  }

  return { 
    texto: `Fechado (Abre às ${abertura}:00)`, 
    cor: "text-red-600",
    aberto: false 
  };
}