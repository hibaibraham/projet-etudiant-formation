const config = require('../config/config');
const mongoose = require('mongoose');
const db = {};

mongoose.Promise = global.Promise;
mongoose.set('strictQuery', false);

db.mongoose = mongoose;
db.url = config.DB_URL;
db.etudiants = require('../api/models/etudiant.model')(mongoose);
db.formations = require('../api/models/formation.model')(mongoose);

module.exports = db;
