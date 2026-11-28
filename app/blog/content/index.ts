import type { ComponentType } from "react";
import { BestPhotoAlbumJournalApps } from "./BestPhotoAlbumJournalApps";
import { PhotoAlbumJournalForLifeChapters } from "./PhotoAlbumJournalForLifeChapters";

export const POST_CONTENT: Record<string, ComponentType> = {
  "best-photo-album-journal-apps": BestPhotoAlbumJournalApps,
  "photo-album-journal-baby-couple-travel-memories":
    PhotoAlbumJournalForLifeChapters,
};
