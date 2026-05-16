#!/bin/bash
# AgileFlow Node.js API Setup Script

echo "=> Iniciando configuración de AgileFlow API en Node.js..."

echo "=> Instalando dependencias (npm install)..."
npm install

if [ ! -d ".git" ]; then
    echo "=> Inicializando repositorio Git..."
    git init
    echo "node_modules/" > .gitignore
    echo "*.db" >> .gitignore
    
    git add .
    git commit -m "Initial commit: Configuración de AgileFlow API con Node.js y SQLite"
fi

echo "✅ Configuración exitosa."
echo "👉 Para arrancar el servidor, ejecuta: npm run dev"
