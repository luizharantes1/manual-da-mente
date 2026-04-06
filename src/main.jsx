/*
 * ============================================================
 * main.jsx — Ponto de Entrada da Aplicação
 * ============================================================
 * Este é o primeiro arquivo executado pelo React.
 * Ele "monta" o componente App dentro do div#root do index.html.
 *
 * ReactDOM.createRoot().render() é a API moderna do React 18.
 * Ela habilita recursos como Concurrent Mode (renderização mais eficiente).
 *
 * StrictMode: wrapper especial para desenvolvimento.
 * Em DEV, ele renderiza os componentes duas vezes para detectar
 * efeitos colaterais não esperados. Em PRODUÇÃO, não tem efeito.
 * ============================================================
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';  // Importa o design system global ANTES do App

// Monta o App no elemento com id="root" do index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
