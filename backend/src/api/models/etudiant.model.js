module.exports = mongoose => {
  const Schema = mongoose.Schema;

  let EtudiantSchema = new Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    dateNaissance: { type: Date },
    telephone: { type: String, default: '' },
    formation: {
      type: Schema.Types.ObjectId,
      ref: 'Formation',
      default: null,
    },
    photo: { type: String, default: '' },
  }, {
    timestamps: true,
  });

  EtudiantSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  const Etudiant = mongoose.model('Etudiant', EtudiantSchema);//MongoDB va créer une collection etudiants
  return Etudiant;
};
