/*
 * ============================================================
 * DetalheConceito.jsx — Bottom Sheet de Detalhes
 * ============================================================
 * Exibe todos os detalhes de um conceito em um "bottom sheet" —
 * um painel que desliza de baixo para cima, como no iOS/Android.
 *
 * Por que bottom sheet ao invés de uma página separada?
 * → Contexto: o usuário não "perde" onde estava (Home ou Biblioteca)
 * → Velocidade: animação de entrada é mais rápida que troca de página
 * → Padrão mobile: familiar para usuários de apps modernos
 *
 * Funcionalidades de acessibilidade incluídas:
 * - role="dialog" e aria-modal para leitores de tela
 * - Fechar com tecla Escape
 * - Bloqueio de scroll do body quando aberto
 * - Clicar no overlay escuro fecha o modal
 *
 * Props:
 * - conceito:         objeto — dados completos do conceito
 * - onFechar:         função — fecha o bottom sheet
 * - isFavorito:       boolean — se está nos favoritos
 * - onToggleFavorito: função — adiciona/remove favorito
 * ============================================================
 */

import { useEffect, useCallback } from 'react';
import styles from './DetalheConceito.module.css';
import CategoriaTag from './CategoriaTag';
import BotaoSalvar from './BotaoSalvar';
import { getCategoriaColor } from '../data/conceitos';

export default function DetalheConceito({ conceito, onFechar, isFavorito, onToggleFavorito }) {

  /*
   * Efeito 1: Bloquear o scroll do body.
   *
   * Quando o modal está aberto, não queremos que o usuário
   * role a página de fundo. Adicionamos overflow: hidden ao body.
   *
   * O return da função é o "cleanup" — executado quando o componente
   * é desmontado (quando o modal fecha). Ele restaura o scroll.
   */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []); // Array vazio = executa só na montagem/desmontagem

  /*
   * Efeito 2: Fechar com a tecla Escape.
   *
   * Boa prática de UX: usuários de teclado esperam poder fechar
   * modais com Escape. Adicionamos e removemos o listener.
   *
   * A dependência [onFechar] garante que o listener sempre
   * usa a versão mais atual da função.
   */
  useEffect(() => {
    function handleEscape(evento) {
      if (evento.key === 'Escape') onFechar();
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onFechar]);

  const corCategoria = getCategoriaColor(conceito.categoria);

  const compartilhar = useCallback(async () => {
    const texto = `"${conceito.titulo}" — ${conceito.descricao}\n\nVia Manual da Mente`;
    if (navigator.share) {
      try {
        await navigator.share({ title: conceito.titulo, text: texto });
      } catch {
        // usuário cancelou — sem ação
      }
    } else {
      await navigator.clipboard.writeText(texto);
    }
  }, [conceito]);

  return (
    /*
     * Overlay escuro — cobre a tela atrás do modal.
     * Clicar nele fecha o modal (UX padrão).
     */
    <div
      className={styles.overlay}
      onClick={onFechar}
      role="presentation"
    >
      {/*
       * O painel em si — stopPropagation evita que cliques dentro
       * do painel fechem o modal (o clique "vaza" para o overlay).
       */}
      <div
        className={styles.sheet}
        onClick={e => e.stopPropagation()}
        style={{ '--cat-color': corCategoria }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detalhe-titulo"
      >
        {/* Alça visual — indica que o painel pode ser fechado (padrão iOS) */}
        <div className={styles.alca} aria-hidden="true" />

        {/* ===== Cabeçalho ===== */}
        <div className={styles.cabecalho}>
          {/* Linha com botão fechar + botão compartilhar + botão salvar */}
          <div className={styles.acoes}>
            <button
              className={styles.btnFechar}
              onClick={onFechar}
              aria-label="Fechar detalhes"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 1l10 10M11 1L1 11"
                      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>

            <div className={styles.acoesDir}>
              <button
                className={styles.btnCompartilhar}
                onClick={compartilhar}
                aria-label="Compartilhar conceito"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="11" cy="2.5" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
                  <circle cx="11" cy="11.5" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
                  <circle cx="3" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.3"/>
                  <path d="M4.4 6.2l5.2-3M4.4 7.8l5.2 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
              </button>

              <BotaoSalvar
                salvo={isFavorito}
                onToggle={() => onToggleFavorito(conceito.id)}
                variant="default"
              />
            </div>
          </div>

          {/* Emoji em destaque */}
          <div
            className={styles.emojiContainer}
            style={{ '--cat-color': corCategoria }}
            aria-hidden="true"
          >
            <span className={styles.emoji}>{conceito.emoji}</span>
          </div>

          {/* Categoria + Título + Descrição */}
          <CategoriaTag categoria={conceito.categoria} size="md" />

          <h2 className={styles.titulo} id="detalhe-titulo">
            {conceito.titulo}
          </h2>

          <p className={styles.descricao}>{conceito.descricao}</p>
        </div>

        {/* ===== Seções de Conteúdo ===== */}
        <div className={styles.conteudo}>

          {/* Seção: Exemplo Prático */}
          <div className={styles.secao}>
            <div className={styles.secaoTitulo}>
              <span className={styles.secaoIcone} aria-hidden="true">
                {/* Ícone lâmpada */}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1a4 4 0 013 6.6V9H4V7.6A4 4 0 017 1zM5 9h4v1.5a1 1 0 01-1 1H6a1 1 0 01-1-1V9z"
                        stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                </svg>
              </span>
              Exemplo prático
            </div>
            <p className={styles.secaoTexto}>{conceito.exemplo}</p>
          </div>

          {/* Separador visual */}
          <div className={styles.divisor} aria-hidden="true" />

          {/* Seção: Como Aplicar */}
          <div className={styles.secao}>
            <div className={styles.secaoTitulo}>
              <span className={styles.secaoIcone} aria-hidden="true">
                {/* Ícone alvo */}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
                  <circle cx="7" cy="7" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
                  <circle cx="7" cy="7" r="0.8" fill="currentColor"/>
                </svg>
              </span>
              Como aplicar hoje
            </div>
            <p className={styles.secaoTexto}>{conceito.aplicacao}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
