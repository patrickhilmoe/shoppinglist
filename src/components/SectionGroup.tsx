import { useState } from "react";
import type { ShoppingItem as ShoppingItemType, Section } from "../types";
import { ShoppingItem } from "./ShoppingItem";

const SECTION_HEADER_COLORS: Record<Section, string> = {
  "The Side": "bg-blue-500",
  Back: "bg-purple-500",
  Middle: "bg-yellow-500",
  Frozen: "bg-cyan-500",
  Produce: "bg-green-500",
};

const SECTION_RING_COLORS: Record<Section, string> = {
  "The Side": "focus:ring-blue-400",
  Back: "focus:ring-purple-400",
  Middle: "focus:ring-yellow-400",
  Frozen: "focus:ring-cyan-400",
  Produce: "focus:ring-green-400",
};

const SECTION_BUTTON_COLORS: Record<Section, string> = {
  "The Side": "bg-blue-500 hover:bg-blue-600",
  Back: "bg-purple-500 hover:bg-purple-600",
  Middle: "bg-yellow-500 hover:bg-yellow-600",
  Frozen: "bg-cyan-500 hover:bg-cyan-600",
  Produce: "bg-green-500 hover:bg-green-600",
};

interface Props {
  section: Section;
  items: ShoppingItemType[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (name: string, section: Section) => void;
}

export function SectionGroup({ section, items, onToggle, onDelete, onAdd }: Props) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, section);
    setName("");
  };

  return (
    <div className="rounded-xl overflow-hidden shadow-sm flex flex-col">
      <div className={`px-3 py-2 ${SECTION_HEADER_COLORS[section]}`}>
        <h2 className="text-xs font-bold uppercase tracking-widest text-white">
          {section}
        </h2>
      </div>
      <div className="bg-white flex-1 flex flex-col p-3 gap-2">
        <ul className="space-y-1 flex-1">
          {items.map((item) => (
            <ShoppingItem
              key={item.id}
              item={item}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
        <form onSubmit={handleSubmit} className="flex gap-1">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Add item..."
            className={`flex-1 min-w-0 px-2 py-1.5 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:border-transparent ${SECTION_RING_COLORS[section]}`}
          />
          <button
            type="submit"
            className={`px-2 py-1.5 text-white text-sm rounded-md transition-colors ${SECTION_BUTTON_COLORS[section]}`}
            aria-label={`Add to ${section}`}
          >
            +
          </button>
        </form>
      </div>
    </div>
  );
}
