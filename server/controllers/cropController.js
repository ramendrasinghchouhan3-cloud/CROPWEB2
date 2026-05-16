const Crop = require("../models/Crop");

const addCrop = async (req, res) => {
    try {

       const newCrop = new Crop({

    cropName: req.body.cropName,

    farmerName: req.body.farmerName,

    season: req.body.season,

    landArea: req.body.landArea,

    production: req.body.production,

    fertilizerUsed: req.body.fertilizerUsed,

    investment: req.body.investment,

    revenue: req.body.revenue
});

        await newCrop.save();

        res.status(201).json({
            success: true,
            message: "Crop added successfully",
            data: newCrop
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });

    }
};

const getAllCrops = async (req, res) => {
    try {

        const crops = await Crop.find();

        res.status(200).json({
            success: true,
            count: crops.length,
            data: crops
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });

    }
};
const deleteCrop = async (req, res) => {
    try {

        const crop = await Crop.findByIdAndDelete(req.params.id);

        if (!crop) {
            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Crop deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });

    }
};
const updateCrop = async (req, res) => {
    try {

        const updatedCrop = await Crop.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedCrop) {
            return res.status(404).json({
                success: false,
                message: "Crop not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Crop updated successfully",
            data: updatedCrop
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        });

    }
};

module.exports = {
    addCrop,
    getAllCrops,
    deleteCrop,
    updateCrop
};