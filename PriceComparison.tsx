import { useState, useMemo } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { Material } from '../App';

interface PriceComparisonProps {
  materials: Material[];
}

export function PriceComparison({ materials }: PriceComparisonProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(materials.map(m => m.category))).sort()];
  }, [materials]);

  const filteredMaterials = useMemo(() => {
    if (selectedCategory === 'All') return materials;
    return materials.filter(m => m.category === selectedCategory);
  }, [materials, selectedCategory]);

  const stats = useMemo(() => {
    if (filteredMaterials.length === 0) return null;

    const prices = filteredMaterials.map(m => m.price);
    const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);

    const mostExpensive = filteredMaterials.find(m => m.price === maxPrice);
    const cheapest = filteredMaterials.find(m => m.price === minPrice);

    return { avgPrice, maxPrice, minPrice, mostExpensive, cheapest };
  }, [filteredMaterials]);

  // Group materials by price ranges
  const priceRanges = useMemo(() => {
    const ranges = {
      'Under $10': filteredMaterials.filter(m => m.price < 10),
      '$10 - $50': filteredMaterials.filter(m => m.price >= 10 && m.price < 50),
      '$50 - $100': filteredMaterials.filter(m => m.price >= 50 && m.price < 100),
      'Over $100': filteredMaterials.filter(m => m.price >= 100)
    };
    return ranges;
  }, [filteredMaterials]);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl">Price Comparison & Analytics</h2>
        </div>

        <p className="text-gray-600 mb-6">
          Compare prices across different material categories and suppliers
        </p>

        {/* Category Filter */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-2">Filter by Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-green-600" />
                <h3 className="text-sm text-green-800">Lowest Price</h3>
              </div>
              <div className="text-3xl text-green-700 mb-2">
                ${stats.minPrice.toFixed(2)}
              </div>
              {stats.cheapest && (
                <div className="text-sm text-green-600">
                  {stats.cheapest.name}
                </div>
              )}
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm text-blue-800">Average Price</h3>
              </div>
              <div className="text-3xl text-blue-700 mb-2">
                ${stats.avgPrice.toFixed(2)}
              </div>
              <div className="text-sm text-blue-600">
                Across {filteredMaterials.length} materials
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <h3 className="text-sm text-orange-800">Highest Price</h3>
              </div>
              <div className="text-3xl text-orange-700 mb-2">
                ${stats.maxPrice.toFixed(2)}
              </div>
              {stats.mostExpensive && (
                <div className="text-sm text-orange-600">
                  {stats.mostExpensive.name}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Price Range Distribution */}
        <div className="mb-8">
          <h3 className="text-lg mb-4">Price Range Distribution</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(priceRanges).map(([range, items]) => (
              <div key={range} className="bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-2">{range}</div>
                <div className="text-2xl text-gray-900 mb-1">{items.length}</div>
                <div className="text-xs text-gray-500">materials</div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all"
                    style={{ width: `${(items.length / filteredMaterials.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Most Expensive */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg mb-4">Top 5 Most Expensive</h3>
            <div className="space-y-3">
              {filteredMaterials
                .sort((a, b) => b.price - a.price)
                .slice(0, 5)
                .map((material, index) => (
                  <div key={material.id} className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-gray-900 truncate">{material.name}</div>
                      <div className="text-xs text-gray-500">{material.category}</div>
                    </div>
                    <div className="text-orange-600">
                      ${material.price.toFixed(2)}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg mb-4">Top 5 Most Affordable</h3>
            <div className="space-y-3">
              {filteredMaterials
                .sort((a, b) => a.price - b.price)
                .slice(0, 5)
                .map((material, index) => (
                  <div key={material.id} className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-gray-900 truncate">{material.name}</div>
                      <div className="text-xs text-gray-500">{material.category}</div>
                    </div>
                    <div className="text-green-600">
                      ${material.price.toFixed(2)}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
