'use client';

import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface NFTCardProps {
  nft: {
    id: string;
    name: string;
    image: string;
    price: number;
    creator: {
      username: string;
      avatar: string;
      verified: boolean;
    };
    likes: number;
    views: number;
    category: string;
  };
}

export function NFTCard({ nft }: NFTCardProps) {
  return (
    <motion.div
      className="group relative bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 hover:border-accent-primary/50 transition-all duration-300"
      whileHover={{ y: -8, boxShadow: 'var(--shadow-glow)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-neutral-800">
        <motion.img
          src={nft.image}
          alt={nft.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        
        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4"
          initial={false}
        >
          <div className="flex gap-2 w-full">
            <Button
              size="sm"
              className="flex-1 bg-accent-primary hover:bg-accent-primary/90"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-white/20"
            >
              <Heart className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
            {nft.category}
          </Badge>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        {/* Creator Info */}
        <div className="flex items-center gap-2 mb-3">
          <img
            src={nft.creator.avatar}
            alt={nft.creator.username}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-white/70">
            @{nft.creator.username}
          </span>
          {nft.creator.verified && (
            <svg className="w-4 h-4 text-accent-primary" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          )}
        </div>
        
        {/* NFT Name */}
        <h3 className="text-lg font-semibold text-white mb-2 truncate">
          {nft.name}
        </h3>
        
        {/* Price & Stats */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-white/50 mb-1">Current Price</div>
            <div className="text-xl font-bold text-white">
              {nft.price} ETH
            </div>
          </div>
          
          <div className="flex gap-3 text-white/50 text-sm">
            <span className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              {nft.likes}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {nft.views}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
