export const uploadImage = async (file: File,filename:string="image"): Promise<string> => {
  const formData = new FormData();

  formData.append("key", process.env.NEXT_PUBLIC_IMGBB_API_KEY!);
  formData.append(filename, file);

  const res = await fetch("https://api.imgbb.com/1/upload", {
    method: "POST",
    body: formData,
  });

  const result = await res.json();

  if (!result.success) {
    throw new Error("Image upload failed");
  }

  return result.data.url;
};