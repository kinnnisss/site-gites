"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DomainPhoto, GalleryAlbum } from "@/data/domain";
import { Icon } from "@/components/icon";
import { getPhotoPreview } from "@/lib/photo-previews";

function viewerSizes(photo: DomainPhoto): string {
  return photo.orientation === "portrait"
    ? "(max-width: 599px) calc(100vw - 24px), (max-height: 540px) calc((100vh - 24px) * 0.75), (max-width: 1023px) 70vw, 640px"
    : "(max-width: 599px) calc(100vw - 24px), (max-height: 540px) calc(100vw - 300px), (max-width: 1023px) 90vw, 1060px";
}

const preparedPhotos = new Set<string>();

/** Même srcset que la visionneuse : le navigateur réutilise son cache. */
function preparePhoto(photo: DomainPhoto) {
  const sizes = viewerSizes(photo);
  const key = `${photo.src}:${window.innerWidth}:${window.innerHeight}:${window.devicePixelRatio}`;
  if (preparedPhotos.has(key)) return;
  preparedPhotos.add(key);
  const { props } = getImageProps({ src: photo.src, alt: "", fill: true, sizes });
  const image = new window.Image();
  image.fetchPriority = "low";
  image.decoding = "async";
  image.sizes = sizes;
  image.srcset = props.srcSet ?? "";
  image.onerror = () => { preparedPhotos.delete(key); };
  image.src = props.src;
}

function AlbumImage({
  photo,
  sizes,
  thumbnail = false,
  fullSize = false,
}: {
  photo: DomainPhoto;
  sizes: string;
  thumbnail?: boolean;
  fullSize?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const preview = getPhotoPreview(photo.src);

  return (
    <span className="album-image" aria-busy={!loaded && !failed}>
      {!failed && (
        <Image
          src={photo.src}
          alt={thumbnail ? "" : photo.alt}
          fill
          sizes={sizes}
          placeholder={preview ? "blur" : "empty"}
          blurDataURL={preview}
          loading={fullSize ? "eager" : "lazy"}
          fetchPriority={fullSize ? "high" : "auto"}
          style={{
            objectFit: fullSize ? "contain" : "cover",
            objectPosition: fullSize ? "center" : photo.objectPosition,
          }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <span className="album-image-status">
          <Icon name="camera" />
          <span className={thumbnail ? "sr-only" : ""}>
            Photographie indisponible
          </span>
        </span>
      )}
    </span>
  );
}

function AlbumViewer({
  album,
  onClose,
  returnFocusTo,
}: {
  album: GalleryAlbum;
  onClose: () => void;
  returnFocusTo: HTMLButtonElement | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const selectedThumbnail = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const photo = album.photos[index];
  const hasMultiplePhotos = album.photos.length > 1;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previousOverflow = document.documentElement.style.overflow;
    element.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      element.close();
      document.documentElement.style.overflow = previousOverflow;
      returnFocusTo?.focus({ preventScroll: true });
    };
  }, [returnFocusTo]);

  useEffect(() => {
    selectedThumbnail.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "instant",
    });
  }, [index]);

  useEffect(() => {
    if (!hasMultiplePhotos) return;
    preparePhoto(album.photos[(index + 1) % album.photos.length]);
    preparePhoto(album.photos[(index - 1 + album.photos.length) % album.photos.length]);
  }, [album, index, hasMultiplePhotos]);

  function changePhoto(direction: number) {
    setIndex((current) => (current + direction + album.photos.length) % album.photos.length);
  }

  return (
    <dialog
      ref={dialog}
      className="album-viewer"
      aria-labelledby="album-viewer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Tab") {
          const buttons = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"),
          ).filter((button) => button.getClientRects().length > 0);
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          changePhoto(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <header className="album-viewer-header">
        <div>
          <p className="album-viewer-eyebrow">Le domaine en images</p>
          <h3 id="album-viewer-title">{album.title}</h3>
        </div>
        <button type="button" className="album-close" onClick={onClose} aria-label="Fermer l’album">
          <span>Fermer</span>
          <span aria-hidden="true" className="album-close-cross">×</span>
        </button>
      </header>

      <figure className="album-viewer-figure">
        <div
          className="album-viewer-photo"
          onTouchStart={(event) => {
            touchStart.current = event.touches.length === 1
              ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
              : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start || event.touches.length > 0 || !event.changedTouches[0]) return;
            const deltaX = event.changedTouches[0].clientX - start.x;
            const deltaY = event.changedTouches[0].clientY - start.y;
            if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
              changePhoto(deltaX < 0 ? 1 : -1);
            }
          }}
        >
          <AlbumImage key={photo.id} photo={photo} sizes={viewerSizes(photo)} fullSize />
        </div>
        <figcaption className="album-viewer-caption">
          <button
            type="button"
            className="album-arrow album-arrow-previous"
            aria-label="Photo précédente"
            onClick={() => changePhoto(-1)}
            disabled={!hasMultiplePhotos}
          >
            <Icon name="arrow" />
          </button>
          <div aria-live="polite" aria-atomic="true" className="album-viewer-label">
            <p className="album-photo-counter">Photo {index + 1} sur {album.photos.length}</p>
            <p>{photo.label}</p>
          </div>
          <button
            type="button"
            className="album-arrow"
            aria-label="Photo suivante"
            onClick={() => changePhoto(1)}
            disabled={!hasMultiplePhotos}
          >
            <Icon name="arrow" />
          </button>
        </figcaption>
      </figure>

      <div className="album-thumbnails" role="group" aria-label="Choisir une photographie">
        {album.photos.map((item, photoIndex) => (
          <button
            key={item.id}
            ref={photoIndex === index ? selectedThumbnail : undefined}
            type="button"
            className="album-thumbnail"
            aria-label={`Photo ${photoIndex + 1} : ${item.label}`}
            aria-current={photoIndex === index ? "true" : undefined}
            onClick={() => setIndex(photoIndex)}
          >
            <AlbumImage photo={item} sizes="(max-width: 767px) 48px, 60px" thumbnail />
          </button>
        ))}
      </div>
    </dialog>
  );
}

export function GalleryAlbums({ albums }: { albums: readonly GalleryAlbum[] }) {
  const [selection, setSelection] = useState<{
    album: GalleryAlbum;
    opener: HTMLButtonElement;
  } | null>(null);

  return (
    <>
      <div className="gallery-albums">
        {albums.map((album) => (
          <article key={album.id} className="album-card">
            <button
              type="button"
              className="album-card-button"
              aria-haspopup="dialog"
              aria-label={`Découvrir l’album ${album.title}, ${album.photos.length} photos`}
              onPointerEnter={() => preparePhoto(album.photos[0])}
              onFocus={() => preparePhoto(album.photos[0])}
              onClick={(event) => {
                setSelection({ album, opener: event.currentTarget });
              }}
            >
              <span className="album-cover">
                <AlbumImage
                  key={album.photos[0].id}
                  photo={album.photos[0]}
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 959px) calc((100vw - 64px) / 2), 438px"
                />
                <span className="album-count"><Icon name="camera" />{album.photos.length} photos</span>
              </span>
              <span className="album-card-copy">
                <span className="album-card-title">{album.title}</span>
                <span className="album-card-description">{album.description}</span>
                <span className="album-card-link">Découvrir les photos <Icon name="arrow" /></span>
              </span>
            </button>
          </article>
        ))}
      </div>
      {selection && (
        <AlbumViewer
          key={selection.album.id}
          album={selection.album}
          onClose={() => setSelection(null)}
          returnFocusTo={selection.opener}
        />
      )}
    </>
  );
}
