interface CategoryFilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <section className="mb-8">
      <h3 className="text-xs font-semibold text-pink-300/40 uppercase tracking-widest mb-3">
        หมวดหมู่ตัวละคร
      </h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              selected === cat
                ? 'bg-pink-500 border-pink-400 text-white shadow-lg shadow-pink-500/25 scale-105'
                : 'bg-pink-950/10 border-pink-500/10 text-pink-200/60 hover:bg-pink-500/10 hover:text-white hover:border-pink-500/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}
