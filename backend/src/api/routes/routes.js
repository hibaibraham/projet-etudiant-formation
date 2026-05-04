module.exports = app => {
  const router = require('express').Router();
  const etudiantController = require('../controllers/etudiant.controller');
  const formationController = require('../controllers/formation.controller');

  // Routes Formations 
  router.post('/formations', formationController.create);
  router.get('/formations', formationController.findAll);
  router.get('/formations/:id', formationController.findOne);
  router.put('/formations/:id', formationController.update);
  router.delete('/formations/:id', formationController.delete);

  // Routes Etudiants
  router.post('/etudiants', etudiantController.create);
  router.get('/etudiants', etudiantController.findAll);
  router.get('/etudiants/:id', etudiantController.findOne);
  router.put('/etudiants/:id', etudiantController.update);
  router.delete('/etudiants/:id', etudiantController.delete);

  app.use('/api', router);
};
