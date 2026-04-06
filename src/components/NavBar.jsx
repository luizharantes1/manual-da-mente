/*
 * ============================================================
 * NavBar.jsx — Barra de Navegação Inferior (Mobile-first)
 * ============================================================
 * A NavBar é o menu principal do app, fixado na parte inferior
 * da tela — padrão em apps mobile (iOS e Android).
 *
 * Por que na parte inferior?
 * → Ergonomia: o polegar alcança mais facilmente a parte de baixo.
 * → Padrão de mercado: WhatsApp, Instagram, Twitter usam esse padrão.
 *
 * Props recebidas (o que o componente pai passa para cá):
 * - paginaAtual:    string — qual aba está ativa ('home', etc.)
 * - onNavegar:      função — chamada quando o usuário clica em uma aba
 * - totalFavoritos: número — quantidade de favoritos (para o badge)
 * ============================================================
 */

import { useState, useEffect } from 'react';
import styles from './NavBar.module.css';

// Definição das abas da navegação.
// Separar os dados da renderização torna o código mais limpo.
// Para adicionar uma nova aba, basta adicionar um objeto aqui.
const TABS = [
  {
    id:    'home',
    label: 'Início',
    // SVG inline: ícone de casa minimalista
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"
              stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M7 18v-6h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id:    'biblioteca',
    label: 'Biblioteca',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="4" width="5" height="13" rx="1"
              stroke="currentColor" strokeWidth="1.5"/>
        <rect x="10" y="4" width="5" height="13" rx="1"
              stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 6l1.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id:    'favoritos',
    label: 'Favoritos',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 16.5S3 12 3 7a4 4 0 017-2.65A4 4 0 0117 7c0 5-7 9.5-7 9.5z"
              stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function NavBar({ paginaAtual, onNavegar, totalFavoritos }) {
  /*
   * Controla a animação do badge de favoritos.
   * Quando totalFavoritos muda, ativamos brevemente a animação "pop".
   */
  const [badgeAnimando, setBadgeAnimando] = useState(false);

  useEffect(() => {
    if (totalFavoritos > 0) {
      setBadgeAnimando(true);
      const timer = setTimeout(() => setBadgeAnimando(false), 400);
      // Cleanup: cancela o timer se o componente for desmontado antes
      return () => clearTimeout(timer);
    }
  }, [totalFavoritos]);

  return (
    <nav
      className={styles.nav}
      role="navigation"
      aria-label="Menu principal"
    >
      {TABS.map(tab => {
        const estaAtivo = paginaAtual === tab.id;

        return (
          <button
            key={tab.id}
            className={`${styles.tab} ${estaAtivo ? styles.ativo : ''}`}
            onClick={() => onNavegar(tab.id)}
            aria-current={estaAtivo ? 'page' : undefined}
            aria-label={tab.label}
          >
            {/* Wrapper do ícone com posicionamento relativo para o badge */}
            <span className={styles.iconWrap}>
              <span className={`${styles.icon} ${estaAtivo ? styles.iconAtivo : ''}`}>
                {tab.icon}
              </span>

              {/*
               * Badge numérico dos favoritos.
               * Só aparece na aba de favoritos E quando há pelo menos 1 salvo.
               * A animação "pop" é disparada ao mudar a contagem.
               */}
              {tab.id === 'favoritos' && totalFavoritos > 0 && (
                <span className={`${styles.badge} ${badgeAnimando ? styles.badgeAnima : ''}`}>
                  {totalFavoritos > 99 ? '99+' : totalFavoritos}
                </span>
              )}
            </span>

            <span className={styles.label}>{tab.label}</span>

            {/* Indicador visual da aba ativa — barra embaixo do ícone */}
            {estaAtivo && <span className={styles.indicador} aria-hidden="true" />}
          </button>
        );
      })}
    </nav>
  );
}
