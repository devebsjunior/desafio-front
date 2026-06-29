import { useEffect, useState } from 'react';
import './MinhasMatriculas.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faLaptopCode, faBullseye, faBriefcase, faSeedling, faBookOpen, faCalendarAlt, faUserGraduate, faSearch } from '@fortawesome/free-solid-svg-icons';

const getThemeIcon = (tema: string) => {
	switch (tema?.toLowerCase()) {
		case 'inovação': return faLightbulb;
		case 'tecnologia': return faLaptopCode;
		case 'marketing': return faBullseye;
		case 'empreendedorismo': return faBriefcase;
		case 'agro': return faSeedling;
		default: return faBookOpen;
	}
};

export function MinhasMatriculas() {

	const [usuarioSelecionado, setUsuarioSelecionado] = useState('');
	const [usuarios, setUsuarios] = useState([]);
	const [matriculas, setMatriculas] = useState([]);

	useEffect(() => {
		async function carregarDados() {
			try {
				const [resUsers, resMatriculas] = await Promise.all([
					fetch("http://localhost:3003/usuarios").then(res => res.json()),
					fetch("http://localhost:3003/matriculas").then(res => res.json())
				]);
				setUsuarios(resUsers);
				setMatriculas(resMatriculas);
			} catch (error) {
				console.error(error);
			}
		}
		carregarDados();
	}, []);

	const matriculasDoUsuario = matriculas.filter(
		(m: any) => m.usuario?.idUsuario === Number(usuarioSelecionado)
	);

	const dadosInscricoes = matriculasDoUsuario.map((m: any) => ({
		id: m.id,
		cursoTitulo: `Curso ID ${m.turma?.idCurso}`,
		cursoTema: 'tecnologia',
		turmaNome: m.turma?.titulo || 'Turma não encontrada',
		dataInicio: m.turma?.dataInicio || '-',
		dataFim: m.turma?.dataFim || '-'
	}));

	const formatarData = (data: string) => {
		if (!data) return '-';
		return new Date(data).toLocaleDateString('pt-BR');
	};

	return (
		<div className="matriculas-list-container">
			<h1 className="matriculas-list-title">
				Minhas <span className="title-highlight">Matrículas</span>
			</h1>

			<div className="user-filter-panel">
				<label htmlFor="aluno-select" className="filter-label">
					<FontAwesomeIcon icon={faSearch} style={{ marginRight: '8px', color: '#718096' }} />
					Selecione o aluno para consultar as inscrições:
				</label>

				<select
					id="aluno-select"
					value={usuarioSelecionado}
					onChange={(e) => setUsuarioSelecionado(e.target.value)}
					className="select-aluno-custom"
				>
					<option value="">-- Escolha um aluno cadastrado --</option>

					{usuarios.map((u: any) => (
						<option key={u.idUsuario} value={u.idUsuario}>
							{u.nome} ({u.email})
						</option>
					))}

				</select>
			</div>

			{!usuarioSelecionado ? (
				<div className="state-info-box">
					<FontAwesomeIcon icon={faUserGraduate} className="state-icon" />
					<p>Selecione um aluno acima para visualizar seu histórico de cursos e turmas.</p>
				</div>
			) : dadosInscricoes.length > 0 ? (
				<div className="matriculas-grid-list">
					{dadosInscricoes.map(inscricao => (
						<div key={inscricao.id} className="inscricao-card">

							<div className="inscricao-header">
								<span className={`course-badge badge-${inscricao.cursoTema.toLowerCase()}`}>
									<FontAwesomeIcon icon={getThemeIcon(inscricao.cursoTema)} className="badge-icon" />
									{inscricao.cursoTema}
								</span>

								<h2 className="inscricao-course-title">
									{inscricao.cursoTitulo}
								</h2>
							</div>

							<div className="inscricao-body">
								<div className="inscricao-info-row">
									<FontAwesomeIcon icon={faBookOpen} className="row-icon" />
									<div>
										<span className="row-label">Turma Vinculada</span>
										<span className="row-value">{inscricao.turmaNome}</span>
									</div>
								</div>

								<div className="inscricao-info-row">
									<FontAwesomeIcon icon={faCalendarAlt} className="row-icon" />
									<div>
										<span className="row-label">Período de Realização</span>
										<span className="row-value">
											{formatarData(inscricao.dataInicio)} até {formatarData(inscricao.dataFim)}
										</span>
									</div>
								</div>
							</div>

						</div>
					))}
				</div>
			) : (
				<div className="state-info-box empty">
					<p>Nenhuma matrícula encontrada para este aluno até o momento.</p>
				</div>
			)}
		</div>
	);
}
