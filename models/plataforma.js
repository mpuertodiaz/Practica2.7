var mongoose = require("mongoose")

var plataformaSchema = new mongoose.Schema({
   nombre: { type: String, required: true },
   fabricante: { type: String, required: true },
   anio: Number
})

var Plataforma = mongoose.model("Plataforma", plataformaSchema, "plataformas")

module.exports = Plataforma
