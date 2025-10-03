"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// 2. Definição do Schema Mongoose
// O Schema define as regras de validação e a estrutura do documento.
// As chaves como 'required', 'unique' e 'enum' ajudam a manter
// a integridade e consistência dos dados no banco.
const TranscricaoSchema = new mongoose_1.Schema({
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
TranscricaoSchema.pre('save', function (next) {
    this.dataHoraAtualizacao = new Date();
    next();
});
TranscricaoSchema.pre('updateOne', function (next) {
    this.set({ dataHoraAtualizacao: new Date() });
    next();
});
// 4. Criação e Exportação do Modelo
// O modelo é a interface que você usará para interagir com a coleção 'transcricoes' no MongoDB.
const Transcricao = (0, mongoose_1.model)('Transcricao', TranscricaoSchema);
exports.default = Transcricao;
