const express = require("express");
const Room = require("../models/room");
const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const room = await Room.create(req.body);
        res.status(201).json(room);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

module.exports = router;