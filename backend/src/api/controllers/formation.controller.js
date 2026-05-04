const db = require('../../database/db.config');
const Formation = db.formations;

// Créer une formation
exports.create = (req, res) => {
  const { nom, niveau, duree, description } = req.body;

  if (!nom || !niveau || !duree) {
    return res.status(400).send({
      message: 'Les champs nom, niveau et duree sont obligatoires'
    });
  }

  const newFormation = new Formation({ nom, niveau, duree, description });

  newFormation.save()
    .then(data => {
      res.status(201).send({
        message: 'Formation créée avec succès',
        data: data
      });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || 'Erreur lors de la création de la formation'
      });
    });
};

// Récupérer toutes les formations
exports.findAll = (req, res) => {
  const { nom } = req.query;
  const condition = nom
    ? { nom: { $regex: new RegExp(nom, 'i') } }
    : {};

  Formation.find(condition)
    .then(data => {
      res.status(200).send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || 'Erreur lors de la récupération des formations'
      });
    });
};

// Récupérer une formation par ID
exports.findOne = (req, res) => {
  const { id } = req.params;

  Formation.findById(id)
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `Formation introuvable avec l'id ${id}`
        });
      }
      res.status(200).send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: `Erreur lors de la récupération de la formation avec l'id ${id}`
      });
    });
};

// Mettre à jour une formation
exports.update = (req, res) => {
  const { id } = req.params;

  if (!req.body) {
    return res.status(400).send({
      message: 'Les données de mise à jour ne peuvent pas être vides'
    });
  }

  Formation.findByIdAndUpdate(id, req.body, { useFindAndModify: false, new: true })
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `Formation introuvable avec l'id ${id}. Mise à jour impossible`
        });
      }
      res.status(200).send({
        message: 'Formation mise à jour avec succès',
        data: data
      });
    })
    .catch(err => {
      res.status(500).send({
        message: `Erreur lors de la mise à jour de la formation avec l'id ${id}`
      });
    });
};

// Supprimer une formation
exports.delete = (req, res) => {
  const { id } = req.params;

  Formation.findByIdAndDelete(id)
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `Formation introuvable avec l'id ${id}. Suppression impossible`
        });
      }
      res.status(200).send({
        message: 'Formation supprimée avec succès'
      });
    })
    .catch(err => {
      res.status(500).send({
        message: `Erreur lors de la suppression de la formation avec l'id ${id}`
      });
    });
};
