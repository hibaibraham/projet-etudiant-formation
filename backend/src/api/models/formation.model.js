module.exports = mongoose => {
  const Schema = mongoose.Schema;

  let FormationSchema = new Schema({
    nom: { type: String, required: true },
    niveau: {
      type: String,
      required: true,
      enum: ['Licence', 'Master', 'Doctorat', 'BTS', 'Ingénierie'],
    },
    duree: { type: Number, required: true }, // en mois
    description: { type: String, default: '' },
  }, {
    timestamps: true,
  });

  FormationSchema.method('toJSON', function () {
    const { __v, _id, ...object } = this.toObject();
    object.id = _id;
    return object;
  });

  const Formation = mongoose.model('Formation', FormationSchema);//MongoDB va créer une collection formation
  return Formation;
};
