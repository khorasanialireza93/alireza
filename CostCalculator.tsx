import { useState } from 'react';
import { Plus, Trash2, Calculator, DollarSign } from 'lucide-react';
import { Material } from '../App';

interface CalculatorItem {
  id: string;
  material: Material;
  quantity: number;
}

interface CostCalculatorProps {
  materials: Material[];
}

export function CostCalculator({ materials }: CostCalculatorProps) {
  const [items, setItems] = useState<CalculatorItem[]>([]);
  const [selectedMaterialId, setSelectedMaterialId] = useState('');

  const addItem = () => {
    if (!selectedMaterialId) return;
    
    const material = materials.find(m => m.id === selectedMaterialId);
    if (!material) return;

    const newItem: CalculatorItem = {
      id: Date.now().toString(),
      material,
      quantity: 1
    };

    setItems([...items, newItem]);
    setSelectedMaterialId('');
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item
    ));
  };

  const totalCost = items.reduce((sum, item) => sum + (item.material.price * item.quantity), 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <Calculator className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl">Cost Calculator</h2>
        </div>

        <p className="text-gray-600 mb-6">
          Select materials and quantities to estimate your project costs
        </p>

        {/* Add Material */}
        <div className="flex gap-4 mb-6">
          <select
            value={selectedMaterialId}
            onChange={(e) => setSelectedMaterialId(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select a material...</option>
            {materials
              .sort((a, b) => a.category.localeCompare(b.category))
              .map(material => (
                <option key={material.id} value={material.id}>
                  {material.category} - {material.name} (${material.price}/{material.unit})
                </option>
              ))}
          </select>
          <button
            onClick={addItem}
            disabled={!selectedMaterialId}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add
          </button>
        </div>

        {/* Items List */}
        {items.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Calculator className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No materials added yet</p>
            <p className="text-sm text-gray-400">Select a material above to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="text-gray-900">{item.material.name}</div>
                  <div className="text-sm text-gray-500">
                    ${item.material.price.toFixed(2)} per {item.material.unit}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <label className="text-sm text-gray-600">Quantity:</label>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseFloat(e.target.value) || 0)}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div className="min-w-[100px] text-right">
                    <div className="text-green-600">
                      ${(item.material.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {items.length > 0 && (
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-xl mb-4">Cost Summary</h3>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-sm opacity-90 mb-1">Total Items</div>
              <div className="text-3xl">{items.length}</div>
              <div className="text-xs opacity-75">material types</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-sm opacity-90 mb-1">Total Quantity</div>
              <div className="text-3xl">{totalItems.toFixed(1)}</div>
              <div className="text-xs opacity-75">units</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="w-5 h-5" />
                <div className="text-sm opacity-90">Estimated Total</div>
              </div>
              <div className="text-3xl">${totalCost.toFixed(2)}</div>
              <div className="text-xs opacity-75">before tax & delivery</div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-white/10 rounded-lg text-sm">
            <p className="opacity-90">
              💡 Tip: Prices may vary by location. Add 15-20% for delivery and handling fees.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
