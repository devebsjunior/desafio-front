import { useState, useEffect } from 'react';
import './Home.css';
import { cursoService } from '../../services/curso.service';
import { useNavigate } from 'react-router-dom';
import { faLightbulb, faLaptopCode, faBullseye, faBriefcase, faSeedling, faBookOpen, faCalendarAlt, faUsers, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { CursoResponse } from '../../types/curso.types';

const TEMAS_DISPONIVEIS = ['inovação', 'tecnologia', 'marketing', 'empreendedorismo', 'agro'];

export function Home() {
	const [cursos, setCursos] = useState<CursoResponse[]>([]);
	const [loading, setLoading] = useState(true);
	const [buscaTitulo, setBuscaTitulo] = useState('');
	const [temasSelecionados, setTemasSelecionados] = useState<string[]>([]);
	const navigate = useNavigate();

	useEffect(() => {
		async function carregarDados() {
			try {
				const [dadosCursos, dadosTurmas] = await Promise.all([
					cursoService.listarTodos(),
					fetch('http://localhost:3003/turmas').then(res => res.json())
				]);

				const cursosComTurmas = dadosCursos.map((curso: CursoResponse) => ({
					...curso,
					turmas: dadosTurmas.filter((turma: any) => turma.idCurso === curso.idCurso)
				}));

				setCursos(cursosComTurmas);
			} catch (error) {
				console.error('Erro ao carregar dados do back-end:', error);
			} finally {
				setLoading(false);
			}
		}
		carregarDados();
	}, []);

	const handleTemaChange = (tema: string) => {
		setTemasSelecionados(prev =>
			prev.includes(tema) ? prev.filter(t => t !== tema) : [...prev, tema]
		);
	};

	const normalizarTexto = (texto: string) => {
		return texto
			.toLowerCase()
			.normalize("NFD")
			.replace(/[\u0300-\u036f]/g, "")
			.trim();
	};

	const cursosFiltrados = cursos.filter(curso => {
		const atendeBusca = curso.titulo.toLowerCase().includes(buscaTitulo.toLowerCase());
		if (temasSelecionados.length === 0) {
			return atendeBusca;
		}
		const filtrosNormalizados = temasSelecionados.map(t => normalizarTexto(t));
		const atendeTemas = curso.temas.some(temaCurso =>
			filtrosNormalizados.includes(normalizarTexto(temaCurso))
		);
		return atendeBusca && atendeTemas;
	});

	const handleMatricularClick = (cursoId: number, turmaId: number) => {
		navigate(`/matricular/${cursoId}/${turmaId}`);
	};

	const getThemeIcon = (tema: string) => {
		switch (tema.toLowerCase()) {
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
		return new Date(dataString).toLocaleDateString('pt-BR');
	};

	if (loading) {
		return (
			<div className="dot-loading-container">
				<div className="dot-spinner"></div>
				<p>Carregando catálogo de cursos...</p>
			</div>
		);
	}

	return (
		<div className="dot-home-container">
			<header className="dot-page-header">
				<h1 className="dot-main-title">
					Cursos <span className="dot-title-highlight">Disponíveis</span>
				</h1>
				<div className="dot-title-divider"></div>
			</header>

			<div className="dot-filter-bar">
				<div className="dot-search-box">
					<FontAwesomeIcon icon={faSearch} className="dot-search-icon" />
					<input
						type="text"
						placeholder="Pesquisar por título do curso..."
						value={buscaTitulo}
						onChange={(e) => setBuscaTitulo(e.target.value)}
						className="dot-search-input"
					/>
				</div>

				<div className="dot-themes-group">
					<span className="dot-filter-label">Filtrar por:</span>
					{TEMAS_DISPONIVEIS.map(tema => (
						<label key={tema} className="dot-checkbox-label">
							<input
								type="checkbox"
								value={tema}
								checked={temasSelecionados.includes(tema)}
								onChange={() => handleTemaChange(tema)}
								className="dot-custom-checkbox"
							/>
							<span className="dot-checkbox-text">
								{tema.charAt(0).toUpperCase() + tema.slice(1)}
							</span>
						</label>
					))}
				</div>
			</div>

			{cursosFiltrados.length > 0 ? (
				<div className="dot-courses-grid">
					{cursosFiltrados.map(curso => (
						<div key={curso.idCurso} className="dot-course-card">

							<div className="dot-course-image-wrapper">
								{curso.imagemUrl ? (
									<img src={curso.imagemUrl} alt={curso.titulo} className="dot-course-img" />
								) : (
									<div className="dot-course-img-fallback">
										<FontAwesomeIcon icon={faBookOpen} size="2x" color="#a3e635" />
									</div>
								)}
							</div>

							<div className="dot-course-content">
								<div className="dot-course-header-row">
									<h2 className="dot-course-title">{curso.titulo}</h2>
									<div className="dot-badges-stack">
										{curso.temas.map(t => (
											<span key={t} className={`dot-badge badge-${t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>
												<FontAwesomeIcon icon={getThemeIcon(t)} className="dot-badge-icon" />
												{t.toUpperCase()}
											</span>
										))}
									</div>
								</div>

								{curso.descricao && <p className="dot-course-description">{curso.descricao}</p>}

								<div className="dot-classes-section">
									<h3 className="dot-classes-subtitle">Turmas para este curso:</h3>

									{!curso.turmas || curso.turmas.length === 0 ? (
										<p className="dot-no-classes-msg">Breve novas turmas para este curso.</p>
									) : (
										<div className="dot-classes-stack">
											{curso.turmas.map(turma => {
												const isEncerrada = turma.status === 'encerrado';
												return (
													<div key={turma.idTurma} className={`dot-turma-row ${isEncerrada ? 'is-closed' : ''}`}>
														<div className="dot-turma-data">
															<h4 className="dot-turma-title">{turma.titulo}</h4>
															<div className="dot-turma-meta">
																<span className="dot-meta-item">
																	<FontAwesomeIcon icon={faCalendarAlt} className="dot-meta-icon" />
																	{formatarData(turma.dataInicio)} - {formatarData(turma.dataFim)}
																</span>
																<span className="dot-meta-item">
																	<FontAwesomeIcon icon={faUsers} className="dot-meta-icon" />
																	{turma.vagas} vagas
																</span>
															</div>
														</div>

														<button
															className={`dot-enroll-btn ${isEncerrada ? 'btn-dot-disabled' : 'btn-dot-active'}`}
															disabled={isEncerrada}
															onClick={() => handleMatricularClick(curso.idCurso, turma.idTurma)}
														>
															{isEncerrada ? 'Encerrado' : 'Matricular'}
														</button>
													</div>
												);
											})}
										</div>
									)}
								</div>
							</div>

						</div>
					))}
				</div>
			) : (
				<div className="dot-empty-state">
					<p>Nenhum curso corresponde aos critérios de busca selecionados.</p>
				</div>
			)}
		</div>
	);
}