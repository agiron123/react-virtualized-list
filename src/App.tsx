import { useState, useCallback } from 'react';
import { faker } from '@faker-js/faker';
import VirtualizedList from './components/VirtualizedList';
import ListItem from './components/ListItem';

interface Person {
  id: string;
  name: string;
}

const ITEM_HEIGHT = 60;
const CONTAINER_HEIGHT = 600;

function App() {
  const [items, setItems] = useState<Person[]>(() => {
    // Generate initial 100 items
    return Array.from({ length: 100 }, () => ({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
    }));
  });

  const [quantity, setQuantity] = useState<string>('10');

  const handleAdd = useCallback(() => {
    const count = parseInt(quantity, 10);
    if (isNaN(count) || count <= 0) {
      return;
    }

    const newItems = Array.from({ length: count }, () => ({
      id: faker.string.uuid(),
      name: faker.person.fullName(),
    }));

    setItems((prev) => [...prev, ...newItems]);
  }, [quantity]);

  const handleDelete = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const renderItem = useCallback(
    (item: Person, index: number) => (
      <ListItem
        name={item.name}
        index={index}
        onDelete={handleDelete}
      />
    ),
    [handleDelete]
  );

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h1 className="card-title text-3xl mb-4">Virtualized List</h1>
            
            <div className="flex gap-4 mb-6">
              <input
                type="number"
                placeholder="Quantity"
                className="input input-bordered w-32"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                min="1"
              />
              <button
                className="btn btn-primary"
                onClick={handleAdd}
              >
                Add Items
              </button>
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-sm text-base-content/70">
                  Total items: {items.length}
                </span>
              </div>
            </div>

            <div className="card bg-base-200">
              <VirtualizedList
                items={items}
                itemHeight={ITEM_HEIGHT}
                containerHeight={CONTAINER_HEIGHT}
                renderItem={renderItem}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
