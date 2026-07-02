const { nanoid } = require("nanoid");

function generateCode() {
    return nanoid(6); // Example: aB12Xz
}

module.exports = generateCode;