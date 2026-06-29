import axios from 'axios';
import type { CursoResponse } from '../types';

const API_URL = 'http://localhost:3003/cursos';

export const cursoService = {
  async listarTodos(): Promise<CursoResponse[]> {
    const response = await axios.get<CursoResponse[]>(API_URL);
    return response.data;
  },

  async buscarPorId(idCurso: number): Promise<CursoResponse> {
    const response = await axios.get<CursoResponse>(`${API_URL}/${idCurso}`);
    return response.data;
  },

  async criar(dados: Partial<CursoResponse>): Promise<CursoResponse> {
    const response = await axios.post<CursoResponse>(API_URL, dados);
    return response.data;
  },

  async atualizar(idCurso: number, dados: Partial<CursoResponse>): Promise<CursoResponse> {
    const response = await axios.put<CursoResponse>(`${API_URL}/${idCurso}`, dados);
    return response.data;
  }
};