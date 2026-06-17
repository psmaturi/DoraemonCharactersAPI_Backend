const express = require("express");
const router = express.Router();

const multer = require("multer");

const {
    addCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter
} = require("../controller/doraemonController");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({
    storage
});

router.post("/add/character", upload.single("image"), addCharacter);

router.get("/characters", getAllCharacters);

router.get("/characters/:id", getCharacterById);

router.put("/characters/:id", updateCharacter);

router.delete("/characters/:id", deleteCharacter);

module.exports = router;