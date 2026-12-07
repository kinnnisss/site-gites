import { galleryAlbums, galleryPlaceholders } from "@/data/domain";
import { DomainPhoto } from "@/components/domain-photo";
import { GalleryAlbums } from "@/components/gallery-albums";
import { SectionHeading } from "@/components/section-heading";

export function Gallery() {
  const albums = galleryAlbums
    .map((album) => ({
      ...album,
      photos: album.photos.filter((photo) => photo.src && photo.alt),
    }))
    .filter((album) => album.photos.length > 0);
  const waitingForPhotos = albums.length === 0;
  return (
    <section
      id="galerie"
      tabIndex={-1}
      aria-labelledby="galerie-title"
      className="site-width section-space"
    >
      <SectionHeading
        id="galerie-title"
        eyebrow="Regards sur le domaine"
        centered
      >
        Galerie photographique
      </SectionHeading>
      <p className="section-intro">
        {waitingForPhotos
          ? "Les photographies du domaine seront bientôt disponibles. En attendant, découvrez les espaces qui seront présentés ici."
          : "Entrez dans chaque espace du domaine : choisissez un album pour découvrir toutes ses photographies."}
      </p>
      {waitingForPhotos ? (
        <div className="gallery-grid">
          {galleryPlaceholders.map((photo) => (
            <DomainPhoto
              key={photo.id}
              photo={photo}
              variant="gallery"
              sizes="(max-width: 767px) calc((100vw - 56px) / 2), (max-width: 1199px) calc((100vw - 88px) / 4), 275px"
            />
          ))}
        </div>
      ) : (
        <GalleryAlbums albums={albums} />
      )}
    </section>
  );
}
