import React, { useState, useEffect } from 'react';
import './GerenciarTurmas.css';
import { cursoService } from '../../services/curso.service';
import { Toast } from '../../components/Toast/Toast';
import { faCalendarAlt, faUsers, faEdit, faTrashAlt, faBan, faPlus, faSave, faUndo, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { CursoResponse, TurmaResponse } from '../../types/curso.types';

export function GerenciarTurmas() {
  const [cursos, setCursos] = useState<CursoResponse[]>([]);
  const [turmas, setTurmas] = useState<TurmaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ mensagem: string; tipo: 'sucesso' | 'erro' } | null>(null);
  const [idTurmaEdicao, setIdTurmaEdicao] = useState<number | null>(null);
  const [idCurso, setIdCurso] = useState('');
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [vagas, setVagas] = useState('');
  const [status, setStatus] = useState('disponivel');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  const carregarDados = async () => {
    try {
      setLoading(true);
      const [dadosCursos, dadosTurmas] = await Promise.all([
        cursoService.listarTodos(),
        fetch('http://localhost:3003/turmas').then(res => res.json())
      ]);
      setCursos(dadosCursos);
      setTurmas(dadosTurmas);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const limparFormulario = () => {
    setIdTurmaEdicao(null);
    setIdCurso('');
    setTitulo('');
    setDescricao('');
    setVagas('');
    setStatus('disponivel');
    setDataInicio('');
    setDataFim('');
  };

  const handleSalvarTurma = async (e: React.FormEvent) => {
    e.preventDefault();
    setToast(null);

    const payload = {
      idCurso: Number(idCurso),
      titulo,
      descricao: descricao || undefined,
      vagas: Number(vagas),
      status,
      dataInicio,
      dataFim
    };

    try {
      let res;
      if (idTurmaEdicao) {
        res = await fetch(`http://localhost:3003/turmas/${idTurmaEdicao}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch('http://localhost:3003/turmas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      const resultado = await res.json();

      if (!res.ok) {
        throw new Error(resultado.message || 'Erro ao processar requisição');
      }

      setToast({ 
        mensagem: idTurmaEdicao ? 'Turma atualizada com sucesso!' : 'Turma gravada com sucesso!', 
        tipo: 'sucesso' 
      });
      
      limparFormulario();
      await carregarDados();
    } catch (error: any) {
      setToast({ mensagem: error.message, tipo: 'erro' });
    }
  };

  const handlePrepararEdicao = (turma: TurmaResponse) => {
    setIdTurmaEdicao(turma.idTurma);
    setIdCurso(String(turma.idCurso));
    setTitulo(turma.titulo);
    setDescricao(turma.descricao || '');
    setVagas(String(turma.vagas));
    setStatus(turma.status);
    setDataInicio(turma.dataInicio.split('T')[0]);
    setDataFim(turma.dataFim.split('T')[0]);
  };

  const handleExcluirTurma = async (id: number) => {
    if (!confirm('Deseja realmente excluir esta turma?')) return;
    try {
      const res = await fetch(`http://localhost:3003/turmas/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const resultado = await res.json();
        throw new Error(resultado.message || 'Erro ao excluir turma');
      }
      setToast({ mensagem: 'Turma removida com sucesso!', tipo: 'sucesso' });
      await carregarDados();
    } catch (error: any) {
      setToast({ mensagem: error.message, tipo: 'erro' });
    }
  };

  const handleEncerrarTurma = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:3003/turmas/encerrar/${id}`, { method: 'POST' });
      if (!res.ok) {
        const resultado = await res.json();
        throw new Error(resultado.message || 'Erro ao encerrar turma');
      }
      setToast({ mensagem: 'Turma encerrada com sucesso!', tipo: 'sucesso' });
      await carregarDados();
    } catch (error: any) {
      setToast({ mensagem: error.message, tipo: 'erro' });
    }
  };

  const getNomeCurso = (idCurso: number) => {
    const curso = cursos.find(c => c.idCurso === idCurso);
    return curso ? curso.titulo : `Curso ID: ${idCurso}`;
  };

  if (loading) {
    return <div className="gt-loading"><div className="gt-spinner"></div><p>Carregando gerenciador...</p></div>;
  }

  return (
    <div className="gt-container">
      <header className="gt-header">
        <h1 className="gt-main-title">
          Gerenciar <span className="gt-title-highlight">Turmas</span>
        </h1>
        <div className="gt-title-divider"></div>
      </header>

      <div className="gt-layout-grid">
        <section className="gt-card-form">
          <h2 className="gt-form-title">
            <FontAwesomeIcon icon={idTurmaEdicao ? faEdit : faPlus} className="gt-icon-spacing" />
            {idTurmaEdicao ? 'Editar Turma' : 'Nova Turma'}
          </h2>
          
          <form onSubmit={handleSalvarTurma} className="gt-form">
            <div className="gt-input-group">
              <label className="gt-label">Curso Vinculado *</label>
              <select value={idCurso} onChange={e => setIdCurso(e.target.value)} required className="gt-select">
                <option value="">Selecione o curso correspondente...</option>
                {cursos.map(c => (
                  <option key={c.idCurso} value={c.idCurso}>{c.titulo}</option>
                ))}
              </select>
            </div>

            <div className="gt-input-group">
              <label className="gt-label">Título da Turma *</label>
              <input type="text" placeholder="Ex: Turma Noturna - Inovação" value={titulo} onChange={e => setTitulo(e.target.value)} required className="gt-input" />
            </div>

            <div className="gt-input-group">
              <label className="gt-label">Descrição das Aulas</label>
              <textarea placeholder="Ex: Aulas ao vivo e mentorias semanais..." value={descricao} onChange={e => setDescricao(e.target.value)} className="gt-textarea" />
            </div>

            <div className="gt-form-row-double">
              <div className="gt-input-group">
                <label className="gt-label">Vagas Totais *</label>
                <input type="number" min="1" placeholder="30" value={vagas} onChange={e => setVagas(e.target.value)} required className="gt-input" />
              </div>

              <div className="gt-input-group">
                <label className="gt-label">Status *</label>
                <select value={status} onChange={e => setStatus(e.target.value)} required className="gt-select">
                  <option value="disponivel">Disponível</option>
                  <option value="encerrado">Encerrado</option>
                </select>
              </div>
            </div>

            <div className="gt-form-row-double">
              <div className="gt-input-group">
                <label className="gt-label">Data de Início *</label>
                <input type="date" value={dataInicio} onChange={e => setDataInicio(e.target.value)} required className="gt-input" />
              </div>

              <div className="gt-input-group">
                <label className="gt-label">Data de Término *</label>
                <input type="date" value={dataFim} onChange={e => setDataFim(e.target.value)} required className="gt-input" />
              </div>
            </div>

            <div className="gt-form-actions">
              <button type="submit" className="gt-btn gt-btn-save">
                <FontAwesomeIcon icon={faSave} className="gt-icon-spacing" />
                {idTurmaEdicao ? 'Atualizar' : 'Gravar'}
              </button>
              {idTurmaEdicao && (
                <button type="button" onClick={limparFormulario} className="gt-btn gt-btn-cancel">
                  <FontAwesomeIcon icon={faUndo} className="gt-icon-spacing" />
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="gt-card-list">
          <h2 className="gt-list-title">
            <FontAwesomeIcon icon={faGraduationCap} className="gt-icon-spacing" />
            Turmas Ativas e Encerradas
          </h2>

          {turmas.length === 0 ? (
            <p className="gt-empty-msg">Nenhuma turma cadastrada no sistema.</p>
          ) : (
            <div className="gt-table-responsive">
              <table className="gt-table">
                <thead>
                  <tr>
                    <th>Turma / Curso</th>
                    <th>Planejamento</th>
                    <th>Vagas</th>
                    <th>Status</th>
                    <th className="gt-text-center">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {turmas.map(t => {
                    const deStatusFechado = t.status === 'encerrado';
                    return (
                      <tr key={t.idTurma} className={deStatusFechado ? 'gt-row-closed' : ''}>
                        <td>
                          <div className="gt-table-turma-title">{t.titulo}</div>
                          <div className="gt-table-curso-sub">{getNomeCurso(t.idCurso)}</div>
                        </td>
                        <td>
                          <div className="gt-table-date-text">
                            <FontAwesomeIcon icon={faCalendarAlt} className="gt-sub-icon" />
                            {new Date(t.dataInicio).toLocaleDateString('pt-BR')} até {new Date(t.dataFim).toLocaleDateString('pt-BR')}
                          </div>
                        </td>
                        <td>
                          <div className="gt-table-vagas-text">
                            <FontAwesomeIcon icon={faUsers} className="gt-sub-icon" />
                            {t.vagas} vagas
                          </div>
                        </td>
                        <td>
                          <span className={`gt-status-badge badge-${t.status}`}>
                            {t.status === 'disponivel' ? 'Disponível' : 'Encerrado'}
                          </span>
                        </td>
                        <td className="gt-text-center">
                          <div className="gt-action-buttons-group">
                            <button title="Editar dados" onClick={() => handlePrepararEdicao(t)} className="gt-action-btn btn-gt-edit">
                              <FontAwesomeIcon icon={faEdit} />
                            </button>
                            
                            {!deStatusFechado && (
                              <button title="Encerrar Turma" onClick={() => handleEncerrarTurma(t.idTurma)} className="gt-action-btn btn-gt-close">
                                <FontAwesomeIcon icon={faBan} />
                              </button>
                            )}

                            <button title="Excluir Turma" onClick={() => handleExcluirTurma(t.idTurma)} className="gt-action-btn btn-gt-delete">
                              <FontAwesomeIcon icon={faTrashAlt} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            
          )}
        </section>
      </div>

      {toast && (
        <Toast 
          mensagem={toast.mensagem} 
          tipo={toast.tipo} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}