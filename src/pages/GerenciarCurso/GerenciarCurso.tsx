import React, { useState, useEffect } from 'react';
import './GerenciarCurso.css';
import { cursoService } from '../../services/curso.service';
import { Toast } from '../../components/Toast/Toast';
import { ModalEditarCurso } from '../../components/ModalEditarCurso/ModalEditarCurso';
import { faBookOpen, faPlus, faSave, faTags, faImage, faAlignLeft, faEdit } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { CursoResponse } from '../../types/curso.types';

interface FormErros {
  titulo?: boolean;
  imagemUrl?: boolean;
}

const TEMAS_DISPONIVEIS = [
  { valor: 'inovacao', label: 'Inovação' },
  { valor: 'tecnologia', label: 'Tecnologia' },
  { valor: 'marketing', label: 'Marketing' },
  { valor: 'empreendedorismo', label: 'Empreendedorismo' },
  { valor: 'agro', label: 'Agro' }
];

export function GerenciarCurso() {
  const [cursos, setCursos] = useState<CursoResponse[]>([]);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [temaSelecionado, setTemaSelecionado] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [toast, setToast] = useState<{ mensagem: string; tipo: 'sucesso' | 'erro' } | null>(null);
  const [erros, setErros] = useState<FormErros>({});
  const [cursoParaEditar, setCursoParaEditar] = useState<CursoResponse | null>(null);

  const carregarTodosCursos = async () => {
    try {
      const dados = await cursoService.listarTodos();
      setCursos(dados);
    } catch (error) {
      console.error('Erro ao listar cursos:', error);
    }
  };

  useEffect(() => {
    carregarTodosCursos();
  }, []);

  const validarTituloCampo = (valor: string): boolean => {
    const valido = valor.trim().length >= 10;
    setErros(prev => ({ ...prev, titulo: !valido }));
    if (!valido && valor.trim().length > 0) {
      setToast({ mensagem: 'O título do curso deve ter pelo menos 10 caracteres.', tipo: 'erro' });
    }
    return valido;
  };

  const formularioValido = titulo.trim().length >= 10 && !erros.titulo && temaSelecionado !== '';

  const handleCadastrar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formularioValido) return;
    setToast(null);
    try {
      await cursoService.criar({
        titulo: titulo.trim(),
        descricao: descricao.trim() || undefined,
        temas: [temaSelecionado],
        imagemUrl: imagemUrl.trim() || undefined
      });

      setToast({ mensagem: 'Curso cadastrado com sucesso no banco de dados!', tipo: 'sucesso' });
      setTitulo('');
      setDescricao('');
      setTemaSelecionado('');
      setImagemUrl('');
      carregarTodosCursos();
    } catch (error: any) {
      const mensagemErro = error.response?.data?.message || 'Erro ao conectar com o servidor.';
      setToast({ mensagem: mensagemErro, tipo: 'erro' });
    }
  };

  const handleModalSucesso = (mensagem: string) => {
    setCursoParaEditar(null);
    setToast({ mensagem, tipo: 'sucesso' });
    carregarTodosCursos();
  };

  return (
    <div className="gc-container">
      {/* Cabeçalho da Página com a Linha Verde Divisória */}
      <header className="gc-header">
        <h1 className="gc-main-title">
          Gerenciar <span className="gc-title-highlight">Cursos</span>
        </h1>
        <div className="gc-title-divider"></div>
      </header>

      <div className="gc-layout-grid">
        {/* Card do Formulário de Cadastro */}
        <section className="gc-card-form">
          <h2 className="gc-section-title">
            <FontAwesomeIcon icon={faPlus} className="gc-icon-spacing" />
            Novo Curso
          </h2>
          
          <form onSubmit={handleCadastrar} className="gc-form">
            <div className="gc-input-group">
              <label htmlFor="titulo" className="gc-label">Título do Curso *</label>
              <input
                id="titulo"
                type="text"
                className={`gc-input ${erros.titulo ? 'gc-input-error' : ''}`}
                placeholder="Mínimo de 10 caracteres..."
                value={titulo}
                onBlur={() => validarTituloCampo(titulo)}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>

            <div className="gc-input-group">
              <label htmlFor="tema" className="gc-label">
                <FontAwesomeIcon icon={faTags} style={{ marginRight: '6px', color: '#7cb342' }} />
                Tema Principal *
              </label>
              <select 
                id="tema" 
                className="gc-select" 
                value={temaSelecionado} 
                onChange={(e) => setTemaSelecionado(e.target.value)}
                required
              >
                <option value="">Selecione um tema...</option>
                {TEMAS_DISPONIVEIS.map(t => (
                  <option key={t.valor} value={t.valor}>{t.label}</option>
                ))}
              </select>
            </div>

            <div className="gc-input-group">
              <label htmlFor="imagemUrl" className="gc-label">
                <FontAwesomeIcon icon={faImage} style={{ marginRight: '6px', color: '#7cb342' }} />
                URL da Imagem
              </label>
              <input 
                id="imagemUrl" 
                type="text" 
                className="gc-input" 
                placeholder="http://linkdaimagem.com/foto.jpg" 
                value={imagemUrl} 
                onChange={(e) => setImagemUrl(e.target.value)} 
              />
            </div>

            <div className="gc-input-group">
              <label htmlFor="descricao" className="gc-label">
                <FontAwesomeIcon icon={faAlignLeft} style={{ marginRight: '6px', color: '#7cb342' }} />
                Descrição detalhada
              </label>
              <textarea 
                id="descricao" 
                className="gc-textarea" 
                placeholder="Escreva um resumo sobre os objetivos do curso..." 
                value={descricao} 
                rows={4} 
                onChange={(e) => setDescricao(e.target.value)} 
              />
            </div>

            <button type="submit" className="gc-btn-submit" disabled={!formularioValido}>
              <FontAwesomeIcon icon={faSave} style={{ marginRight: '8px' }} />
              Gravar Curso
            </button>
          </form>
        </section>

        <section className="gc-card-list">
          <h2 className="gc-section-title green-title">
            <FontAwesomeIcon icon={faBookOpen} className="gc-icon-spacing" />
            Cursos Mapeados
          </h2>

          <div className="gc-table-responsive">
            <table className="gc-table">
              <thead>
                <tr>
                  <th>Curso / Título</th>
                  <th>Tema Atribuído</th>
                  <th className="gc-text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {cursos.map(c => (
                  <tr key={c.idCurso}>
                    <td>
                      <span className="gc-table-bold-title">{c.titulo}</span>
                    </td>
                    <td>
                      <span className={`gc-badge badge-${c.temas?.[0]?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>
                        {c.temas?.[0]}
                      </span>
                    </td>
                    <td className="gc-text-center">
                      <button className="gc-btn-edit" onClick={() => setCursoParaEditar(c)}>
                        <FontAwesomeIcon icon={faEdit} style={{ marginRight: '6px' }} />
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {cursoParaEditar && (
        <ModalEditarCurso
          curso={cursoParaEditar}
          onClose={() => setCursoParaEditar(null)}
          onSuccess={handleModalSucesso}
        />
      )}

      {toast && <Toast mensagem={toast.mensagem} tipo={toast.tipo} onClose={() => setToast(null)} />}
    </div>
  );
}