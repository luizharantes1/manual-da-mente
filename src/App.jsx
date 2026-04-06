/*
 * ============================================================
 * App.jsx — Componente Raiz / Roteamento
 * ============================================================
 * Este é o componente principal do app. Ele é responsável por:
 *
 * 1. ROTEAMENTO: decidir qual página mostrar (Home/Biblioteca/Favoritos)
 *    Não usamos uma biblioteca de rotas (como React Router) porque
 *    o app é simples — três páginas, sem URLs diferentes.
 *    Um simples useState() com switch/case resolve tudo.
 *
 * 2. ESTADO GLOBAL: os favoritos precisam ser acessíveis em todas
 *    as páginas (Home, Biblioteca e Favoritos). Por isso o hook
 *    useFavoritos() fica aqui, no "pai" de todos, e passamos
 *    as funções via props para os filhos.
 *    Isso se chama "prop drilling" — passar props de pai para filho.
 *
 * 3. LAYOUT BASE: a NavBar aparece em todas as páginas,
 *    então fica aqui, fora do switch.
 * ============================================================
 */

import { useState } from 'react';
import NavBar    from './components/NavBar';
import Home      from './pages/Home';
import Biblioteca from './pages/Biblioteca';
import Favoritos from './pages/Favoritos';
import { useFavoritos } from './hooks/useFavoritos';
import styles from './App.module.css';

export default function App() {
  /*
   * Estado da navegação: qual página está visível?
   * Valores possíveis: 'home' | 'biblioteca' | 'favoritos'
   *
   * useState('home') significa que iniciamos na Home.
   */
  const [pagina, setPagina] = useState('home');

  /*
   * Hook de favoritos — ficam aqui para serem compartilhados
   * entre todas as páginas via props.
   *
   * Desestruturamos apenas o que precisamos:
   * - favoritos:      array de ids salvos [1, 3, 7]
   * - toggleFavorito: função para adicionar/remover
   * - isFavorito:     função que retorna true/false
   */
  const { favoritos, toggleFavorito, isFavorito } = useFavoritos();

  /*
   * Função de renderização condicional.
   * Baseada na página atual, retorna o componente correto.
   *
   * Passamos isFavorito e toggleFavorito para todas as páginas
   * porque qualquer uma pode ter cards com botão de salvar.
   */
  function renderizarPagina() {
    switch (pagina) {
      case 'home':
        return (
          <Home
            isFavorito={isFavorito}
            onToggleFavorito={toggleFavorito}
          />
        );
      case 'biblioteca':
        return (
          <Biblioteca
            isFavorito={isFavorito}
            onToggleFavorito={toggleFavorito}
          />
        );
      case 'favoritos':
        return (
          <Favoritos
            favoritos={favoritos}
            isFavorito={isFavorito}
            onToggleFavorito={toggleFavorito}
            onNavegar={setPagina}  // Permite navegar para Biblioteca pelo empty state
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className={styles.app}>
      {/*
       * key={pagina} faz o React DESMONTAR e REMONTAR o componente
       * a cada troca de página. Isso:
       * 1. Reseta o scroll para o topo automaticamente
       * 2. Reinicia as animações de entrada (fadeUp)
       * 3. Limpa qualquer estado local da página anterior
       */}
      <main className={styles.main} key={pagina}>
        {renderizarPagina()}
      </main>

      {/* NavBar recebe quantos favoritos há para mostrar o badge */}
      <NavBar
        paginaAtual={pagina}
        onNavegar={setPagina}
        totalFavoritos={favoritos.length}
      />
    </div>
  );
}
