/*
 * ============================================================
 * Biblioteca.jsx — Página de Todos os Conceitos
 * ============================================================
 * A Biblioteca exibe todos os conceitos em uma lista filtrável.
 * É a "loja" do app — onde o usuário navega e descobre.
 *
 * Funcionalidades:
 * 1. Busca em tempo real — filtra enquanto o usuário digita
 * 2. Filtros por categoria — tabs horizontais com scroll
 * 3. Lista de cards — cada um abre um DetalheConceito
 * 4. Estado vazio — mensagem amigável quando não há resultados
 *
 * Técnicas React usadas:
 * - useMemo: recomputa a lista filtrada APENAS quando busca ou categoria mudam
 *   (evita recomputar a cada re-render desnecessário)
 * - useState: controla busca, categoria ativa e conceito selecionado
 *
 * Props:
 * - isFavorito:      função (id) → boolean
 * - onToggleFavorito: função (id) → void
 * ============================================================
 */

import { useState, useMemo } from 'react';
import styles from './Biblioteca.module.css';
import { conceitos, categorias } from '../data/conceitos';
import ConceitoCard from '../components/ConceitoCard';
import DetalheConceito from '../components/DetalheConceito';

export default function Biblioteca({ isFavorito, onToggleFavorito }) {

  // Estado do campo de busca — texto digitado pelo usuário
  const [busca, setBusca] = useState('');

  // Categoria selecionada no filtro — 'todos' = sem filtro
  const [categoriaAtiva, setCategoriaAtiva] = useState('todos');

  // Conceito selecionado para mostrar no bottom sheet
  const [conceitoSelecionado, setConceitoSelecionado] = useState(null);

  /*
   * useMemo — Filtragem eficiente da lista.
   *
   * Sem useMemo, a filtragem rodaria em CADA re-render do componente,
   * mesmo que busca e categoriaAtiva não tivessem mudado.
   *
   * Com useMemo, a filtragem só roda quando busca OU categoriaAtiva mudam.
   * Para 15 conceitos a diferença é imperceptível, mas é boa prática
   * e importa muito quando a lista é grande (centenas de itens).
   *
   * Como funciona o filtro:
   * 1. Se categoria !== 'todos', mantém só os da categoria certa
   * 2. Se há texto na busca, mantém só os que contêm o texto
   *    (busca em título, descrição e categoria)
   */
  const conceitosFiltrados = useMemo(() => {
    return conceitos.filter(conceito => {
      // Filtro por categoria
      const passaCategoria =
        categoriaAtiva === 'todos' || conceito.categoria === categoriaAtiva;

      // Filtro por busca (case-insensitive = ignora maiúsculas/minúsculas)
      const termoBusca = busca.toLowerCase().trim();
      const passaBusca =
        !termoBusca ||
        conceito.titulo.toLowerCase().includes(termoBusca) ||
        conceito.descricao.toLowerCase().includes(termoBusca) ||
        conceito.categoria.toLowerCase().includes(termoBusca);

      // O conceito passa SE passa nos DOIS filtros
      return passaCategoria && passaBusca;
    });
  }, [busca, categoriaAtiva]); // ← Só recomputa quando esses valores mudam

  // Limpa todos os filtros e busca
  function limparFiltros() {
    setBusca('');
    setCategoriaAtiva('todos');
  }

  return (
    <div className={styles.pagina}>

      {/* ===== CABEÇALHO ===== */}
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>Biblioteca</h1>
        <p className={styles.subtitulo}>
          {/*
           * Mostra quantos conceitos estão visíveis no filtro atual.
           * Feedback em tempo real sobre os resultados.
           */}
          {conceitosFiltrados.length === conceitos.length
            ? `${conceitos.length} conceitos`
            : `${conceitosFiltrados.length} de ${conceitos.length} conceitos`
          }
        </p>
      </header>

      {/* ===== CAMPO DE BUSCA ===== */}
      <div className={styles.buscaContainer}>
        {/* Ícone de lupa */}
        <svg className={styles.buscaIcone} width="15" height="15" viewBox="0 0 15 15"
             fill="none" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.4"/>
          <path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>

        <input
          type="search"
          className={styles.buscaInput}
          placeholder="Buscar conceito..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
          aria-label="Buscar conceitos na biblioteca"
          autoComplete="off"
          spellCheck="false"
        />

        {/* Botão limpar — só aparece quando há texto digitado */}
        {busca && (
          <button
            className={styles.buscaLimpar}
            onClick={() => setBusca('')}
            aria-label="Limpar busca"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M1 1l8 8M9 1L1 9"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* ===== FILTROS DE CATEGORIA ===== */}
      {/*
       * overflow-x: auto + scrollbar oculta = scroll horizontal
       * Permite ter mais categorias do que cabem na tela.
       * Comum em apps mobile (ver Spotify, YouTube).
       */}
      <div
        className={styles.filtros}
        role="group"
        aria-label="Filtrar por categoria"
      >
        {categorias.map(cat => (
          <button
            key={cat.id}
            className={`${styles.filtroBotao} ${categoriaAtiva === cat.id ? styles.filtroAtivo : ''}`}
            style={{ '--cat-c': cat.color }}
            onClick={() => setCategoriaAtiva(cat.id)}
            aria-pressed={categoriaAtiva === cat.id}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ===== LISTA DE CONCEITOS ===== */}
      {conceitosFiltrados.length === 0 ? (

        /* Estado vazio: nenhum resultado encontrado */
        <div className={styles.estadoVazio}>
          <div className={styles.vazioIcone}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M7 10h6M10 7v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <p className={styles.vazioTitulo}>Nada encontrado</p>
          <p className={styles.vazioTexto}>
            Nenhum conceito corresponde a
            {busca ? ` "${busca}"` : ' este filtro'}.
          </p>
          <button className={styles.vazioBotao} onClick={limparFiltros}>
            Limpar filtros
          </button>
        </div>

      ) : (

        /* Lista normal com os cards filtrados.
         * key={categoriaAtiva} força remontagem e re-dispara a animação cascata
         * ao trocar de categoria (busca não remonta para não interromper a digitação). */
        <div className={styles.lista} key={categoriaAtiva}>
          {conceitosFiltrados.map((conceito, indice) => (
            /*
             * O wrapper com animationDelay cria o efeito "cascata":
             * cada card aparece com um pequeno atraso em relação ao anterior.
             * indice * 40ms → card 0: 0ms, card 1: 40ms, card 2: 80ms...
             */
            <div
              key={conceito.id}
              className={styles.cardWrapper}
              style={{ animationDelay: `${indice * 40}ms` }}
            >
              <ConceitoCard
                conceito={conceito}
                onSelect={setConceitoSelecionado}
                isFavorito={isFavorito(conceito.id)}
                onToggleFavorito={onToggleFavorito}
              />
            </div>
          ))}
        </div>
      )}

      {/* ===== DETALHE (BOTTOM SHEET) ===== */}
      {conceitoSelecionado && (
        <DetalheConceito
          conceito={conceitoSelecionado}
          onFechar={() => setConceitoSelecionado(null)}
          isFavorito={isFavorito(conceitoSelecionado.id)}
          onToggleFavorito={onToggleFavorito}
        />
      )}
    </div>
  );
}
