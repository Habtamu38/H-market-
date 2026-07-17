import React, { useState } from 'react';
import { Product, Language } from '../types';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Check, 
  X, 
  Image as ImageIcon, 
  Sparkles, 
  Percent, 
  Layers, 
  RotateCcw,
  ArrowLeft
} from 'lucide-react';

interface AdminProductManagerProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  lang: Language;
}

const CATEGORIES = [
  'Laptops',
  'Smartphones',
  'Smart Watches',
  'Headphones',
  'Cameras',
  'Gaming',
  'TVs',
  'Speakers',
  'Accessories'
];

const SAMPLE_IMAGES = [
  { name: 'MacBook Pro 16"', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80' },
  { name: 'iPhone 15 Pro', url: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sony WH-1000XM5', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80' },
  { name: 'iPad Pro', url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80' },
  { name: 'Apple Watch Ultra', url: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sony Alpha 7 IV', url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80' },
  { name: 'PlayStation 5', url: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80' },
  { name: 'LG C3 OLED TV', url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80' },
];

export default function AdminProductManager({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  lang
}: AdminProductManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Laptops');
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState<number | undefined>(undefined);
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [stockStatus, setStockStatus] = useState<'In Stock' | 'Low Stock' | 'Out of Stock'>('In Stock');
  const [stockCount, setStockCount] = useState(10);
  const [warranty, setWarranty] = useState('1 Year Official Warranty');
  const [delivery, setDelivery] = useState('2-Hour Express Delivery in Addis');
  const [isNew, setIsNew] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  
  // Specifications State
  const [specKey, setSpecKey] = useState('');
  const [specVal, setSpecVal] = useState('');
  const [specifications, setSpecifications] = useState<Record<string, string>>({});

  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setName('');
    setCategory('Laptops');
    setPrice(0);
    setDiscount(undefined);
    setImage('');
    setDescription('');
    setStockStatus('In Stock');
    setStockCount(10);
    setWarranty('1 Year Official Warranty');
    setDelivery('2-Hour Express Delivery in Addis');
    setSpecifications({
      'Brand': 'Generic',
      'Warranty': '1 Year'
    });
    setIsNew(true);
    setIsBestSeller(false);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (prod: Product) => {
    setEditingProduct(prod);
    setName(prod.name);
    setCategory(prod.category);
    setPrice(prod.price);
    setDiscount(prod.discount);
    setImage(prod.image);
    setDescription(prod.description);
    setStockStatus(prod.stockStatus);
    setStockCount(prod.stockCount);
    setWarranty(prod.warranty);
    setDelivery(prod.delivery);
    setSpecifications(prod.specifications || {});
    setIsNew(!!prod.isNew);
    setIsBestSeller(!!prod.isBestSeller);
    setIsFormOpen(true);
  };

  const handleAddSpec = () => {
    if (!specKey.trim() || !specVal.trim()) return;
    setSpecifications(prev => ({
      ...prev,
      [specKey.trim()]: specVal.trim()
    }));
    setSpecKey('');
    setSpecVal('');
  };

  const handleRemoveSpec = (keyToRemove: string) => {
    const next = { ...specifications };
    delete next[keyToRemove];
    setSpecifications(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const finalProduct: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: name.trim(),
      category,
      price: Number(price),
      discount: discount ? Number(discount) : undefined,
      image: image.trim() || 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
      description: description.trim(),
      stockStatus,
      stockCount: Number(stockCount),
      warranty: warranty.trim(),
      delivery: delivery.trim(),
      specifications,
      isNew,
      isBestSeller,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 0
    };

    if (editingProduct) {
      onUpdateProduct(finalProduct);
    } else {
      onAddProduct(finalProduct);
    }

    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h3 className="font-sans text-base font-bold text-text-main">
            {lang === 'am' ? 'የዕቃዎች መጋዘን ማስተዳደሪያ' : 'Product Inventory Manager'}
          </h3>
          <p className="text-xs text-text-muted">
            {lang === 'am' 
              ? 'አዳዲስ ምርቶችን ይጨምሩ፣ የመሸጫ ዋጋ፣ የቅናሽ መጠን እና ዝርዝር መግለጫዎችን ያስተካክሉ።' 
              : 'Add new items, adjust sales pricing, discount badges, and manage specific tech specs.'}
          </p>
        </div>

        {!isFormOpen && (
          <button
            onClick={handleOpenAddForm}
            className="flex items-center gap-1.5 self-start rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition-transform hover:bg-blue-700 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            {lang === 'am' ? 'አዲስ ምርት ጨምር' : 'Add New Product'}
          </button>
        )}
      </div>

      {isFormOpen ? (
        /* FORM VIEW: ADD / EDIT PRODUCT */
        <form onSubmit={handleSubmit} className="rounded-xl border border-border-main bg-bg-alt/30 p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-border-main pb-3">
            <button
              type="button"
              onClick={() => {
                setIsFormOpen(false);
                setEditingProduct(null);
              }}
              className="flex items-center gap-1 text-xs font-bold text-text-muted hover:text-text-main"
            >
              <ArrowLeft className="h-4 w-4" />
              {lang === 'am' ? 'ወደ ዝርዝር ተመለስ' : 'Back to Inventory'}
            </button>
            <span className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">
              {editingProduct 
                ? (lang === 'am' ? 'ምርት ማስተካከያ ፎርም' : 'Edit Product Form') 
                : (lang === 'am' ? 'አዲስ ምርት መመዝገቢያ' : 'New Product Registration')}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* PRODUCT NAME */}
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የምርት ስም' : 'Product Title / Name'} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. MacBook Pro 14 M3"
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs text-text-main focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* CATEGORY & STOCK STATUS */}
            <div>
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'ምድብ' : 'Category'} *
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full rounded-xl border border-border-main bg-bg-card px-3 py-2.5 text-xs text-text-main focus:outline-none"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የክምችት ሁኔታ' : 'Stock Availability Status'}
              </label>
              <select
                value={stockStatus}
                onChange={e => setStockStatus(e.target.value as any)}
                className="w-full rounded-xl border border-border-main bg-bg-card px-3 py-2.5 text-xs text-text-main focus:outline-none"
              >
                <option value="In Stock">{lang === 'am' ? 'በበቂ ሁኔታ አለ (In Stock)' : 'In Stock'}</option>
                <option value="Low Stock">{lang === 'am' ? 'እያለቀ ያለ (Low Stock)' : 'Low Stock'}</option>
                <option value="Out of Stock">{lang === 'am' ? 'ያለቀ (Out of Stock)' : 'Out of Stock'}</option>
              </select>
            </div>

            {/* PRICE & DISCOUNT */}
            <div>
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'ዋጋ (በ USD ወይም አቻ የኢትዮጵያ ብር)' : 'Base Price ($)'} *
              </label>
              <input
                type="number"
                required
                min="0"
                value={price}
                onChange={e => setPrice(Number(e.target.value))}
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs font-mono text-text-main focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የቅናሽ መጠን (%)' : 'Discount percentage (%)'}
              </label>
              <input
                type="number"
                min="0"
                max="99"
                placeholder="e.g. 10 for 10% off"
                value={discount || ''}
                onChange={e => setDiscount(e.target.value ? Number(e.target.value) : undefined)}
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs font-mono text-text-main focus:outline-none"
              />
            </div>

            {/* STOCK COUNT, WARRANTY, DELIVERY */}
            <div>
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የክምችት ብዛት' : 'Stock Count / Units'}
              </label>
              <input
                type="number"
                min="0"
                value={stockCount}
                onChange={e => setStockCount(Number(e.target.value))}
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs font-mono text-text-main focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'ዋስትና' : 'Warranty Details'}
              </label>
              <input
                type="text"
                value={warranty}
                onChange={e => setWarranty(e.target.value)}
                placeholder="e.g. 1 Year Store Warranty"
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs text-text-main focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የማድረሻ ሁኔታ' : 'Delivery Estimate'}
              </label>
              <input
                type="text"
                value={delivery}
                onChange={e => setDelivery(e.target.value)}
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs text-text-main focus:outline-none"
              />
            </div>

            {/* IMAGE URL */}
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'የምስል አድራሻ (Image URL)' : 'Product Image URL'}
              </label>
              <input
                type="text"
                value={image}
                onChange={e => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs text-text-main focus:outline-none font-mono mb-2"
              />
              
              {/* Quick Preset Images */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-text-muted uppercase block">
                  {lang === 'am' ? 'ምስል ከናሙናዎች ምረጥ፦' : 'Or select from sample preset images:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_IMAGES.map((img) => (
                    <button
                      key={img.name}
                      type="button"
                      onClick={() => setImage(img.url)}
                      className={`rounded-lg px-2 py-1 text-[10px] font-medium border transition-all ${
                        image === img.url 
                          ? 'bg-blue-50 border-blue-300 text-blue-700 font-bold' 
                          : 'bg-bg-card border-border-main text-text-muted hover:border-border-card hover:text-text-main'
                      }`}
                    >
                      {img.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider mb-1">
                {lang === 'am' ? 'መግለጫ' : 'Description'}
              </label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={3}
                placeholder="Describe the product details..."
                className="w-full rounded-xl border border-border-main bg-bg-card px-3.5 py-2.5 text-xs text-text-main focus:outline-none"
              />
            </div>

            {/* TECHNICAL SPECIFICATIONS MANAGERS */}
            <div className="sm:col-span-2 border-t border-border-main pt-4 space-y-3">
              <span className="block text-[10px] font-extrabold text-text-muted uppercase tracking-wider">
                {lang === 'am' ? 'ዝርዝር ቴክኒካዊ መግለጫዎች (Technical Specs)' : 'Technical Specifications (Key-Value)'}
              </span>

              <div className="grid gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  placeholder="Key (e.g. RAM)"
                  value={specKey}
                  onChange={e => setSpecKey(e.target.value)}
                  className="rounded-xl border border-border-main bg-bg-card px-3 py-2 text-xs text-text-main focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Value (e.g. 16GB LPDDR5)"
                  value={specVal}
                  onChange={e => setSpecVal(e.target.value)}
                  className="rounded-xl border border-border-main bg-bg-card px-3 py-2 text-xs text-text-main focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="rounded-xl bg-bg-card border border-border-main px-3 py-2 text-xs font-bold text-text-main hover:bg-bg-alt/40 flex items-center justify-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  {lang === 'am' ? 'ጨምር' : 'Add Spec'}
                </button>
              </div>

              {/* Current Specifications list */}
              {Object.keys(specifications).length > 0 && (
                <div className="rounded-xl border border-border-main bg-bg-card p-3 space-y-1.5 max-h-40 overflow-y-auto">
                  {Object.entries(specifications).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between text-xs py-1 border-b border-border-main/50 last:border-none">
                      <span className="font-semibold text-text-muted">{k}:</span>
                      <div className="flex items-center gap-2">
                        <span className="text-text-main font-mono">{v}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSpec(k)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FLAGS AND BADGES */}
            <div className="sm:col-span-2 border-t border-border-main pt-4 flex flex-wrap gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNew}
                  onChange={e => setIsNew(e.target.checked)}
                  className="rounded border-border-main text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs font-bold text-text-main flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                  {lang === 'am' ? 'አዲስ ምርት ነው (New Arrival)' : 'Mark as New Arrival'}
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={e => setIsBestSeller(e.target.checked)}
                  className="rounded border-border-main text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs font-bold text-text-main flex items-center gap-1">
                  <Layers className="h-3.5 w-3.5 text-amber-500" />
                  {lang === 'am' ? 'በብዛት የተሸጠ ነው (Best Seller)' : 'Mark as Best Seller'}
                </span>
              </label>
            </div>
          </div>

          {/* SUBMIT OR CANCEL ACTION BUTTONS */}
          <div className="flex justify-end gap-2 border-t border-border-main pt-4">
            <button
              type="button"
              onClick={() => {
                setIsFormOpen(false);
                setEditingProduct(null);
              }}
              className="rounded-xl border border-border-main px-4 py-2.5 text-xs font-bold text-text-main hover:bg-bg-alt/40"
            >
              {lang === 'am' ? 'ሰርዝ' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-95"
            >
              {editingProduct 
                ? (lang === 'am' ? 'ለውጦችን አስቀምጥ' : 'Save Product Changes') 
                : (lang === 'am' ? 'ምርቱን መዝግብ' : 'Publish Product')}
            </button>
          </div>
        </form>
      ) : (
        /* LIST INVENTORY VIEW */
        <div className="space-y-4">
          {/* SEARCH BAR */}
          <div className="relative">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder={lang === 'am' ? 'በምርት ስም ወይም ምድብ ፈልግ...' : 'Search inventory by name, category...'}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-border-main bg-bg-card pl-10 pr-4 py-2.5 text-xs text-text-main focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* INVENTORY LIST */}
          <div className="rounded-xl border border-border-main overflow-hidden bg-bg-card divide-y divide-border-main">
            {filteredProducts.length === 0 ? (
              <div className="p-8 text-center text-xs text-text-muted">
                {lang === 'am' ? 'ምንም የሚዛመድ ምርት አልተገኘም።' : 'No items found matching the search criteria.'}
              </div>
            ) : (
              filteredProducts.map((prod) => {
                const finalPrice = prod.discount ? prod.price * (1 - prod.discount / 100) : prod.price;
                return (
                  <div key={prod.id} className="p-4 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap hover:bg-bg-alt/10 transition-colors">
                    <div className="flex items-center gap-3">
                      {/* Product Image */}
                      <div className="h-12 w-12 shrink-0 rounded-lg overflow-hidden border border-border-main bg-bg-alt flex items-center justify-center">
                        <img referrerPolicy="no-referrer" src={prod.image} alt={prod.name} className="h-full w-full object-cover" />
                      </div>

                      {/* Info */}
                      <div>
                        <h4 className="text-xs font-bold text-text-main line-clamp-1">{prod.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="rounded bg-blue-50 dark:bg-blue-900/20 px-1.5 py-0.5 text-[9px] font-semibold text-blue-600 dark:text-blue-400">
                            {prod.category}
                          </span>
                          <span className="text-[10px] text-text-muted font-mono">
                            ID: {prod.id}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Pricing, stock status, actions */}
                    <div className="flex items-center gap-6 self-end sm:self-center">
                      <div className="text-right space-y-0.5">
                        <span className="block text-xs font-bold text-text-main">
                          ${finalPrice.toLocaleString()}
                        </span>
                        {prod.discount && (
                          <span className="block text-[10px] text-red-500 font-bold">
                            {prod.discount}% OFF (Was ${prod.price})
                          </span>
                        )}
                        <span className={`block text-[9px] font-bold ${
                          prod.stockStatus === 'In Stock' ? 'text-emerald-600' :
                          prod.stockStatus === 'Low Stock' ? 'text-amber-600' : 'text-red-500'
                        }`}>
                          {prod.stockStatus} ({prod.stockCount} units)
                        </span>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-1.5 border-l border-border-main pl-4">
                        <button
                          onClick={() => handleOpenEditForm(prod)}
                          title="Edit"
                          className="p-1.5 rounded-lg text-text-muted hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(lang === 'am' ? `በእርግጥ "${prod.name}" ከዝርዝሩ መሰረዝ አለበት?` : `Are you sure you want to delete "${prod.name}"?`)) {
                              onDeleteProduct(prod.id);
                            }
                          }}
                          title="Delete"
                          className="p-1.5 rounded-lg text-text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
