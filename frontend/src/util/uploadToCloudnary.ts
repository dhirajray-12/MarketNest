export async function uploadToCloudinary(file: File | null | undefined): Promise<string> {
  if (!file) return "";

  const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;
  if (!cloudName || !uploadPreset) {
    throw new Error("Configure the Cloudinary cloud name and upload preset to upload images.");
  }

  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", uploadPreset);

  const response = await fetch("https://api.cloudinary.com/v1_1/" + encodeURIComponent(cloudName) + "/image/upload", {
    method: "POST",
    body: data,
  });
  if (!response.ok) throw new Error("Image upload failed.");
  const result: { secure_url: string } = await response.json();
  return result.secure_url;
}
