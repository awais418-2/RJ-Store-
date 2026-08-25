import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret);

if (isCloudinaryConfigured) {
  cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret });
}

export async function uploadImageToCloudinary(dataUri: string) {
  if (!isCloudinaryConfigured) {
    throw new Error("Cloudinary is not configured. Ask admin to set environment variables.");
  }

  const result = await cloudinary.uploader.upload(dataUri, {
    folder: "rj-store-products",
  });

  return result.secure_url;
}
