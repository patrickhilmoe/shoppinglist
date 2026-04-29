import type { ShoppingItem, Section } from "../types";
import { SECTIONS } from "../types";
import { SectionGroup } from "./SectionGroup";

interface Props {
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (name: string, section: Section) => void;
}

export function ShoppingList({ items, onToggle, onDelete, onAdd }: Props) {
  const groupedItems = SECTIONS.map((section) => ({
    section,
    items: items.filter((item) => item.section === section),
  }));

  return (
    <div className="grid grid-rows-5 gap-3 items-start">
      {groupedItems.map(({ section, items }) => (
        <SectionGroup
          key={section}
          section={section}
          items={items}
          onToggle={onToggle}
          onDelete={onDelete}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}
