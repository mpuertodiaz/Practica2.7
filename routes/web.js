var express = require("express")
var router = express.Router()
var Juego = require("../models/juego")
var Plataforma = require("../models/plataforma")

router.get("/", async function (req, res) {
   var totalJuegos = await Juego.countDocuments()
   var totalPlataformas = await Plataforma.countDocuments()
   var juegosSwitch = await Juego.countDocuments({ plataforma: "Switch" })
   res.render("index", {
      titulo: "Inicio",
      totalJuegos: totalJuegos,
      totalPlataformas: totalPlataformas,
      juegosSwitch: juegosSwitch
   })
})

router.get("/contacto", function (req, res) {
   res.render("contacto", { titulo: "Contacto" })
})

module.exports = router
