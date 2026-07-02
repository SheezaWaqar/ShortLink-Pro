const express = require("express");

const router = express.Router();

const {
    shortenUrl,
    redirectUrl,
    getAllUrls,
    deleteUrl
} = require("../controllers/linkController");

router.post("/shorten", shortenUrl);

router.get("/links", getAllUrls);

router.delete("/delete/:id", deleteUrl);

router.get("/:shortCode", redirectUrl);

module.exports = router;