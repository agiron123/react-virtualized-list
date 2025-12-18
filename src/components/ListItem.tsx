import { memo } from 'react';

interface ListItemProps {
  name: string;
  index: number;
  onDelete: (index: number) => void;
}

const ListItem = memo(({ name, index, onDelete }: ListItemProps) => {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-base-300 hover:bg-base-200 transition-colors">
      <span className="text-base-content">{name}</span>
      <button
        className="btn btn-sm btn-error"
        onClick={() => onDelete(index)}
        aria-label={`Delete ${name}`}
      >
        Delete
      </button>
    </div>
  );
});

ListItem.displayName = 'ListItem';

export default ListItem;

