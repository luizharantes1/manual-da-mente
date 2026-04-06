/*
 * ============================================================
 * BotaoSalvar.jsx — Botão de Favoritar com Animação
 * ============================================================
 * Botão que adiciona/remove um conceito dos favoritos.
 *
 * O destaque é a ANIMAÇÃO DE FEEDBACK ao clicar:
 * um coração que "bate" ao ser salvo — dá personalidade ao app.
 *
 * Por que animação importa?
 * → Confirmação visual: o usuário sabe que a ação funcionou
 * → Emoção: um coração batendo cria conexão afetiva
 * → Qualidade percebida: microinterações elevam a percepção do produto
 *
 * Props:
 * - salvo:    boolean — se o conceito já está nos favoritos
 * - onToggle: função  — chamada ao clicar (adiciona ou remove)
 * - variant:  'default' | 'icon' — 'icon' mostra só o coração
 * ============================================================
 */

import { useState } from 'react';
import styles from './BotaoSalvar.module.css';

export default function BotaoSalvar({ salvo, onToggle, variant = 'default' }) {
  /*
   * Estado local de animação.
   * Separado do estado 'salvo' para que o heartbeat ocorra
   * tanto ao salvar quanto ao remover o favorito.
   */
  const [animando, setAnimando] = useState(false);

  function handleClick(e) {
    /*
     * stopPropagation evita que o clique "vaze" para o card pai.
     * Sem isso, clicar no coração também abriria o DetalheConceito.
     */
    e.stopPropagation();

    if (animando) return; // Evita cliques duplos durante a animação

    setAnimando(true);
    onToggle();  // Comunica ao pai para atualizar o estado global

    // Desativa a animação após 600ms (duração do heartPop)
    setTimeout(() => setAnimando(false), 600);
  }

  return (
    <button
      className={[
        styles.btn,
        variant === 'icon' ? styles.iconVariant : '',  // Modo compacto
        salvo    ? styles.salvo    : '',
        animando ? styles.animando : '',
      ].filter(Boolean).join(' ')}
      onClick={handleClick}
      aria-label={salvo ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      aria-pressed={salvo}  /* Acessibilidade: estado atual para leitores de tela */
    >
      {/*
       * Coração SVG com dois estados:
       * - fill="none"           → coração vazio (não salvo)
       * - fill="currentColor"   → coração preenchido (salvo)
       *
       * currentColor herda a cor do elemento pai (definida pelo CSS).
       */}
      <svg
        className={styles.iconeCoracao}
        width="16" height="16" viewBox="0 0 16 16"
        fill={salvo ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 13.5S1.5 9.5 1.5 5.5a3.5 3.5 0 016.5-1.8 3.5 3.5 0 016.5 1.8C14.5 9.5 8 13.5 8 13.5z"/>
      </svg>

      {/* Label de texto — só na variante 'default' */}
      {variant === 'default' && (
        <span className={styles.label}>
          {salvo ? 'Salvo' : 'Salvar'}
        </span>
      )}
    </button>
  );
}
