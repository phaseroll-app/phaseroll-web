import type { ComponentType } from "react";
import { BestPhotoAlbumJournalApps } from "./BestPhotoAlbumJournalApps";
import { HowToCreatePhotoJournal } from "./HowToCreatePhotoJournal";
import { PhotoAlbumJournalForLifeChapters } from "./PhotoAlbumJournalForLifeChapters";

export const POST_CONTENT: Record<string, ComponentType> = {
  "best-photo-album-journal-apps": BestPhotoAlbumJournalApps,
  "photo-album-journal-baby-couple-travel-memories":
    PhotoAlbumJournalForLifeChapters,
  "how-to-create-your-own-photo-journal": HowToCreatePhotoJournal,
};
