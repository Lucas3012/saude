const express = require('express');
const path = require('path');
const open = require('open');

const app = express();
const PORT = 3000;

// 1. Configura o Express para servir arquivos estáticos (HTML, CSS, JS) 
// da pasta onde o script está sendo executado.
app.use(express.static(__dirname));

// 2. Rota principal para carregar o seu app de cadastro
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 3. Inicia o servidor Node.js
app.listen(PORT, async () => {
    const url = `http://localhost:${PORT}`;
    
    console.log(`-----------------------------------------`);
    console.log(`🚀 SERVIDOR BACK-END INICIADO COM SUCESSO`);
    console.log(`📡 Endereço: ${url}`);
    console.log(`💾 Armazenamento: LocalStorage (Navegador)`);
    console.log(`-----------------------------------------`);

    try {
        // 4. Abre o navegador automaticamente
        await open(url);
        console.log(`✨ Navegador aberto automaticamente em: ${url}`);
    } catch (error) {
        console.log(`⚠️  Aviso: Não foi possível abrir o navegador automaticamente.`);
        console.log(`🔗 Por favor, abra manualmente: ${url}`);
    }
});
