import { Bookmark } from "@/src/types/bookmark";

type BookmarkItemProps = {
  bookmark: Bookmark;
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: string) => void;
};

export function BookmarkItem({ bookmark, onEdit, onDelete }: BookmarkItemProps) {
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-800">{bookmark.title}</h3>
          <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
            {bookmark.url}
          </a>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => onEdit(bookmark)} className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100">
            Wijzigen
          </button>
          <button type="button" onClick={() => onDelete(bookmark.id)} className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700">
            Verwijderen
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {bookmark.tags.length > 0 ? bookmark.tags.map((tag) => <span key={`${bookmark.id}-${tag}`} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">#{tag}</span>) : <span className="text-xs text-slate-500">Geen tags</span>}
      </div>
    </li>
  );
}
