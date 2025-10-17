const multer = require('multer');

const storage = multer.memoryStorage();

const fileFilter = (req, file , cb) => {
    const allowedMIMETypes = [
        "image/svg+xml",
        "image/png",
        "image/jpeg",
        "iamge/pbg",
        "audio/mpeg",
        "audio/wav",
        "audio/flac", 
    ];

    if(allowedMIMETypes.includes(file.mimetype)) {
        cb(null, true);
    }else {
        cb(new Error("Only images and audio filed are allowed!"), false);
    }
}

const upload =  multer({
    storage: storage,
    fileFilter: fileFilter,
    limits:  {
        fileSize: 100 *1024 *1024,
    },
});

module.exports = upload;