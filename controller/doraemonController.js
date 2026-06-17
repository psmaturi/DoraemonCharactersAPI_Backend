const Doraemon = require("../models/Doraemon");

exports.addCharacter = async (req, res) => {
    try {

       const character = await Doraemon.create({
    name: req.body.name,
    age: req.body.age,
    role: req.body.role,
    description: req.body.description,
    image: req.file.path
});

        res.status(201).json({
            message: "Character added successfully",
            character
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

exports.getAllCharacters = async (req, res) => {

    try {

        const characters = await Doraemon.find();

        res.status(200).json({
            message: "All Doraemon characters",
            characters
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

exports.getCharacterById = async (req, res) => {

    try {

        const character = await Doraemon.findById(req.params.id);

        res.status(200).json({
            message: "Character details",
            character
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

exports.updateCharacter = async (req, res) => {

    try {

        const character = await Doraemon.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Character updated",
            character
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

exports.deleteCharacter = async (req, res) => {

    try {

        await Doraemon.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Character deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};