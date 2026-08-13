import cloudinary from "../config/cloudinary";
import { UploadApiResponse } from "cloudinary";
import sharp from "sharp";

export const uploadImageToCloudinary = async (
  imageBuffer: Buffer,
  folder = "products",
): Promise<UploadApiResponse> => {
  // Resize with sharp
  const resizedImage = await sharp(imageBuffer)
    .resize(800, 800, { fit: "inside" })
    .toFormat("jpeg")
    .toBuffer();

  // Upload to cloudinary using stream
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        resolve(result as UploadApiResponse);
      },
    );

    uploadStream.end(resizedImage);
  });
};
