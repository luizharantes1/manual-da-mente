/*
 * ============================================================
 * useFavoritos.js — Hook Personalizado de Favoritos
 * ============================================================
 * Um "hook" em React é uma função especial que começa com "use"
 * e nos permite adicionar funcionalidades de estado e ciclo de vida
 * aos nossos componentes funcionais.
 *
 * Este hook gerencia toda a lógica de favoritos:
 * - Lê os favoritos salvos do localStorage ao iniciar
 * - Salva automaticamente sempre que a lista muda
 * - Fornece funções para adicionar/remover favoritos
 *
 * Por que separar em um hook?
 * → Reutilização: qualquer componente pode importar este hook
 * → Separação de responsabilidades: a lógica fica isolada
 * → Testabilidade: mais fácil de testar isoladamente
 * ============================================================
 */

import { useState, useEffect, useCallback } from 'react';

// Chave usada para salvar/recuperar dados do localStorage.
// Usar uma constante evita erros de digitação.
const STORAGE_KEY = 'manual-da-mente-favoritos-v2';

export function useFavoritos() {

  /*
   * useState com função inicializadora (lazy initialization).
   *
   * Em vez de passar um valor direto, passamos uma FUNÇÃO.
   * O React executa essa função apenas UMA VEZ na inicialização,
   * não em todo re-render. Isso é importante para localStorage,
   * que é uma operação de leitura (I/O).
   *
   * O que o localStorage armazena?
   * → Apenas texto (strings). Por isso usamos JSON.stringify() para
   *   converter o array em texto, e JSON.parse() para converter de volta.
   *
   * Exemplo do que fica salvo:
   *   Chave: "manual-da-mente-favoritos-v2"
   *   Valor: "[1, 3, 7]"  ← array convertido em string JSON
   */
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      // Se não há nada salvo, retorna array vazio
      return salvo ? JSON.parse(salvo) : [];
    } catch {
      // Se o localStorage estiver indisponível (ex: modo privado restrito),
      // simplesmente começamos com um array vazio.
      return [];
    }
  });

  /*
   * useEffect — Efeito colateral: sincronizar com o localStorage.
   *
   * Toda vez que o array "favoritos" muda, este efeito é executado
   * e salva o novo estado no localStorage.
   *
   * A dependência [favoritos] significa: "re-execute este efeito
   * sempre que 'favoritos' mudar".
   */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos));
    } catch {
      // Falha silenciosa — o app funciona normalmente,
      // só não persiste os dados entre sessões.
      console.warn('localStorage indisponível. Favoritos não serão salvos.');
    }
  }, [favoritos]);

  /*
   * useCallback memoriza a função para evitar recriações desnecessárias.
   *
   * toggleFavorito: adiciona ou remove um conceito dos favoritos.
   *
   * Como funciona:
   * - Se o id JÁ está na lista → remove (filter cria um novo array sem ele)
   * - Se o id NÃO está na lista → adiciona (spread cria novo array + id)
   *
   * Por que não mutamos o array diretamente?
   * → React só re-renderiza quando detecta uma NOVA referência de estado.
   *   Mutar o array existente não criaria uma nova referência.
   *   Por isso sempre criamos um NOVO array com spread [...prev, id] ou .filter()
   */
  const toggleFavorito = useCallback((conceitoId) => {
    setFavoritos(prev =>
      prev.includes(conceitoId)
        ? prev.filter(id => id !== conceitoId)  // Remove: cria array sem o id
        : [...prev, conceitoId]                 // Adiciona: cria array + id
    );
  }, []); // Array vazio = função nunca é recriada

  /*
   * isFavorito: verifica se um conceito específico está salvo.
   * Retorna true ou false.
   *
   * Usado para: mostrar ícone preenchido (♥) vs vazio (♡)
   */
  const isFavorito = useCallback((conceitoId) => {
    return favoritos.includes(conceitoId);
  }, [favoritos]); // Re-cria quando favoritos mudam

  // Retornamos tudo que os componentes precisam
  return { favoritos, toggleFavorito, isFavorito };
}
