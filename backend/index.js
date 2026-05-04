require('dotenv').config();
const express = require('express');
const cors = require('cors');
const database = require('./src/database/db.config');

const app = express();

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Connexion DB
database.mongoose.connect(database.url)
  .then(() => console.log('Connecté à la base de données MongoDB'))
  .catch(err => console.log('Erreur de connexion :', err));

// Routes 
require('./src/api/routes/routes')(app);

app.get('/', (req, res) => {
  res.send({ message: 'API Gestion Etudiants - OK' });
});
//ancer le serveur
app.listen(process.env.PORT, () => {
  console.log(`Serveur démarré sur le port ${process.env.PORT}`);
});