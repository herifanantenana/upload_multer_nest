import { BadRequestException } from "@nestjs/common";
import { Request } from "express";
import { diskStorage, FileFilterCallback } from "multer";
import { extname } from "path";
import { join } from "path/win32";

export const mp3FileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
): void => {
  if (
    typeof file.originalname !== "string" ||
    !file.originalname.match(/\.(mp3)$/)
  ) {
    cb(null, false);
    throw new BadRequestException("Only MP3 files are allowed!");
  }

  if (
    typeof file.mimetype !== "string" ||
    (file.mimetype !== "audio/mpeg" && file.mimetype !== "audio/mp3")
  ) {
    cb(null, false);
    throw new BadRequestException("Invalid MIME type for MP3 file!");
  }

  cb(null, true);
};

export const imageFileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
    cb(null, false);
    throw new BadRequestException("Only image files are allowed!");
  }
  if (
    file.mimetype !== "image/jpeg" &&
    file.mimetype !== "image/png" &&
    file.mimetype !== "image/gif"
  ) {
    cb(null, false);
    throw new BadRequestException("Invalid MIME type for image file!");
  }
  cb(null, true);
};

export const musicStorage = diskStorage({
  destination: join(process.cwd(), "uploads", "music"),
  filename: (req: Request, file: Express.Multer.File, cb) => {
    const userId = (req.user as { id: string }).id || "unknown_user";
    const timestamp = Date.now();

    const originalName = file.originalname.replace(/\s+/g, "_");
    const sanitizedName = originalName.replace(/[^a-zA-Z0-9._-]/g, "");
    const fileName = `${userId}_${timestamp}_${sanitizedName}`;

    cb(null, fileName);
  },
});

export const coverArtStorage = diskStorage({
  destination: join(process.cwd(), "uploads", "music", "cover"),
  filename: (req: Request, file: Express.Multer.File, cb) => {
    const userId = (req.user as { id: string }).id || "unknown_user";
    const timestamp = Date.now();
    const extension = extname(file.originalname);
    const filename = `cover_${userId}_${timestamp}${extension}`;
    cb(null, filename);
  },
});

export const fileSizeLimit = {
  music: 10 * 1024 * 1024, // 10 MB
  coverArt: 5 * 1024 * 1024, // 5 MB
};
