type TagFilterProps = {
  tags: string[];
  activeTag: string | null;
  onChange: (tag: string | null) => void;
};

export function TagFilter({ tags, activeTag, onChange }: TagFilterProps) {
  return (
    <section className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={`rounded-full px-3 py-1 text-sm transition ${
          activeTag === null ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700 hover:bg-slate-300"
        }`}
      >
        Alles
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => onChange(tag)}
          className={`rounded-full px-3 py-1 text-sm transition ${
            activeTag === tag ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700 hover:bg-slate-300"
          }`}
        >
          #{tag}
        </button>
      ))}
    </section>
  );
}
