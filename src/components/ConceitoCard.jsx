/*
 * ============================================================
 * ConceitoCard.jsx — Card de Conceito para a Biblioteca
 * ============================================================
 * Exibe um conceito de forma compacta na lista da Biblioteca.
 * Ao clicar, abre o DetalheConceito (bottom sheet).
 *
 * Design:
 * - Linha colorida no topo indica a categoria visualmente
 * - Emoji grande cria identidade imediata
 * - Texto truncado com -webkit-line-clamp (sem JavaScript)
 * - Hover revela borda colorida e seta de "ver mais"
 *
 * Props:
 * - conceito:         objeto — dados do conceito
 * - onSelect:         função — abre o detalhe
 * - isFavorito:       boolean — se está salvo
 * - onToggleFavorito: função — adiciona/remove favorito
 * ============================================================
 */

import styles from './ConceitoCard.module.css';
import CategoriaTag from './CategoriaTag';
import BotaoSalvar from './BotaoSalvar';
import { getCategoriaColor } from '../data/conceitos';

export default function ConceitoCard({ conceito, onSelect, isFavorito, onToggleFavorito }) {
  // Pega a cor da categoria para usar como variável CSS no card
  const corCategoria = getCategoriaColor(conceito.categoria);

  return (
    <article
      className={styles.card}
      onClick={() => onSelect(conceito)}
      style={{ '--cat-color': corCategoria }}
      // Acessibilidade: permite navegar por teclado
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onSelect(conceito)}
      aria-label={`Ver detalhes: ${conceito.titulo}`}
    >
      {/* Linha colorida no topo — identifica a categoria visualmente */}
      <div className={styles.topLine} aria-hidden="true" />

      <div className={styles.corpo}>
        {/* Linha superior: emoji + botão de salvar */}
        <div className={styles.topo}>
          <span className={styles.emoji} aria-hidden="true">
            {conceito.emoji}
          </span>
          {/*
           * e.stopPropagation() no BotaoSalvar evita abrir o detalhe
           * ao clicar no ícone de coração.
           */}
          <BotaoSalvar
            salvo={isFavorito}
            onToggle={() => onToggleFavorito(conceito.id)}
            variant="icon"
          />
        </div>

        {/* Badge de categoria */}
        <CategoriaTag categoria={conceito.categoria} size="sm" />

        {/* Título e descrição truncada */}
        <h3 className={styles.titulo}>{conceito.titulo}</h3>
        <p className={styles.descricao}>{conceito.descricao}</p>

        {/* Rodapé: indica que há mais para ver */}
        <div className={styles.rodape}>
          <span className={styles.verMais}>
            Ver detalhes
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5l7-7M3 2.5h6.5V9"
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
