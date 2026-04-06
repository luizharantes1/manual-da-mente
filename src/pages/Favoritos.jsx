/*
 * ============================================================
 * Favoritos.jsx — Página de Conceitos Salvos
 * ============================================================
 * Exibe todos os conceitos que o usuário salvou como favorito.
 * Os dados vêm do localStorage (via hook useFavoritos no App.jsx)
 * e são passados aqui via props.
 *
 * Dois estados possíveis:
 * 1. COM favoritos: lista os cards salvos
 * 2. SEM favoritos: tela de "empty state" com CTA para a Biblioteca
 *
 * Por que "empty state" bem feito é importante?
 * → Evita que o usuário fique perdido ("por que está em branco?")
 * → Oportunidade de guiar para a ação correta (Explorar Biblioteca)
 * → Apps como Notion e Linear têm empty states impecáveis
 *
 * Props:
 * - favoritos:       array de ids — [1, 3, 7]
 * - isFavorito:      função (id) → boolean
 * - onToggleFavorito: função (id) → void
 * - onNavegar:       função (pagina) → void — para ir à Biblioteca
 * ============================================================
 */

import { useState } from 'react';
import styles from './Favoritos.module.css';
import { conceitos } from '../data/conceitos';
import ConceitoCard from '../components/ConceitoCard';
import DetalheConceito from '../components/DetalheConceito';

export default function Favoritos({ favoritos, isFavorito, onToggleFavorito, onNavegar }) {

  // Conceito selecionado para abrir no bottom sheet
  const [conceitoSelecionado, setConceitoSelecionado] = useState(null);

  /*
   * Filtra a lista completa para obter apenas os conceitos salvos.
   * filter(c => favoritos.includes(c.id)) = "me dá só os que estão na lista"
   *
   * Por que não guardar os objetos completos no localStorage?
   * → Economia de espaço: guardamos só os ids (números pequenos)
   * → Facilidade de atualização: se mudar os dados, não precisa migrar
   * → Única fonte de verdade: os dados ficam em conceitos.js
   */
  const conceitosSalvos = conceitos.filter(c => favoritos.includes(c.id));
  const totalSalvos = conceitosSalvos.length;

  // ===== ESTADO VAZIO =====
  if (totalSalvos === 0) {
    return (
      <div className={styles.pagina}>
        <header className={styles.cabecalho}>
          <h1 className={styles.titulo}>Favoritos</h1>
        </header>

        {/*
         * Empty State: design cuidadoso que transforma um
         * momento "vazio" em uma oportunidade de engajamento.
         * Inspirado em apps como Linear, Notion e Superhuman.
         */}
        <div className={styles.estadoVazio}>
          {/* Ícone decorativo grande */}
          <div className={styles.vazioIconeContainer}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 23S4 17 4 10a5.5 5.5 0 0110-3.1A5.5 5.5 0 0124 10c0 7-10 13-10 13z"
                    stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className={styles.vazioTextos}>
            <h2 className={styles.vazioTitulo}>Ainda sem favoritos</h2>
            <p className={styles.vazioDescricao}>
              Salve conceitos que queira revisitar. Eles ficam aqui para
              consulta rápida — seu espaço pessoal de aprendizado.
            </p>
          </div>

          {/*
           * CTA (Call To Action): botão que leva à Biblioteca.
           * Usamos onNavegar('biblioteca') — a mesma função da NavBar.
           */}
          <button
            className={styles.vazioCTA}
            onClick={() => onNavegar('biblioteca')}
          >
            Explorar Biblioteca
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Dica adicional sutil */}
          <p className={styles.vazioDica}>
            Toque em ♥ em qualquer conceito para salvar
          </p>
        </div>
      </div>
    );
  }

  // ===== COM FAVORITOS =====
  return (
    <div className={styles.pagina}>

      {/* Cabeçalho com contagem */}
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>Favoritos</h1>
        <p className={styles.subtitulo}>
          {totalSalvos} {totalSalvos === 1 ? 'conceito salvo' : 'conceitos salvos'}
        </p>
      </header>

      {/* Lista de cards salvos com animação cascata */}
      <div className={styles.lista}>
        {conceitosSalvos.map((conceito, indice) => (
          <div
            key={conceito.id}
            className={styles.cardWrapper}
            style={{ animationDelay: `${indice * 50}ms` }}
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

      {/* Bottom sheet de detalhe */}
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
