import type { ShoppingItem } from "../types";

interface Props {
  items: ShoppingItem[];
}

export function Header({ items }: Props) {
  const completed = items.filter((i) => i.completed).length;
  const total = items.length;

  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-gray-800">Shopping List</h1>
      {total > 0 && (
        <span className="text-sm text-gray-500 font-medium">
          {completed}/{total} done
        </span>
      )}
    </header>
  );
}
