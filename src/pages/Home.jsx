/*
 * ============================================================
 * Home.jsx — Página Inicial: Conceito do Dia
 * ============================================================
 * A Home é a primeira tela que o usuário vê.
 * Seu objetivo: criar uma experiência envolvente e "viciante"
 * que faça o usuário querer explorar mais conceitos.
 *
 * Estratégia de design:
 * - Card grande e centralizado = foco total no conteúdo
 * - Cor de destaque muda conforme a categoria (identidade visual)
 * - Transição animada entre conceitos = sensação de fluidez
 * - Dots de progresso = gamificação sutil (ver quantos faltam)
 * - Preview do exemplo = gancho para abrir o detalhe completo
 *
 * Props:
 * - isFavorito:      função (id) → boolean
 * - onToggleFavorito: função (id) → void
 * ============================================================
 */

import { useState, useCallback } from 'react';
import styles from './Home.module.css';
import { conceitos, getConceitoDoDia, getCategoriaColor } from '../data/conceitos';
import BotaoSalvar from '../components/BotaoSalvar';
import CategoriaTag from '../components/CategoriaTag';
import DetalheConceito from '../components/DetalheConceito';

export default function Home({ isFavorito, onToggleFavorito }) {

  /*
   * Inicializa no "Conceito do Dia".
   * getConceitoDoDia() calcula o conceito baseado na data de hoje,
   * então o índice inicial sempre aponta para esse conceito.
   *
   * findIndex retorna a posição no array onde o id bate.
   */
  const conceitoDoDia = getConceitoDoDia(conceitos);
  const indiceInicial = conceitos.findIndex(c => c.id === conceitoDoDia.id);

  const [indiceAtual,       setIndiceAtual]       = useState(indiceInicial);
  const [conceitoDetalhe,   setConceitoDetalhe]   = useState(null);
  const [animacao,          setAnimacao]          = useState('');   // '' | 'saindo' | 'entrando'
  const [girando,           setGirando]           = useState(false); // Estado do ícone do botão próximo

  // Conceito atualmente exibido
  const conceito   = conceitos[indiceAtual];
  const corCategoria = getCategoriaColor(conceito.categoria);
  const ehConceitoDoDia = conceito.id === conceitoDoDia.id;

  /*
   * Função de troca de conceito com animação de transição.
   *
   * Sequência:
   * 1. Inicia animação de "saída" (card sobe e desaparece) — 200ms
   * 2. Muda o índice para o próximo conceito
   * 3. Inicia animação de "entrada" (card sobe do baixo) — 380ms
   * 4. Remove a classe de animação
   *
   * useCallback memoriza a função para não recriá-la em cada render.
   * Dependências vazias = a função nunca muda.
   */
  const irParaProximo = useCallback(() => {
    if (animacao) return; // Ignora se já está animando

    setGirando(true);
    setAnimacao('saindo');

    setTimeout(() => {
      // Avança para o próximo (% garante que volta ao início)
      setIndiceAtual(prev => (prev + 1) % conceitos.length);
      setAnimacao('entrando');

      setTimeout(() => {
        setAnimacao('');
        setGirando(false);
      }, 400);
    }, 180);
  }, [animacao]);

  /*
   * Navega diretamente para um conceito específico ao clicar no dot.
   * Só troca se for um índice diferente.
   */
  function irParaIndice(novoIndice) {
    if (novoIndice === indiceAtual || animacao) return;

    const direcao = novoIndice > indiceAtual ? 'saindo' : 'saindo';
    setAnimacao(direcao);

    setTimeout(() => {
      setIndiceAtual(novoIndice);
      setAnimacao('entrando');
      setTimeout(() => setAnimacao(''), 400);
    }, 180);
  }

  // Formata a data de hoje em português (ex: "segunda-feira, 15 de junho")
  const dataHoje = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className={styles.pagina}>

      {/* ===== CABEÇALHO ===== */}
      <header className={styles.cabecalho}>
        <div className={styles.logo}>
          {/* Ícone SVG minimalista representando a mente/cérebro */}
          <svg className={styles.logoIcone} width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M7 11c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="11" cy="11" r="1.5" fill="currentColor"/>
          </svg>
          <span className={styles.logoTexto}>Manual da Mente</span>
        </div>
        <p className={styles.dataHoje}>{dataHoje}</p>
      </header>

      {/* ===== LABEL "CONCEITO DO DIA" ===== */}
      {/*
       * Este label muda baseado no conceito atual:
       * - Se é o conceito do dia → mostra dot pulsante + "Conceito do dia"
       * - Se é outro conceito → mostra a posição atual
       */}
      <div className={styles.labelTipo}>
        {ehConceitoDoDia ? (
          <>
            <span className={styles.dotVivo} aria-hidden="true" />
            <span>Conceito do dia</span>
          </>
        ) : (
          <span className={styles.labelContador}>
            {indiceAtual + 1} de {conceitos.length}
          </span>
        )}
      </div>

      {/* ===== CARD PRINCIPAL ===== */}
      {/*
       * Classes dinâmicas para a animação de transição.
       * animacao === 'saindo'   → aplica .cardSaindo (sobe e some)
       * animacao === 'entrando' → aplica .cardEntrando (vem de baixo)
       */}
      <div
        className={[
          styles.card,
          animacao === 'saindo'   ? styles.cardSaindo   : '',
          animacao === 'entrando' ? styles.cardEntrando : '',
        ].filter(Boolean).join(' ')}
        style={{ '--cat-color': corCategoria }}
        onClick={() => setConceitoDetalhe(conceito)}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && setConceitoDetalhe(conceito)}
        aria-label={`Abrir detalhes: ${conceito.titulo}`}
      >
        {/* Linha de cor no topo — muda com a categoria */}
        <div className={styles.cardLinhaTop} aria-hidden="true" />

        <div className={styles.cardCorpo}>
          {/* Topo do card: emoji + botão salvar */}
          <div className={styles.cardTopo}>
            <span className={styles.cardEmoji} aria-hidden="true">
              {conceito.emoji}
            </span>
            <BotaoSalvar
              salvo={isFavorito(conceito.id)}
              onToggle={() => onToggleFavorito(conceito.id)}
              variant="default"
            />
          </div>

          {/* Badge de categoria */}
          <CategoriaTag categoria={conceito.categoria} size="sm" />

          {/* Título e descrição */}
          <h1 className={styles.cardTitulo}>{conceito.titulo}</h1>
          <p className={styles.cardDescricao}>{conceito.descricao}</p>

          {/* Preview do exemplo — "gancho" para abrir o detalhe */}
          <div className={styles.previewExemplo}>
            <div className={styles.previewLabel}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
                <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M5.5 3.5v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                <circle cx="5.5" cy="8" r="0.6" fill="currentColor"/>
              </svg>
              Exemplo
            </div>
            <p className={styles.previewTexto}>{conceito.exemplo}</p>
          </div>

          {/* Botão interno: chama a ação de abrir o detalhe completo */}
          <button
            className={styles.btnVerDetalhes}
            onClick={e => { e.stopPropagation(); setConceitoDetalhe(conceito); }}
            aria-label="Ver detalhes completos do conceito"
          >
            Ver aplicação completa
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 11L11 3M4.5 3H11v6.5"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Brilho decorativo no canto inferior direito */}
        <div className={styles.brilho} aria-hidden="true" />
      </div>

      {/* ===== BOTÃO PRÓXIMO CONCEITO ===== */}
      <button
        className={`${styles.btnProximo} ${girando ? styles.btnGirando : ''}`}
        onClick={irParaProximo}
        aria-label="Ver próximo conceito"
        disabled={!!animacao}
      >
        {/* Ícone de seta circular (reload) */}
        <svg
          className={`${styles.iconeProximo} ${girando ? styles.iconeGirando : ''}`}
          width="16" height="16" viewBox="0 0 16 16" fill="none"
          aria-hidden="true"
        >
          <path d="M13.5 8A5.5 5.5 0 012.5 8 5.5 5.5 0 0111 3.2l2-.7"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M13 1.5l.5 2-2 .5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Próximo conceito
      </button>

      {/* ===== DOTS DE PROGRESSO ===== */}
      {/*
       * Indicam quantos conceitos existem e qual está ativo.
       * Clicáveis: permitem navegar diretamente para um conceito.
       * O dot ativo é mais largo (pill shape) e com a cor do acento.
       */}
      <div className={styles.dots} role="tablist" aria-label="Navegar entre conceitos">
        {conceitos.map((c, i) => (
          <button
            key={c.id}
            className={`${styles.dot} ${i === indiceAtual ? styles.dotAtivo : ''}`}
            onClick={() => irParaIndice(i)}
            role="tab"
            aria-selected={i === indiceAtual}
            aria-label={`Conceito ${i + 1}: ${c.titulo}`}
            title={c.titulo}
          />
        ))}
      </div>

      {/* ===== MODAL DE DETALHE ===== */}
      {/*
       * Renderização condicional: só monta o componente quando
       * conceitoDetalhe não é null. Quando fecha, define como null
       * e o componente é desmontado (o useEffect de cleanup roda).
       */}
      {conceitoDetalhe && (
        <DetalheConceito
          conceito={conceitoDetalhe}
          onFechar={() => setConceitoDetalhe(null)}
          isFavorito={isFavorito(conceitoDetalhe.id)}
          onToggleFavorito={onToggleFavorito}
        />
      )}
    </div>
  );
}
