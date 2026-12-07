import previews from "@/data/photo-previews.json";

const photoPreviews: Readonly<Record<string, string>> = previews;

export function getPhotoPreview(src: string): string | undefined {
  return photoPreviews[src];
}
