const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
res.send(`
<h1>Bienvenue mem Arij Benamor sur mon site Node.js hébergé sur le Cloud</h1>
<p>Nom : mohamed slimen</p>
<p>Déploiement réalisé avec GitHub et Render et chatgpt </p>
`);
});
app.listen(port, '0.0.0.0', () => {
console.log(`Application démarrée sur le port ${port}`);
});