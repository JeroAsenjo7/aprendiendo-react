import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App.jsx' // importo el componente App desde el archivo App.jsx
import './index.css' // importo el archivo de estilos

const root = ReactDOM.createRoot(document.getElementById('root')) // elemento donde queremos renderizar nuestra aplicación

root.render(
  <App />
)
