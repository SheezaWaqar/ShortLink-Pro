const generateCode = require("../utils/generateCode");
const linkModel = require("../models/linkModel");

const shortenUrl = (req, res) => {
    const { originalUrl } = req.body;

    const shortCode = generateCode();

    linkModel.createShortUrl(originalUrl, shortCode, (err) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json({
            message: "URL Shortened Successfully",
            originalUrl,
            shortCode,
            shortUrl: `http://localhost:3000/api/${shortCode}`
        });

    });
};

const redirectUrl = (req, res) => {

    const shortCode = req.params.shortCode;

    linkModel.getOriginalUrl(shortCode, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Short URL Not Found"
            });
        }

        linkModel.incrementClicks(shortCode);

        res.redirect(result[0].original_url);

    });

};

const getAllUrls = (req, res) => {

    linkModel.getAllLinks((err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json(result);

    });

};

const deleteUrl = (req, res) => {

    const id = req.params.id;

    linkModel.deleteLink(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "URL Not Found"
            });
        }

        res.json({
            message: "URL Deleted Successfully"
        });

    });

};

module.exports = {
    shortenUrl,
    redirectUrl,
    getAllUrls,
    deleteUrl
};