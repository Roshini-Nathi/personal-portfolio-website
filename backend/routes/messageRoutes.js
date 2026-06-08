const express = require("express");
const router = express.Router();

const Message = require("../models/Message");

router.post("/", async (req, res) => {
    const message = new Message(req.body);
    await message.save();
    res.json({
        success: true,
        message: "Message saved successfully"
    });
});

module.exports = router;