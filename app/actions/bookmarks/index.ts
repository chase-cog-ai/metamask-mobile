export interface Bookmark {
  url: string;
  name: string;
}

export interface AddBookmarkAction {
  type: 'ADD_BOOKMARK';
  bookmark: Bookmark;
}

export interface RemoveBookmarkAction {
  type: 'REMOVE_BOOKMARK';
  bookmark: RemovableBookmark;
}

// Callers pass whole autocomplete results; only `url` is used
export type RemovableBookmark = object & { url?: string };

export type BookmarksAction = AddBookmarkAction | RemoveBookmarkAction;

export function addBookmark(bookmark: Bookmark): AddBookmarkAction {
  return {
    type: 'ADD_BOOKMARK',
    bookmark,
  };
}

export function removeBookmark<T extends RemovableBookmark>(
  bookmark: T,
): RemoveBookmarkAction {
  return {
    type: 'REMOVE_BOOKMARK',
    bookmark,
  };
}
