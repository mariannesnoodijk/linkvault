"use client";

import { useMemo, useState } from "react";
import { BookmarkForm } from "@/src/components/BookmarkForm";
import { BookmarkList } from "@/src/components/BookmarkList";
import { TagFilter } from "@/src/components/TagFilter";
import { Bookmark, BookmarkFormValues } from "@/src/types/bookmark";

const initialBookmarks: Bookmark[] = [
  { id: "1", title: "Next.js Docs", url: "https://nextjs.org/docs", tags: ["development", "react"], createdAt: "2026-04-22T08:30:00.000Z" },
  { id: "2", title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/", tags: ["development", "typescript"], createdAt: "2026-04-22T08:35:00.000Z" },
  { id: "3", title: "Tailwind CSS", url: "https://tailwindcss.com/docs", tags: ["design", "css"], createdAt: "2026-04-22T08:40:00.000Z" },
];

export default function Home() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null);

  const allTags = useMemo(() => Array.from(new Set(bookmarks.flatMap((bookmark) => bookmark.tags))).sort(), [bookmarks]);
  const filteredBookmarks = useMemo(
    () => (activeTag ? bookmarks.filter((bookmark) => bookmark.tags.includes(activeTag)) : bookmarks),
    [bookmarks, activeTag],
  );

  const handleAddBookmark = (values: BookmarkFormValues) => {
    const nextBookmark: Bookmark = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...values };
    setBookmarks((currentBookmarks) => [nextBookmark, ...currentBookmarks]);
  };

  const handleUpdateBookmark = (values: BookmarkFormValues) => {
    if (!editingBookmark) return;
    setBookmarks((currentBookmarks) => currentBookmarks.map((bookmark) => (bookmark.id === editingBookmark.id ? { ...bookmark, ...values } : bookmark)));
    setEditingBookmark(null);
  };

  const handleDeleteBookmark = (id: string) => {
    setBookmarks((currentBookmarks) => currentBookmarks.filter((bookmark) => bookmark.id !== id));
    if (editingBookmark?.id === id) setEditingBookmark(null);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <section className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800">LinkVault</h1>
          <p className="text-slate-600">Beheer je bookmarks met tags, filters en snelle bewerkingen.</p>
        </header>
        <BookmarkForm
          key={editingBookmark?.id ?? "create"}
          submitLabel={editingBookmark ? "Bookmark opslaan" : "Bookmark toevoegen"}
          initialValues={editingBookmark ? { title: editingBookmark.title, url: editingBookmark.url, tags: editingBookmark.tags } : undefined}
          onSubmit={editingBookmark ? handleUpdateBookmark : handleAddBookmark}
          onCancel={editingBookmark ? () => setEditingBookmark(null) : undefined}
        />
        <TagFilter tags={allTags} activeTag={activeTag} onChange={setActiveTag} />
        <BookmarkList bookmarks={filteredBookmarks} onEdit={setEditingBookmark} onDelete={handleDeleteBookmark} />
      </section>
    </main>
  );
}
