import { useState, useMemo } from 'react';
import { MaterialsList } from './components/MaterialsList';
import { CategoryFilter } from './components/CategoryFilter';
import { SearchBar } from './components/SearchBar';
import { CostCalculator } from './components/CostCalculator';
import { PriceComparison } from './components/PriceComparison';
import { Building2, Calculator, TrendingUp } from 'lucide-react';

export interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  description: string;
  supplier?: string;
  inStock: boolean;
}

const materials: Material[] = [
  // Cement & Concrete
  { id: '1', name: 'Portland Cement (50kg bag)', category: 'Cement & Concrete', unit: 'bag', price: 8.50, description: 'High-grade Portland cement for general construction', supplier: 'BuildCo', inStock: true },
  { id: '2', name: 'Ready-Mix Concrete', category: 'Cement & Concrete', unit: 'cubic yard', price: 125.00, description: 'Pre-mixed concrete for various applications', supplier: 'ConcreteMax', inStock: true },
  { id: '3', name: 'Concrete Blocks (8x8x16)', category: 'Cement & Concrete', unit: 'piece', price: 2.25, description: 'Standard concrete masonry units', supplier: 'BuildCo', inStock: true },
  { id: '4', name: 'Mortar Mix (80lb bag)', category: 'Cement & Concrete', unit: 'bag', price: 12.00, description: 'Pre-blended mortar for masonry work', supplier: 'MasonryPlus', inStock: true },
  
  // Steel & Metal
  { id: '5', name: 'Rebar #4 (20ft)', category: 'Steel & Metal', unit: 'piece', price: 18.50, description: 'Steel reinforcement bar, 1/2 inch diameter', supplier: 'SteelWorks', inStock: true },
  { id: '6', name: 'Steel I-Beam (W12x26)', category: 'Steel & Metal', unit: 'linear foot', price: 45.00, description: 'Structural steel beam', supplier: 'SteelWorks', inStock: true },
  { id: '7', name: 'Galvanized Steel Sheet (4x8)', category: 'Steel & Metal', unit: 'sheet', price: 65.00, description: '26 gauge galvanized steel panel', supplier: 'MetalDepot', inStock: true },
  { id: '8', name: 'Steel Mesh (6x6 W1.4xW1.4)', category: 'Steel & Metal', unit: 'sheet', price: 28.00, description: 'Welded wire reinforcement mesh', supplier: 'SteelWorks', inStock: true },
  
  // Lumber & Wood
  { id: '9', name: '2x4x8 Lumber', category: 'Lumber & Wood', unit: 'piece', price: 6.75, description: 'Dimensional lumber, kiln-dried', supplier: 'TimberCo', inStock: true },
  { id: '10', name: '2x6x12 Lumber', category: 'Lumber & Wood', unit: 'piece', price: 18.50, description: 'Dimensional lumber, kiln-dried', supplier: 'TimberCo', inStock: true },
  { id: '11', name: 'Plywood Sheet (4x8x3/4)', category: 'Lumber & Wood', unit: 'sheet', price: 52.00, description: 'Exterior grade plywood', supplier: 'TimberCo', inStock: true },
  { id: '12', name: 'OSB Board (4x8x7/16)', category: 'Lumber & Wood', unit: 'sheet', price: 28.00, description: 'Oriented strand board for sheathing', supplier: 'TimberCo', inStock: true },
  
  // Bricks & Blocks
  { id: '13', name: 'Clay Brick (Standard)', category: 'Bricks & Blocks', unit: 'piece', price: 0.85, description: 'Traditional clay building brick', supplier: 'BrickMasters', inStock: true },
  { id: '14', name: 'Facing Brick (Premium)', category: 'Bricks & Blocks', unit: 'piece', price: 1.50, description: 'High-quality decorative brick', supplier: 'BrickMasters', inStock: true },
  { id: '15', name: 'Paver Brick', category: 'Bricks & Blocks', unit: 'piece', price: 1.25, description: 'Interlocking paver for walkways', supplier: 'PavePro', inStock: true },
  
  // Roofing
  { id: '16', name: 'Asphalt Shingles (3-tab)', category: 'Roofing', unit: 'bundle', price: 32.00, description: 'Standard 3-tab asphalt roofing shingles', supplier: 'RoofMax', inStock: true },
  { id: '17', name: 'Architectural Shingles', category: 'Roofing', unit: 'bundle', price: 48.00, description: 'Premium dimensional shingles', supplier: 'RoofMax', inStock: true },
  { id: '18', name: 'Metal Roofing (Corrugated)', category: 'Roofing', unit: 'square foot', price: 4.50, description: 'Galvanized corrugated metal panels', supplier: 'MetalDepot', inStock: true },
  { id: '19', name: 'Roofing Felt (15lb)', category: 'Roofing', unit: 'roll', price: 18.00, description: 'Asphalt-saturated underlayment', supplier: 'RoofMax', inStock: true },
  
  // Insulation
  { id: '20', name: 'Fiberglass Insulation R-13', category: 'Insulation', unit: 'roll', price: 35.00, description: 'Kraft-faced batt insulation for walls', supplier: 'InsulPro', inStock: true },
  { id: '21', name: 'Fiberglass Insulation R-30', category: 'Insulation', unit: 'roll', price: 58.00, description: 'Unfaced batt insulation for attics', supplier: 'InsulPro', inStock: true },
  { id: '22', name: 'Rigid Foam Board (2" XPS)', category: 'Insulation', unit: 'sheet', price: 42.00, description: 'Extruded polystyrene foam board', supplier: 'InsulPro', inStock: true },
  
  // Drywall & Plaster
  { id: '23', name: 'Drywall Sheet (4x8x1/2)', category: 'Drywall & Plaster', unit: 'sheet', price: 12.50, description: 'Standard gypsum wallboard', supplier: 'WallPro', inStock: true },
  { id: '24', name: 'Moisture-Resistant Drywall', category: 'Drywall & Plaster', unit: 'sheet', price: 16.00, description: 'Green board for wet areas', supplier: 'WallPro', inStock: true },
  { id: '25', name: 'Joint Compound (5 gallon)', category: 'Drywall & Plaster', unit: 'pail', price: 22.00, description: 'All-purpose drywall mud', supplier: 'WallPro', inStock: true },
  
  // Paint & Coatings
  { id: '26', name: 'Interior Latex Paint', category: 'Paint & Coatings', unit: 'gallon', price: 35.00, description: 'Premium interior wall paint', supplier: 'ColorWorks', inStock: true },
  { id: '27', name: 'Exterior Latex Paint', category: 'Paint & Coatings', unit: 'gallon', price: 42.00, description: 'Weather-resistant exterior paint', supplier: 'ColorWorks', inStock: true },
  { id: '28', name: 'Primer/Sealer', category: 'Paint & Coatings', unit: 'gallon', price: 28.00, description: 'Multi-surface primer', supplier: 'ColorWorks', inStock: true },
  
  // Flooring
  { id: '29', name: 'Ceramic Floor Tile (12x12)', category: 'Flooring', unit: 'sq ft', price: 3.50, description: 'Glazed ceramic tile', supplier: 'TileMart', inStock: true },
  { id: '30', name: 'Porcelain Tile (24x24)', category: 'Flooring', unit: 'sq ft', price: 6.75, description: 'Large format porcelain tile', supplier: 'TileMart', inStock: true },
  { id: '31', name: 'Laminate Flooring', category: 'Flooring', unit: 'sq ft', price: 2.85, description: 'AC3 rated laminate planks', supplier: 'FloorMasters', inStock: true },
  { id: '32', name: 'Hardwood Flooring (Oak)', category: 'Flooring', unit: 'sq ft', price: 8.50, description: 'Solid oak hardwood flooring', supplier: 'FloorMasters', inStock: true },
  
  // Electrical
  { id: '33', name: 'Romex Wire 12/2', category: 'Electrical', unit: 'linear foot', price: 0.85, description: 'Non-metallic electrical cable', supplier: 'ElectroSupply', inStock: true },
  { id: '34', name: 'Electrical Box (Single)', category: 'Electrical', unit: 'piece', price: 1.25, description: 'Plastic outlet box', supplier: 'ElectroSupply', inStock: true },
  { id: '35', name: 'Circuit Breaker (15A)', category: 'Electrical', unit: 'piece', price: 8.50, description: 'Single pole circuit breaker', supplier: 'ElectroSupply', inStock: true },
  
  // Plumbing
  { id: '36', name: 'PVC Pipe (1/2" x 10ft)', category: 'Plumbing', unit: 'piece', price: 4.25, description: 'Schedule 40 PVC pipe', supplier: 'PlumbPro', inStock: true },
  { id: '37', name: 'Copper Pipe (3/4" x 10ft)', category: 'Plumbing', unit: 'piece', price: 32.00, description: 'Type M copper tubing', supplier: 'PlumbPro', inStock: true },
  { id: '38', name: 'PEX Tubing (1/2" x 100ft)', category: 'Plumbing', unit: 'roll', price: 45.00, description: 'Cross-linked polyethylene tubing', supplier: 'PlumbPro', inStock: true },
  
  // Fasteners & Hardware
  { id: '39', name: 'Framing Nails (16d)', category: 'Fasteners & Hardware', unit: 'pound', price: 3.50, description: 'Common steel framing nails', supplier: 'Hardware Hub', inStock: true },
  { id: '40', name: 'Deck Screws (3")', category: 'Fasteners & Hardware', unit: 'pound', price: 8.50, description: 'Exterior coated deck screws', supplier: 'Hardware Hub', inStock: true },
  { id: '41', name: 'Construction Adhesive', category: 'Fasteners & Hardware', unit: 'tube', price: 5.75, description: 'Heavy-duty construction adhesive', supplier: 'Hardware Hub', inStock: true },
];

const categories = Array.from(new Set(materials.map(m => m.category))).sort();

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'list' | 'calculator' | 'comparison'>('list');

  const filteredMaterials = useMemo(() => {
    return materials.filter(material => {
      const matchesCategory = selectedCategory === 'All' || material.category === selectedCategory;
      const matchesSearch = material.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           material.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl">Construction Materials Price List</h1>
          </div>
          <p className="text-gray-600">Current market prices for building materials and supplies</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-3 transition-all ${
                activeTab === 'list'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Price List
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className={`flex items-center gap-2 px-6 py-3 transition-all ${
                activeTab === 'calculator'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calculator className="w-4 h-4" />
              Cost Calculator
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`flex items-center gap-2 px-6 py-3 transition-all ${
                activeTab === 'comparison'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Price Comparison
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'list' && (
          <div className="space-y-6">
            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
            
            <div className="grid lg:grid-cols-4 gap-6">
              <div className="lg:col-span-1">
                <CategoryFilter
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  materialCounts={materials.reduce((acc, m) => {
                    acc[m.category] = (acc[m.category] || 0) + 1;
                    return acc;
                  }, {} as Record<string, number>)}
                />
              </div>
              
              <div className="lg:col-span-3">
                <MaterialsList materials={filteredMaterials} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'calculator' && (
          <CostCalculator materials={materials} />
        )}

        {activeTab === 'comparison' && (
          <PriceComparison materials={materials} />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-sm text-gray-500 text-center">
            Prices are approximate and may vary by location and supplier. Last updated: December 2024
          </p>
        </div>
      </footer>
    </div>
  );
}
