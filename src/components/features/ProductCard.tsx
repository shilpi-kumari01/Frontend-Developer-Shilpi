import { Package, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  const statusColors = {
    'in-stock': 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    'low-stock': 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
    'out-of-stock': 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
  };

  return (
    <div className="glass-card overflow-hidden hover:shadow-xl transition-all group">
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <img
          src={product.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/400x300?text=No+Image';
          }}
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
          </div>
          <Badge className={statusColors[product.status]} variant="outline">
            {product.status.replace('-', ' ')}
          </Badge>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Category:</span>
            <span className="font-medium">{product.category}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Quantity:</span>
            <span className="font-medium">
              {product.quantity} {product.unit}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Price:</span>
            <span className="font-semibold text-primary">{formatCurrency(product.price)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Supplier:</span>
            <span className="font-medium text-xs">{product.supplier}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Updated:</span>
            <span className="font-medium text-xs">{formatDate(product.lastUpdated)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-2"
            onClick={() => onEdit(product)}
          >
            <Edit className="h-4 w-4" />
            Edit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
            onClick={() => onDelete(product.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
