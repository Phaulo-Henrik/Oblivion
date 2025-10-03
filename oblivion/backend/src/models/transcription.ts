import { Schema, model, Document } from 'mongoose';

// 1. Definição da Interface
// A interface (ITranscricao) garante a tipagem forte do seu documento,
// o que é um dos principais benefícios de usar TypeScript.
export interface ITranscricao extends Document {
  transcricaoId: string; // ID fornecido pela API do AssemblyAI
  dataHoraCriacao: Date;
  dataHoraAtualizacao: Date;
  status: 'pendente' | 'processando' | 'concluído' | 'falhou';
  hashArquivo: string;
  textoTranscricao?: string;
  metadadosArquivo: {
    nomeOriginal?: string;
    tamanhoBytes?: number;
    duracaoSegundos?: number;
  };
}

// 2. Definição do Schema Mongoose
// O Schema define as regras de validação e a estrutura do documento.
// As chaves como 'required', 'unique' e 'enum' ajudam a manter
// a integridade e consistência dos dados no banco.
const TranscricaoSchema = new Schema<ITranscricao>({
  transcricaoId: {
    type: String,
    required: true,
    unique: true
  },
  dataHoraCriacao: {
    type: Date,
    default: Date.now
  },
  dataHoraAtualizacao: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    required: true,
    enum: ['pendente', 'processando', 'concluído', 'falhou']
  },
  hashArquivo: {
    type: String,
    required: true,
    unique: true
  },
  textoTranscricao: {
    type: String
  },
  metadadosArquivo: {
    nomeOriginal: { type: String },
    tamanhoBytes: { type: Number },
    duracaoSegundos: { type: Number }
  }
});

// 3. Middleware de Atualização
// Este middleware é executado antes de cada 'save' e 'updateOne'
// para garantir que o campo dataHoraAtualizacao seja sempre o timestamp mais recente.
TranscricaoSchema.pre('save', function(next) {
  this.dataHoraAtualizacao = new Date();
  next();
});

TranscricaoSchema.pre('updateOne', function(next) {
  this.set({ dataHoraAtualizacao: new Date() });
  next();
});

// 4. Criação e Exportação do Modelo
// O modelo é a interface que você usará para interagir com a coleção 'transcricoes' no MongoDB.
const Transcricao = model<ITranscricao>('Transcricao', TranscricaoSchema);

export default Transcricao;