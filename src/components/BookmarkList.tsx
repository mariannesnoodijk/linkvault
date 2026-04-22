import { Bookmark } from "@/src/types/bookmark";
import { BookmarkItem } from "@/src/components/BookmarkItem";

type BookmarkListProps = {
  bookmarks: Bookmark[];
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
};

export function BookmarkList({ bookmarks, onEdit, onDelete }: BookmarkListProps) {
  if (bookmarks.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
        Geen bookmarks gevonden voor deze filter.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {bookmarks.map((bookmark) => (
        <BookmarkItem key={bookmark.id} bookmark={bookmark} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}
