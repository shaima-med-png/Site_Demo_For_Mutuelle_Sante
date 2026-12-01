import { renderToString } from 'react-dom/server';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { Register } from './src/pages/auth/Register.jsx';

try {
  console.log("Rendering...");
  const html = renderToString(
    React.createElement(MemoryRouter, null, React.createElement(Register))
  );
  console.log("SUCCESS length:", html.length);
} catch(e) {
  console.error("ERROR CAUGHT:");
  console.error(e);
}
