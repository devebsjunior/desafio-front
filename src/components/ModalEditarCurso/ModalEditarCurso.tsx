import React, { useState, useEffect } from 'react';
import './ModalEditarCurso.css';
import { cursoService } from '../../services/curso.service';
import type { CursoResponse } from '../../types/curso.types';

interface ModalEditarCursoProps {
  curso: CursoResponse;
  onClose: () => void;
  onSuccess: (mensagem: string) => void;
}

const TEMAS_DISPONIVEIS = [
  { valor: 'inovacao', label: 'Inovação' },
  { valor: 'tecnologia', label: 'Tecnologia' },
  { valor: 'marketing', label: 'Marketing' },
  { valor: 'empreendedorismo', label: 'Empreendedorismo' },
  { valor: 'agro', label: 'Agro' }
];

export function ModalEditarCurso({ curso, onClose, onSuccess }: ModalEditarCursoProps) {
  const [titulo, setTitulo] = useState(curso.titulo);
  const [descricao, setDescricao] = useState(curso.descricao || '');
  const [temaSelecionado, setTemaSelecionado] = useState(curso.temas?.[0] || '');
  const [imagemUrl, setImagemUrl] = useState(curso.imagemUrl || '');
  const [erroTitulo, setErroTitulo] = useState(false);

  const formularioValido = titulo.trim().length >= 3 && temaSelecionado !== '' && !erroTitulo;

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formularioValido) return;

    try {
      await cursoService.atualizar(curso.idCurso, {
        titulo: titulo.trim(),
        descricao: descricao.trim() || undefined,
        temas: [temaSelecionado],
        imagemUrl: imagemUrl.trim() || undefined
      });
      onSuccess('Curso alterado com sucesso no banco de dados!');
    } catch (error: any) {
      console.error(error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h2 className="modal-title">Alterar <span className="title-highlight">Curso</span></h2>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSalvar}>
          <div className="form-group">
            <label htmlFor="modal-titulo" className="form-label">Título do Curso</label>
            <input
              id="modal-titulo"
              type="text"
              className={`form-input ${erroTitulo ? 'input-error' : ''}`}
              value={titulo}
              onChange={(e) => {
                setTitulo(e.target.value);
                setErroTitulo(e.target.value.trim().length < 3);
              }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-tema" className="form-label">Tema Principal</label>
            <select
              id="modal-tema"
              className="form-input"
              value={temaSelecionado}
              onChange={(e) => setTemaSelecionado(e.target.value)}
            >
              {TEMAS_DISPONIVEIS.map(t => (
                <option key={t.valor} value={t.valor}>{t.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="modal-imagem" className="form-label">URL da Imagem</label>
            <input
              id="modal-imagem"
              type="text"
              className="form-input"
              value={imagemUrl}
              onChange={(e) => setImagemUrl(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-descricao" className="form-label">Descrição</label>
            <textarea
              id="modal-descricao"
              className="form-textarea-layout"
              value={descricao}
              rows={3}
              maxLength={500}
              onChange={(e) => setDescricao(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-modal-button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="submit-button modal-submit" disabled={!formularioValido}>
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}