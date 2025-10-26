import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';

const uploadDir = './uploads';
if (!existsSync(uploadDir)) {
  mkdirSync(uploadDir);
}

export const storage = diskStorage({
  destination: './uploads', // folder to save files
  filename: (req, file, cb) => {
    // Generate a unique name with original extension
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileExtName = extname(file.originalname);
    cb(null, `${uniqueSuffix}${fileExtName}`);
  },
});

