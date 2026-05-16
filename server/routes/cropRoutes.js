const express = require("express");

const router = express.Router();

const {
    addCrop,
    getAllCrops,
    deleteCrop,
    updateCrop
} = require("../controllers/cropController");

router.post("/addCrop", addCrop);

router.get("/getCrops", getAllCrops);
router.delete("/deleteCrop/:id", deleteCrop);
router.put("/updateCrop/:id", updateCrop);
module.exports = router;