import React from 'react';
import { Product, Language } from '../types';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  lang: Language;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductCard({
  product,
  lang,
  onViewDetails,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}: ProductCardProps) {
  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border-main bg-bg-card p-4 transition-all duration-300 hover:shadow-lg hover:border-border-card"
    >
      {/* Badges */}
      <div className="absolute top-6 left-6 z-10 flex flex-col gap-1.5">
        {product.discount && (
          <span className="rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase shadow-xs">
            -{product.discount}% {lang === 'am' ? 'ቅናሽ' : 'OFF'}
          </span>
        )}
        {product.isNew && (
          <span className="rounded-full bg-[#2563EB] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase shadow-xs">
            {lang === 'am' ? 'አዲስ' : 'NEW'}
          </span>
        )}
        {product.isBestSeller && (
          <span className="rounded-full bg-[#F59E0B] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase shadow-xs">
            ★ {lang === 'am' ? 'ተመራጭ' : 'BEST SELLER'}
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        id={`wishlist-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        className="absolute top-6 right-6 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-bg-card/90 border border-border-main backdrop-blur-xs shadow-xs transition-colors hover:bg-bg-card text-slate-400 hover:text-red-500"
      >
        <Heart className={`h-5 w-5 ${isWishlisted ? 'text-red-500' : ''}`} fill={isWishlisted ? 'currentColor' : 'none'} />
      </button>

      {/* Image Gallery Container */}
      <div
        onClick={() => onViewDetails(product)}
        className="relative mb-4 flex h-48 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-bg-alt"
      >
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        {/* Quick View Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex items-center gap-1.5 rounded-full bg-bg-card px-4 py-2 text-xs font-semibold text-text-main shadow-sm">
            <Eye className="h-4 w-4" />
            {lang === 'am' ? 'ዝርዝር እይ' : 'Quick View'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <span className="text-[10px] font-bold tracking-wider text-[#2563EB] uppercase">
          {lang === 'am'
            ? product.category === 'Laptops'
              ? 'ላፕቶፕ'
              : product.category === 'Smartphones'
              ? 'ስማርት ስልክ'
              : product.category === 'Smart Watches'
              ? 'ስማርት ሰዓት'
              : product.category === 'Headphones'
              ? 'ጆሮ ማዳመጫ'
              : product.category === 'Cameras'
              ? 'ካሜራ'
              : product.category === 'Gaming'
              ? 'ጌሚንግ'
              : product.category === 'TVs'
              ? 'ቲቪ'
              : product.category === 'Speakers'
              ? 'ስፒከር'
              : 'አክሰሰሪ'
            : product.category}
        </span>
        
        <h3
          onClick={() => onViewDetails(product)}
          className="mt-1 line-clamp-1 cursor-pointer font-sans text-sm font-semibold text-text-main transition-colors hover:text-[#2563EB]"
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mt-1.5 flex items-center gap-1">
          <div className="flex items-center text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-text-muted">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Prices & Actions */}
        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-text-main">
              ${finalPrice.toLocaleString()}
            </span>
            {product.discount && (
              <span className="text-xs text-text-muted line-through">
                ${product.price.toLocaleString()}
              </span>
            )}
          </div>

          <div className="mt-3.5 flex gap-2">
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={() => onAddToCart(product)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#1d4ed8] active:scale-[0.98]"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              <span>{lang === 'am' ? 'ጋሪ ላይ ጨምር' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
