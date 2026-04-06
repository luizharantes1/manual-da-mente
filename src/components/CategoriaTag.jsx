/*
 * ============================================================
 * CategoriaTag.jsx — Badge de Categoria
 * ============================================================
 * Um componente simples que exibe a categoria de um conceito
 * como uma "pílula" colorida.
 *
 * Por que criar um componente só para isso?
 * → Reutilização: usado em cards, detalhes e outros lugares
 * → Consistência: sempre tem a mesma aparência
 * → Manutenção: mudar o visual em um lugar muda em todos
 *
 * Props:
 * - categoria: string — nome da categoria (ex: "Hábitos")
 * - size: 'sm' | 'md' — controla o tamanho do badge
 * ============================================================
 */

import styles from './CategoriaTag.module.css';
import { getCategoriaColor } from '../data/conceitos';

export default function CategoriaTag({ categoria, size = 'sm' }) {
  // Pega a cor CSS correspondente à categoria
  const cor = getCategoriaColor(categoria);

  return (
    <span
      className={`${styles.tag} ${styles[size]}`}
      /*
       * CSS Custom Property (variável inline):
       * Passamos a cor como variável para o CSS usar.
       * Isso permite que o CSS faça cálculos com a cor
       * (ex: color-mix para criar versão mais clara).
       */
      style={{ '--tag-color': cor }}
    >
      {categoria}
    </span>
  );
}
