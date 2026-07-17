import React, { useState } from 'react';
import { Product, Language, Review } from '../types';
import { X, Star, ShoppingCart, Shield, Truck, Clock, MessageSquare, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  reviews: Review[];
  onAddReview: (productId: string, author: string, rating: number, comment: string) => void;
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  lang,
  onAddToCart,
  onBuyNow,
  reviews,
  onAddReview,
}: ProductDetailModalProps) {
  if (!product) return null;

  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittedReview, setSubmittedReview] = useState(false);

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const finalPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, reviewAuthor, reviewRating, reviewComment);
    setReviewAuthor('');
    setReviewRating(5);
    setReviewComment('');
    setSubmittedReview(true);
    setTimeout(() => setSubmittedReview(false), 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative z-10 flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl md:h-auto"
          >
            {/* Header / Close button */}
            <div className="absolute top-4 right-4 z-20">
              <button
                id="close-modal-btn"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              <div className="grid gap-8 md:grid-cols-2">
                {/* Left Side: Image & Badges */}
                <div className="relative flex flex-col">
                  <div className="overflow-hidden rounded-xl bg-slate-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-72 w-full object-cover object-center md:h-96"
                    />
                  </div>
                  
                  {/* Quick features cards */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <div className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50/50 p-2 text-center">
                      <Shield className="mb-1 h-5 w-5 text-blue-600" />
                      <span className="text-[10px] font-semibold text-slate-700">
                        {lang === 'am' ? 'እውነተኛ ምርት' : '100% Genuine'}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50/50 p-2 text-center">
                      <Truck className="mb-1 h-5 w-5 text-blue-600" />
                      <span className="text-[10px] font-semibold text-slate-700">
                        {lang === 'am' ? 'ፈጣን ማድረሻ' : 'Fast Delivery'}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-slate-50/50 p-2 text-center">
                      <Clock className="mb-1 h-5 w-5 text-blue-600" />
                      <span className="text-[10px] font-semibold text-slate-700">
                        {lang === 'am' ? 'የዋስትና ማረጋገጫ' : 'Warranty Guard'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Product Details */}
                <div className="flex flex-col">
                  {/* Category & Badge */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase">
                      {product.category}
                    </span>
                    {product.isNew && (
                      <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[9px] font-bold text-blue-700 uppercase">
                        {lang === 'am' ? 'አዲስ' : 'New'}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1 font-sans text-xl font-bold text-slate-900 md:text-2xl">
                    {product.name}
                  </h2>

                  {/* Rating & Reviews short */}
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {product.rating}
                    </span>
                    <span className="text-xs text-slate-400">
                      ({productReviews.length} {lang === 'am' ? 'አስተያየቶች' : 'reviews'})
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="mt-4 flex items-baseline gap-2.5 border-y border-slate-100 py-3">
                    <span className="text-2xl font-bold text-slate-950">
                      ${finalPrice.toLocaleString()}
                    </span>
                    {product.discount && (
                      <span className="text-sm text-slate-400 line-through">
                        ${product.price.toLocaleString()}
                      </span>
                    )}
                    {product.discount && (
                      <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-600">
                        {product.discount}% {lang === 'am' ? 'ቅናሽ' : 'OFF'}
                      </span>
                    )}
                  </div>

                  {/* Logistics Badges */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-500 w-24">
                        {lang === 'am' ? 'የክምችት ሁኔታ፦' : 'Stock Status:'}
                      </span>
                      <span
                        className={`font-semibold ${
                          product.stockStatus === 'In Stock'
                            ? 'text-emerald-600'
                            : product.stockStatus === 'Low Stock'
                            ? 'text-amber-600'
                            : 'text-red-600'
                        }`}
                      >
                        {product.stockStatus === 'In Stock'
                          ? lang === 'am' ? 'በክምችት ላይ ያለ' : 'In Stock'
                          : product.stockStatus === 'Low Stock'
                          ? lang === 'am' ? 'ሊያልቅ የደረሰ' : 'Low Stock'
                          : lang === 'am' ? 'ያለቀ' : 'Out of Stock'}
                        {product.stockStatus !== 'Out of Stock' && ` (${product.stockCount} ${lang === 'am' ? 'እቃዎች' : 'items'})`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-500 w-24">
                        {lang === 'am' ? 'የዋስትና ጊዜ፦' : 'Warranty:'}
                      </span>
                      <span className="font-medium text-slate-800">{product.warranty}</span>
                    </div>

                    <div className="flex items-start gap-2 text-xs">
                      <span className="font-semibold text-slate-500 w-24 shrink-0">
                        {lang === 'am' ? 'የማድረሻ መረጃ፦' : 'Delivery:'}
                      </span>
                      <span className="font-medium text-slate-800">{product.delivery}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      id={`modal-add-to-cart-${product.id}`}
                      onClick={() => onAddToCart(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:bg-slate-950"
                    >
                      <ShoppingCart className="h-4.5 w-4.5" />
                      <span>{lang === 'am' ? 'ጋሪ ላይ ጨምር' : 'Add to Cart'}</span>
                    </button>
                    <button
                      id={`modal-buy-now-${product.id}`}
                      onClick={() => onBuyNow(product)}
                      className="flex flex-1 items-center justify-center rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800"
                    >
                      <span>{lang === 'am' ? 'አሁን ይግዙ' : 'Buy Now'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabs Section for specs/desc/reviews */}
              <div className="mt-10 border-t border-slate-100 pt-8">
                <div className="flex gap-4 border-b border-slate-100">
                  <button
                    onClick={() => setActiveTab('desc')}
                    className={`pb-3 text-sm font-bold transition-colors relative ${
                      activeTab === 'desc' ? 'text-[#2563EB]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {lang === 'am' ? 'ማብራሪያ' : 'Description'}
                    {activeTab === 'desc' && (
                      <motion.div layoutId="modalTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]" />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-3 text-sm font-bold transition-colors relative ${
                      activeTab === 'specs' ? 'text-[#2563EB]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {lang === 'am' ? 'ልዩ መግለጫዎች' : 'Specifications'}
                    {activeTab === 'specs' && (
                      <motion.div layoutId="modalTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]" />
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-3 text-sm font-bold transition-colors relative ${
                      activeTab === 'reviews' ? 'text-[#2563EB]' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {lang === 'am' ? 'የደንበኞች አስተያየት' : 'Reviews'} ({productReviews.length})
                    {activeTab === 'reviews' && (
                      <motion.div layoutId="modalTabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2563EB]" />
                    )}
                  </button>
                </div>

                <div className="mt-6">
                  {/* Description tab */}
                  {activeTab === 'desc' && (
                    <div className="prose prose-slate text-sm leading-relaxed text-slate-600">
                      <p>{product.description}</p>
                    </div>
                  )}

                  {/* Specs tab */}
                  {activeTab === 'specs' && (
                    <div className="overflow-hidden rounded-xl border border-slate-100">
                      <table className="min-w-full divide-y divide-slate-100 text-sm">
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {Object.entries(product.specifications).map(([key, val]) => (
                            <tr key={key} className="transition-colors hover:bg-slate-50/50">
                              <td className="w-1/3 px-4 py-3 font-semibold text-slate-500">
                                {key}
                              </td>
                              <td className="px-4 py-3 font-medium text-slate-800">
                                {val}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Reviews tab */}
                  {activeTab === 'reviews' && (
                    <div className="grid gap-8 md:grid-cols-3">
                      {/* Left: Review List */}
                      <div className="space-y-4 md:col-span-2">
                        {productReviews.length === 0 ? (
                          <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-slate-400">
                            <MessageSquare className="mx-auto mb-2 h-8 w-8 opacity-40" />
                            <p className="text-sm">
                              {lang === 'am' ? 'ለዚህ ምርት እስካሁን ምንም አስተያየት አልተሰጠም።' : 'No reviews yet for this product. Be the first to review!'}
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
                            {productReviews.map((rev) => (
                              <div key={rev.id} className="rounded-xl border border-slate-100 bg-slate-50/50 p-4">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-bold text-slate-800">{rev.author}</span>
                                  <span className="text-[11px] font-medium text-slate-400">{rev.date}</span>
                                </div>
                                <div className="mt-1 flex text-amber-400">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-3.5 w-3.5 ${
                                        i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                  {rev.comment}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right: Write Review Form */}
                      <div className="rounded-xl border border-slate-100 bg-slate-50/30 p-4">
                        <h4 className="font-sans text-sm font-bold text-slate-900">
                          {lang === 'am' ? 'አስተያየት ይጻፉ' : 'Write a Review'}
                        </h4>
                        
                        {submittedReview ? (
                          <div className="mt-4 flex flex-col items-center justify-center py-6 text-center text-emerald-600">
                            <Check className="mb-2 h-10 w-10 rounded-full bg-emerald-100 p-2" />
                            <p className="text-xs font-semibold">
                              {lang === 'am' ? 'አስተያየትዎ በተሳካ ሁኔታ ገብቷል!' : 'Review submitted successfully!'}
                            </p>
                          </div>
                        ) : (
                          <form onSubmit={handleSubmitReview} className="mt-4 space-y-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-500 uppercase">
                                {lang === 'am' ? 'ሙሉ ስም' : 'Your Name'}
                              </label>
                              <input
                                type="text"
                                required
                                value={reviewAuthor}
                                onChange={(e) => setReviewAuthor(e.target.value)}
                                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                placeholder={lang === 'am' ? 'ለምሳሌ፡ ካሳሁን አበበ' : 'e.g. Fasika Solomon'}
                              />
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                                {lang === 'am' ? 'የእርስዎ ደረጃ' : 'Your Rating'}
                              </label>
                              <div className="flex gap-1.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    type="button"
                                    key={star}
                                    onClick={() => setReviewRating(star)}
                                    className="text-amber-400 focus:outline-none transition-transform hover:scale-110"
                                  >
                                    <Star
                                      className="h-5 w-5"
                                      fill={star <= reviewRating ? '#F59E0B' : 'none'}
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-slate-500 uppercase">
                                {lang === 'am' ? 'የእርስዎ አስተያየት' : 'Your Review'}
                              </label>
                              <textarea
                                required
                                rows={3}
                                value={reviewComment}
                                onChange={(e) => setReviewComment(e.target.value)}
                                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none resize-none"
                                placeholder={lang === 'am' ? 'ምርቱን ምን ያህል ወደዱት?' : 'What did you like or dislike about this product?'}
                              />
                            </div>

                            <button
                              type="submit"
                              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800"
                            >
                              <Send className="h-3.5 w-3.5" />
                              <span>{lang === 'am' ? 'አስተያየት ያስገቡ' : 'Submit Review'}</span>
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
