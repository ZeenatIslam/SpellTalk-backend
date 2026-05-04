const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({ storage });

module.exports = upload;
//Simple. Bas file RAM me ayegi.