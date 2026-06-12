const CryptoJS = require('crypto-js');
require('dotenv').config();

const SECRET_KEY = process.env.ENCRYPTION_KEY || 'default_secret_key';

const encrypt = (text) => {
    return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
};

const decrypt = (cipherText) => {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};

module.exports = { encrypt, decrypt };
