export interface TurmaResponse {
    idTurma: number;
    titulo: string;
    descricao?: string;
    vagas: number;
    status: 'disponivel' | 'encerrado';
    dataInicio: string;
    dataFim: string;
    idCurso: number;
}

export interface CursoResponse {
    idCurso: number;
    titulo: string;
    descricao?: string;
    temas: string[];
    imagemUrl?: string;
    turmas: TurmaResponse[];
}