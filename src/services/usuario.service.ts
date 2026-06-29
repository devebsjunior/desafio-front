import axios from 'axios';
import type { UsuarioInput, UsuarioResponse } from '../types/usuario.types.ts';

const API_URL = 'http://localhost:3003/usuarios';

export const usuarioService = {

  async criar(dados: UsuarioInput): Promise<UsuarioResponse> {
    const response = await axios.post<UsuarioResponse>(API_URL, dados);
    return response.data;
  },

  async listarTodos(): Promise<UsuarioResponse[]> {
    const response = await axios.get<UsuarioResponse[]>(API_URL);
    return response.data;
  }
};