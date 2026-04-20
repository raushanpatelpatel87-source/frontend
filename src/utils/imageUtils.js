const BACKEND_URL = "http://localhost:5000";
const PLACEHOLDER_IMAGE = "https://via.placeholder.com/150";

export const getImageSrc = (image) => {
  if (!image) return PLACEHOLDER_IMAGE;
  if (image.startsWith("http")) return image;
  if (image.startsWith("/")) return `${BACKEND_URL}${image}`;
  return `${BACKEND_URL}/${image}`;
};
