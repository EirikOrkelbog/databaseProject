const express = require("express");
const router = express.Router();
const HotelService = require("../services/HotelService");
const db = require("../models");
const hotelService = new HotelService(db);
const bodyParser = require("body-parser");
const jsonParser = bodyParser.json();

router.get("/", async function (req, res, next) {
  const hotels = await hotelService.get();
  res.render("hotels", { title: "Hotels", hotels: hotels });
});

router.post("/", jsonParser, async function (req, res, next) {
  let Name = req.body.Name;
  let Location = req.body.Location;
  await hotelService.create(Name, Location);
  res.end();
});

router.delete("/", jsonParser, async function (req, res, next) {
  let id = req.body.id;
  await hotelService.deleteHotel(id);
  res.status(204).end();
});

module.exports = router;
