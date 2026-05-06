import { useItems } from "./hooks/useItems";
import { useAutoClear } from "./hooks/useAutoClear";
import { Header } from "./components/Header";
import { ShoppingList } from "./components/ShoppingList";
import { MealPlannerSidebar } from "./components/MealPlannerSidebar";

function App() {
  const { items, loading, addItem, toggleItem, deleteItem } = useItems();
  const { cleared } = useAutoClear();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <Header items={items} />

        {cleared && (
          <div className="bg-green-100 text-green-700 text-sm px-4 py-2 rounded-lg text-center">
            Previous list was cleared automatically
          </div>
        )}

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        ) : (
          <ShoppingList
            items={items}
            onToggle={toggleItem}
            onDelete={deleteItem}
            onAdd={addItem}
          />
        )}
      </div>

      <MealPlannerSidebar />
    </div>
  );
}

export default App;
