const db = require('../../database/db.config');
const Etudiant = db.etudiants;

// Créer un étudiant
exports.create = (req, res) => {
  const { nom, prenom, email, dateNaissance, telephone, formation, photo } = req.body;

  if (!nom || !prenom || !email) {
    return res.status(400).send({
      message: 'Les champs nom, prenom et email sont obligatoires'
    });
  }

  const newEtudiant = new Etudiant({
    nom, prenom, email, dateNaissance, telephone, formation, photo
  });

  newEtudiant.save()// Enregistre dans MongoDB
    .then(data => {
      res.status(201).send({message: 'Étudiant créé avec succès',data: data});
    })
    .catch(err => {
      if (err.code === 11000) {
        return res.status(400).send({
          message: 'Un étudiant avec cet email existe déjà'
        });
      }
      res.status(500).send({
        message: err.message || 'Erreur lors de la création de l\'étudiant'
      });
    });
};

// Récupérer tous les étudiants (avec recherche par nom et filtre par formation)
exports.findAll = (req, res) => {
  const { nom, formation } = req.query;
  const condition = {};

  if (nom) {
    condition.$or = [
      { nom: { $regex: new RegExp(nom, 'i') } },// Recherche insensible à la casse
      { prenom: { $regex: new RegExp(nom, 'i') } }
    ];
  }

  if (formation) {
    condition.formation = formation;//Filtrer selon l’id de formation
  }

  Etudiant.find(condition)
    .populate('formation', 'nom niveau duree')
    .then(data => {
      res.status(200).send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || 'Erreur lors de la récupération des étudiants'
      });
    });
};

// Récupérer un étudiant par ID
exports.findOne = (req, res) => {
  const { id } = req.params;

  Etudiant.findById(id)
    .populate('formation', 'nom niveau duree description')
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `Étudiant introuvable avec l'id ${id}`
        });
      }
      res.status(200).send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: `Erreur lors de la récupération de l'étudiant avec l'id ${id}`
      });
    });
};

// Mettre à jour un étudiant
exports.update = (req, res) => {
  const { id } = req.params;

  if (!req.body) {
    return res.status(400).send({
      message: 'Les données de mise à jour ne peuvent pas être vides'
    });
  }

  Etudiant.findByIdAndUpdate(id, req.body, { useFindAndModify: false, new: true })
    .populate('formation', 'nom niveau duree')
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `Étudiant introuvable avec l'id ${id}. Mise à jour impossible`
        });
      }
      res.status(200).send({
        message: 'Étudiant mis à jour avec succès',
        data: data
      });
    })
    .catch(err => {
      res.status(500).send({
        message: `Erreur lors de la mise à jour de l'étudiant avec l'id ${id}`
      });
    });
};

// Supprimer un étudiant
exports.delete = (req, res) => {
  const { id } = req.params;

  Etudiant.findByIdAndDelete(id)
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `Étudiant introuvable avec l'id ${id}. Suppression impossible`
        });
      }
      res.status(200).send({
        message: 'Étudiant supprimé avec succès'
      });
    })
    .catch(err => {
      res.status(500).send({
        message: `Erreur lors de la suppression de l'étudiant avec l'id ${id}`
      });
    });
};
