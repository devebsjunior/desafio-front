import React, { useState, useEffect } from 'react';
import './PainelMatricula.css';
import { Toast } from '../../components/Toast/Toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faLaptopCode, faBullseye, faBriefcase, faSeedling, faBookOpen, faCalendarAlt, faClock, faArrowLeft, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

interface PainelMatriculaProps {
  idCurso: string;
  idTurma: string;
  onVoltar: () => void;
  onConfirmarMatricula: (usuarioId: string) => void;
}

interface UsuarioLista {
  idUsuario: number;
  nome: string;
  email: string;
}

interface TurmaDetalhe {
  idTurma: number;
  titulo: string;
  dataInicio: string;
  dataFim: string;
  vagas: number;
  status: string;
}

interface CursoDetalhe {
  idCurso: number;
  titulo: string;
  temas: string[];
}

export function PainelMatricula({ idCurso, idTurma, onVoltar, onConfirmarMatricula }: PainelMatriculaProps) {
  const [usuarios, setUsuarios] = useState<UsuarioLista[]>([]);
  const [curso, setCurso] = useState<CursoDetalhe | null>(null);
  const [turma, setTurma] = useState<TurmaDetalhe | null>(null);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState('');
  const [toast, setToast] = useState<{ mensagem: string; tipo: 'sucesso' | 'erro' } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarDadosMatricula() {
      try {
        setLoading(true);
        const [resUsers, resCurso, resTurma] = await Promise.all([
          fetch('http://localhost:3003/usuarios').then(res => res.json()),
          fetch(`http://localhost:3003/cursos/${idCurso}`).then(res => res.json()),
          fetch(`http://localhost:3003/turmas/${idTurma}`).then(res => res.json())
        ]);
        setUsuarios(resUsers);
        setCurso(resCurso);
        setTurma(resTurma);
      } catch (error) {
        console.error('Erro ao buscar dados para matrícula:', error);
        setToast({ mensagem: 'Erro ao conectar com o servidor para buscar informações.', tipo: 'erro' });
      } finally {
        setLoading(false);
      }
    }
    carregarDadosMatricula();
  }, [idCurso, idTurma]);

  const getThemeIcon = (tema: string) => {
    switch (tema?.toLowerCase()) {
      case 'inovação':
      case 'inovacao': return faLightbulb;
      case 'tecnologia': return faLaptopCode;
      case 'marketing': return faBullseye;
      case 'empreendedorismo': return faBriefcase;
      case 'agro': return faSeedling;
      default: return faBookOpen;
    }
  };

  const formatarData = (dataString: string) => {
    if (!dataString) return '';
    return new Date(dataString).toLocaleDateString('pt-BR');
  };

  const handleConfirm = async () => {
    setToast(null);

    if (!usuarioSelecionado) {
      setToast({ mensagem: 'Selecione um usuário para prosseguir.', tipo: 'erro' });
      return;
    }

    try {
      const response = await fetch('http://localhost:3003/matriculas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idUsuario: Number(usuarioSelecionado),
          idTurma: Number(idTurma)
        })
      });

      const resultado = await response.json();
      if (!response.ok) {
        throw new Error(resultado.message || 'Erro ao efetivar matrícula');
      }
      setToast({ mensagem: 'Matrícula realizada com sucesso!', tipo: 'sucesso' });
      setTimeout(() => {
        onConfirmarMatricula(usuarioSelecionado);
      }, 1500);
    } catch (error: any) {
      setToast({ mensagem: error.message, tipo: 'erro' });
    }
  };

  if (loading) {
    return <div className="pm-loading"><div className="pm-spinner"></div><p>Carregando informações da matrícula...</p></div>;
  }

  const cursoTema = curso?.temas?.[0] || 'tecnologia';

  return (
    <div className="pm-container">
      <header className="pm-header">
        <h1 className="pm-main-title">
          Efetivar <span className="pm-title-highlight">Matrícula</span>
        </h1>
        <div className="pm-title-divider"></div>
      </header>

      <div className="pm-grid">
        <div className="pm-resumo-card">
          <div className="pm-summary-header">
            <span className={`pm-course-badge badge-${cursoTema.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>
              <FontAwesomeIcon icon={getThemeIcon(cursoTema)} className="pm-badge-icon" />
              {cursoTema.toUpperCase()}
            </span>
            <h3>{curso?.titulo}</h3>
          </div>

          <div className="pm-summary-details">
            <h4 className="pm-details-subtitle">Informações da Turma</h4>
            <div className="pm-detail-item">
              <div className="pm-detail-icon">
                <FontAwesomeIcon icon={faBookOpen} />
              </div>
              <div>
                <span className="pm-detail-label">Identificação</span>
                <span className="pm-detail-value">{turma?.titulo}</span>
              </div>
            </div>

            <div className="pm-detail-item">
              <div className="pm-detail-icon">
                <FontAwesomeIcon icon={faCalendarAlt} />
              </div>
              <div>
                <span className="pm-detail-label">Período Letivo</span>
                <span className="pm-detail-value">
                  {formatarData(turma?.dataInicio || '')} até {formatarData(turma?.dataFim || '')}
                </span>
              </div>
            </div>

            <div className="pm-detail-item">
              <div className="pm-detail-icon">
                <FontAwesomeIcon icon={faClock} />
              </div>
              <div>
                <span className="pm-detail-label">Status da Turma</span>
                <span className={`pm-status-pill badge-${turma?.status}`}>
                  {turma?.status === 'disponivel' ? 'Disponível' : 'Encerrada'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pm-selecao-painel">
          <div className="pm-form-group">
            <label className="pm-form-label">Selecione o usuário existente *</label>
            <select
              className="pm-select-custom"
              value={usuarioSelecionado}
              onChange={(e) => setUsuarioSelecionado(e.target.value)}
            >
              <option value="">-- Escolha um aluno cadastrado --</option>
              {usuarios.map(user => (
                <option key={user.idUsuario} value={user.idUsuario}>
                  {user.nome} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <div className="pm-acoes-botoes">
            <button className="pm-btn pm-btn-secondary" onClick={onVoltar}>
              <FontAwesomeIcon icon={faArrowLeft} style={{ marginRight: '8px' }} />
              Voltar
            </button>
            <button className="pm-btn pm-btn-primary" onClick={handleConfirm}>
              <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: '8px' }} />
              Confirmar Matrícula
            </button>
          </div>
        </div>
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