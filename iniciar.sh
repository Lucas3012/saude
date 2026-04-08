#!/bin/bash

# --- CONFIGURAÇÕES ---
MENSAGEM_COMMIT="Atualização automática: $(date +'%d/%m/%Y %H:%M:%S')"
ARQUIVO_SERVER="server.js"

echo "------------------------------------------"
echo "🚀 Iniciando Sistema de Gestão Hospitalar"
echo "------------------------------------------"

# 1. Sincronizando com o GitHub antes de iniciar
echo "📦 Atualizando repositório local..."
git pull origin main

# 2. Adicionando mudanças, comitando e enviando
echo "📤 Enviando alterações para o GitHub..."
git add .
git commit -m "$MENSAGEM_COMMIT"
git push origin main

echo "✅ GitHub atualizado com sucesso!"
echo "------------------------------------------"

# 3. Iniciando o servidor Node.js
echo "🌐 Servidor rodando em: http://localhost:3000"
echo "💡 Pressione CTRL+C para parar o servidor."
echo "------------------------------------------"

# Executa o servidor
node $ARQUIVO_SERVER
