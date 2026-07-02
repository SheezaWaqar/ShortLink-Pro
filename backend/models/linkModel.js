const db = require("../config/db");

const createShortUrl = (originalUrl, shortCode, callback) => {
    const sql = "INSERT INTO links (original_url, short_code) VALUES (?, ?)";

    db.query(sql, [originalUrl, shortCode], callback);
};

const getOriginalUrl = (shortCode, callback) => {
    const sql = "SELECT * FROM links WHERE short_code = ?";

    db.query(sql, [shortCode], callback);
};

const incrementClicks = (shortCode) => {
    const sql = "UPDATE links SET clicks = clicks + 1 WHERE short_code = ?";

    db.query(sql, [shortCode], () => {});
};

const getAllLinks = (callback) => {
    const sql = "SELECT * FROM links ORDER BY id DESC";

    db.query(sql, callback);
};

const deleteLink = (id, callback) => {
    const sql = "DELETE FROM links WHERE id = ?";

    db.query(sql, [id], callback);
};

module.exports = {
    createShortUrl,
    getOriginalUrl,
    incrementClicks,
    getAllLinks,
    deleteLink
};