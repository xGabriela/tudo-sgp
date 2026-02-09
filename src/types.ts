export interface Comercio {
  id: number;
  nome: string;
  descricao: string;
  tags: string[];
  linkMaps: string;
  imagem: string;
  whatsapp?: string; // Ex: "27999999999"
  instagram?: string; // Ex: "prefeiturasgp"
  horarioAbertura: number; // Ex: 8 (para 08:00)
  horarioFechamento: number; // Ex: 18 (para 18:00)
}