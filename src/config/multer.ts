import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, "uploads/");
    },
    filename: (req, file, callback) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1e9);

        callback(
            null,
            uniqueName + path.extname(file.originalname)
        );
    },
});

export const upload = multer({ storage });
