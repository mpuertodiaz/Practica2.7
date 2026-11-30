var express = require("express")
var router = express.Router()
var Juego = require("../models/juego")

router.get("/", async function (req, res) {
   var arrayJuegos = await Juego.find().sort({ titulo: 1 })
   res.render("juegos", { titulo: "Juegos", arrayJuegos: arrayJuegos })
})

router.get("/baratos", async function (req, res) {
   var arrayJuegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 })
   res.render("juegos", { titulo: "Juegos de menos de 30 €", arrayJuegos: arrayJuegos })
})

module.exports = router
