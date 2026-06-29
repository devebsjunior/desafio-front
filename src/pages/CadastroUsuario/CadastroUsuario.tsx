import React, { useState, useEffect } from 'react';
import './CadastroUsuario.css';
import { usuarioService } from '../../services/usuario.service';
import { Toast } from '../../components/Toast/Toast';
import { 
  faUserPlus, 
  faSave, 
  faUser, 
  faEnvelope, 
  faUsers, 
  faSearch 
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface FormErros {
  nome?: boolean;
  email?: boolean;
}

interface UsuarioLista {
  idUsuario?: number;
  id?: number;
  nome: string;
  email: string;
}

export function CadastroUsuario() {
  const [usuarios, setUsuarios] = useState<UsuarioLista[]>([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [busca, setBusca] = useState('');
  const [toast, setToast] = useState<{ mensagem: string; tipo: 'sucesso' | 'erro' } | null>(null);
  const [erros, setErros] = useState<FormErros>({});
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const carregarUsuarios = async () => {
    try {
      if (typeof usuarioService.listarTodos === 'function') {
        const dados = await usuarioService.listarTodos();
        setUsuarios(dados);
      } else {
        const res = await fetch('http://localhost:3003/usuarios');
        if (res.ok) {
          const dados = await res.json();
          setUsuarios(dados);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
    }
  };

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const validarNomeCampo = (valor: string): boolean => {
    const valido = valor.trim().length >= 10;
    setErros(prev => ({ ...prev, nome: !valido }));

    if (!valido && valor.trim().length > 0) {
      setToast({ mensagem: 'O nome deve ter pelo menos 10 caracteres.', tipo: 'erro' });
    }
    return valido;
  };

  const validarEmailCampo = (valor: string): boolean => {
    const valido = emailRegex.test(valor.trim());
    setErros(prev => ({ ...prev, email: !valido }));

    if (!valido && valor.trim().length > 0) {
      setToast({ mensagem: 'Insira um endereço de e-mail válido.', tipo: 'erro' });
    }
    return valido;
  };

  const formularioValido =
    nome.trim().length >= 10 &&
    !erros.nome &&
    emailRegex.test(email.trim()) &&
    !erros.email;

  const handleCadastrar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formularioValido) return;

    setToast(null);

    try {
      await usuarioService.criar({
        nome: nome.trim(),
        email: email.trim().toLowerCase()
      });

      setToast({ mensagem: 'Usuário cadastrado com sucesso no banco de dados!', tipo: 'sucesso' });
      setNome('');
      setEmail('');
      setErros({});
      carregarUsuarios();
    } catch (error: any) {
      console.error('Erro capturado na requisição:', error);
      const mensagemErro = error.response?.data?.message || 'Erro ao conectar com o servidor.';
      setToast({ mensagem: mensagemErro, tipo: 'erro' });
    }
  };

  const usuariosFiltrados = usuarios.filter(u => 
    u.nome.toLowerCase().includes(busca.toLowerCase()) || 
    u.email.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="cu-container">
      <header className="cu-header">
        <h1 className="cu-main-title">
          Gerenciar <span className="cu-title-highlight">Usuários</span>
        </h1>
        <div className="cu-title-divider"></div>
      </header>

      <div className="cu-layout-grid">
        <section className="cu-card-form">
          <h2 className="cu-section-title">
            <FontAwesomeIcon icon={faUserPlus} className="cu-icon-spacing" />
            Novo Registro
          </h2>

          <form onSubmit={handleCadastrar} className="cu-form">
            <div className="cu-input-group">
              <label htmlFor="nome" className="cu-label">
                <FontAwesomeIcon icon={faUser} style={{ marginRight: '6px', color: '#7cb342' }} />
                Nome Completo *
              </label>
              <input
                id="nome"
                type="text"
                className={`cu-input ${erros.nome ? 'cu-input-error' : ''}`}
                placeholder="Ex: Edson Junior da Silva"
                value={nome}
                onBlur={() => validarNomeCampo(nome)}
                onChange={(e) => {
                  setNome(e.target.value);
                  if (e.target.value.trim().length >= 10) {
                    setErros(prev => ({ ...prev, nome: false }));
                  }
                }}
                required
              />
            </div>

            <div className="cu-input-group">
              <label htmlFor="email" className="cu-label">
                <FontAwesomeIcon icon={faEnvelope} style={{ marginRight: '6px', color: '#7cb342' }} />
                E-mail Corporativo *
              </label>
              <input
                id="email"
                type="text"
                className={`cu-input ${erros.email ? 'cu-input-error' : ''}`}
                placeholder="nome@empresa.com"
                value={email}
                onBlur={() => validarEmailCampo(email)}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailRegex.test(e.target.value.trim())) {
                    setErros(prev => ({ ...prev, email: false }));
                  }
                }}
                required
              />
            </div>

            <button type="submit" className="cu-btn-submit" disabled={!formularioValido}>
              <FontAwesomeIcon icon={faSave} style={{ marginRight: '8px' }} />
              Cadastrar Usuário
            </button>
          </form>
        </section>

        <section className="cu-card-list">
          <div className="cu-list-header-row">
            <h2 className="cu-section-title green-title">
              <FontAwesomeIcon icon={faUsers} className="cu-icon-spacing" />
              Usuários Cadastrados
            </h2>
            
            <div className="cu-search-box">
              <FontAwesomeIcon icon={faSearch} className="cu-search-icon" />
              <input 
                type="text" 
                placeholder="Filtrar por nome ou e-mail..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                className="cu-search-input"
              />
            </div>
          </div>

          <div className="cu-table-responsive">
            <table className="cu-table">
              <thead>
                <tr>
                  <th>Nome Completo</th>
                  <th>E-mail</th>
                </tr>
              </thead>
              <tbody>
                {usuariosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="cu-empty-msg">
                      Nenhum usuário correspondente encontrado.
                    </td>
                  </tr>
                ) : (
                  usuariosFiltrados.map((u, index) => (
                    <tr key={u.idUsuario || u.id || index}>
                      <td><span className="cu-table-bold-name">{u.nome}</span></td>
                      <td><span className="cu-table-email-text">{u.email}</span></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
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