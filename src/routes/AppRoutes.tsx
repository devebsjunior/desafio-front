import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Home } from '../pages/Home/Home';
import './AppRoutes.css';
import logoDotgroup from '/logo.svg';
import { PainelMatricula } from '../pages/PainelMatricula/PainelMatricula';
import { useParams, useNavigate } from 'react-router-dom';
import { Toast } from '../components/Toast/Toast';
import { MinhasMatriculas } from '../pages/MinhasMatriculas/MinhasMatriculas';
import { GerenciarCurso } from '../pages/GerenciarCurso/GerenciarCurso';
import { CadastroUsuario } from '../pages/CadastroUsuario/CadastroUsuario';
import { GerenciarTurmas } from '../pages/GerenciarTurmas/GerenciarTurmas';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <header className="header-nav">
        <div className="header-logo">
          <Link to="/" className="logo-link">
            <img src={logoDotgroup} alt="Logo Dotgroup" className="logo-img" />
            <span className="logo-text">Dotgroup Cursos</span>
          </Link>
        </div>
        <nav className="nav-links">
          <Link to="/" className="nav-link">Cursos Disponíveis</Link>
          <Link to="/cadastro-usuario" className="nav-link">Cadastrar Usuário</Link>
          <Link to="/consultar-matriculas" className="nav-link">Minhas Matrículas</Link>
          <Link to="/cadastrar-curso" className="nav-link">Gerenciar Cursos</Link>
          <Link to="/gerenciar-turmas" className="nav-link">Gerenciar Turmas</Link>
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro-usuario" element={<CadastroUsuario />} />
          <Route path="/matricular/:cursoId/:turmaId" element={<PainelMatriculaWrapper />} />
          <Route path="/consultar-matriculas" element={<MinhasMatriculas />} />
          <Route path="/cadastrar-curso" element={<GerenciarCurso />} />
          <Route path="/editar-curso/:id" element={<GerenciarCurso />} />
          <Route path="/gerenciar-turmas" element={<GerenciarTurmas />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

function PainelMatriculaWrapper() {
  const { cursoId, turmaId } = useParams<{ cursoId: string; turmaId: string }>();
  const navigate = useNavigate();
  const [toast, setToast] = useState<{ mensagem: string; tipo: 'sucesso' | 'erro' } | null>(null);

  return (
    <div style={{ position: 'relative', minHeight: '100%' }}>
      <PainelMatricula
        idCurso={cursoId || ''}
        idTurma={turmaId || ''}
        onVoltar={() => navigate(-1)}
        onConfirmarMatricula={(usuarioId) => {
          setToast({
            mensagem: `Matrícula efetuada com sucesso! Aluno vinculado ao código: ${usuarioId}`,
            tipo: 'sucesso'
          });
          setTimeout(() => {
            navigate('/consultar-matriculas');
          }, 2000);
        }}
      />

      {toast && (
        <Toast
          mensagem={toast.mensagem}
          tipo={toast.tipo}
          onClose={() => setToast(null)}
          duracao={3000}
        />
      )}
    </div>
  );
}