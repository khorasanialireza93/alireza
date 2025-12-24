import { Layers } from 'lucide-react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  materialCounts: Record<string, number>;
}

export function CategoryFilter({ 
  categories, 
  selectedCategory, 
  onCategoryChange,
  materialCounts 
}: CategoryFilterProps) {
  const totalCount = Object.values(materialCounts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <Layers className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg">Categories</h3>
      </div>
      
      <div className="space-y-2">
        <button
          onClick={() => onCategoryChange('All')}
          className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
            selectedCategory === 'All'
              ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
              : 'hover:bg-gray-50 text-gray-700'
          }`}
        >
          <div className="flex justify-between items-center">
            <span>All Materials</span>
            <span className={`text-sm ${
              selectedCategory === 'All' ? 'text-blue-600' : 'text-gray-500'
            }`}>
              {totalCount}
            </span>
          </div>
        </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
              selectedCategory === category
                ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-sm">{category}</span>
              <span className={`text-sm ${
                selectedCategory === category ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {materialCounts[category] || 0}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
