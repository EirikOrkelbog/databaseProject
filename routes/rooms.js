var express = require("express");
var router = express.Router();
var bodyParser = require("body-parser");
var jsonParser = bodyParser.json();
var RoomService = require("../services/RoomService");
var db = require("../models");
var roomService = new RoomService(db);

//GET rooms listing.
router.get("/:hotelId", async function (req, res, next) {
  const rooms = await roomService.getHotelRooms(req.params.hotelId);
  res.render("rooms", { rooms: rooms });
});

//GET all room listings.
router.get("/", async function (req, res, next) {
  const rooms = await roomService.get();
  res.render("rooms", { rooms: rooms });
});

//POST a new room.
router.post("/", jsonParser, async function (req, res, next) {
  let Capacity = req.body.capacity;
  let PricePerDay = req.body.pricePerDay;
  let HotelId = req.body.HotelId;
  await roomService.create(Capacity, PricePerDay, HotelId);
  res.end();
});

//DELETE a room.
router.delete("/", jsonParser, async function (req, res, next) {
  let id = req.body.id;
  await roomService.deleteRoom(id);
  res.end();
});

module.exports = router;
