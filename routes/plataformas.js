var express = require("express")
var router = express.Router()
var Plataforma = require("../models/plataforma")

router.get("/", async function (req, res) {
   var arrayPlataformas = await Plataforma.find().sort({ nombre: 1 })
   res.render("plataformas", { titulo: "Plataformas", arrayPlataformas: arrayPlataformas })
})

module.exports = router
