import Image from "next/image";
import type { Media } from "@/data/profile";

export function EditorialMedia({ label, photo, sizes }: { label: string; photo?: Media; sizes: string }) {
  return (
    <figure className="editorial-media" data-placeholder={!photo || undefined}>
      {photo ? (
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} />
      ) : (
        <figcaption>{label} — placeholder</figcaption>
      )}
    </figure>
  );
}
