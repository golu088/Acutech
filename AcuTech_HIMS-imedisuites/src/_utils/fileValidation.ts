export type AllowedUploadType = "IMAGE" | "PDF";

const IMAGE_EXT = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const MAX_IMAGE_SIZE = 3 * 1024 * 1024; 
const MAX_PDF_SIZE   = 5 * 1024 * 1024;

export function validateFileByType(
  file: File,
  allowedType: AllowedUploadType
): { isValid: boolean; message?: string } {

  if (!file) {
    return { isValid: false, message: "No file selected" };
  }

  if (allowedType === "IMAGE") {
    if (!IMAGE_EXT.includes(file.type)) {
      return { isValid: false, message: "Only image files are allowed" };
    }

    if (file.size > MAX_IMAGE_SIZE) {
      return { isValid: false, message: "Image size must be ≤ 3 MB" };
    }
  }

  if (allowedType === "PDF") {
    if (file.type !== "application/pdf") {
      return { isValid: false, message: "Only PDF files are allowed" };
    }

    if (file.size > MAX_PDF_SIZE) {
      return { isValid: false, message: "PDF size must be ≤ 4 MB" };
    }
  }

  return { isValid: true };
}
