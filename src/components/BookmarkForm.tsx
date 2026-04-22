"use client";

import { FormEvent, useState } from "react";
import { BookmarkFormValues } from "@/src/types/bookmark";

type BookmarkFormProps = {
  initialValues?: BookmarkFormValues;
  submitLabel: string;
  onSubmit: (values: BookmarkFormValues) => void;
  onCancel?: () => void;
};

const emptyValues: BookmarkFormValues = { title: "", url: "", tags: [] };

export function BookmarkForm({
  initialValues = emptyValues,
  submitLabel,
  onSubmit,
  onCancel,
}: BookmarkFormProps) {
  const isEditMode = Boolean(onCancel);
  const [title, setTitle] = useState(initialValues.title);
  const [url, setUrl] = useState(initialValues.url);
  const [tagsText, setTagsText] = useState(initialValues.tags.join(", "));
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !url.trim()) return setError("Titel en URL zijn verplicht.");
    try {
      new URL(url.trim());
    } catch {
      return setError("Voer een geldige URL in, bijvoorbeeld https://example.com.");
    }

    const tags = tagsText
      .split(",")
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean);

    onSubmit({ title: title.trim(), url: url.trim(), tags });
    setError("");
    if (!isEditMode) {
      setTitle("");
      setUrl("");
      setTagsText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <label className="flex flex-col gap-1 text-sm font-medium text-slate-800">Titel<input value={title} onChange={(event) => setTitle(event.target.value)} className="rounded-md border border-slate-300 px-3 py-2 text-slate-800 outline-none ring-blue-600/20 focus:ring" /></label>
      <label className="flex flex-col gap-1 text-sm font-medium text-slate-800">URL<input value={url} onChange={(event) => setUrl(event.target.value)} className="rounded-md border border-slate-300 px-3 py-2 text-slate-800 outline-none ring-blue-600/20 focus:ring" placeholder="https://..." /></label>
      <label className="flex flex-col gap-1 text-sm font-medium text-slate-800">Tags (komma-gescheiden)<input value={tagsText} onChange={(event) => setTagsText(event.target.value)} className="rounded-md border border-slate-300 px-3 py-2 text-slate-800 outline-none ring-blue-600/20 focus:ring" placeholder="werk, lezen, tools" /></label>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="flex gap-2">
        <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700">{submitLabel}</button>
        {onCancel ? <button type="button" onClick={onCancel} className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">Annuleren</button> : null}
      </div>
    </form>
  );
}
