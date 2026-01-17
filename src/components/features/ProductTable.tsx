import { Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Product } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const statusColors = {
    'in-stock': 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    'low-stock': 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
    'out-of-stock': 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
  };

  return (
    <div className="glass-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border/40">
            <TableHead className="font-semibold">SKU</TableHead>
            <TableHead className="font-semibold">Product Name</TableHead>
            <TableHead className="font-semibold">Category</TableHead>
            <TableHead className="font-semibold">Quantity</TableHead>
            <TableHead className="font-semibold">Price</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Supplier</TableHead>
            <TableHead className="font-semibold">Last Updated</TableHead>
            <TableHead className="font-semibold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow
              key={product.id}
              className="hover:bg-accent/50 border-border/40 transition-colors"
            >
              <TableCell className="font-medium">{product.sku}</TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="h-10 w-10 rounded object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/40?text=?';
                    }}
                  />
                  <span className="font-medium">{product.name}</span>
                </div>
              </TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>
                {product.quantity} {product.unit}
              </TableCell>
              <TableCell className="font-semibold text-primary">
                {formatCurrency(product.price)}
              </TableCell>
              <TableCell>
                <Badge className={statusColors[product.status]} variant="outline">
                  {product.status.replace('-', ' ')}
                </Badge>
              </TableCell>
              <TableCell className="text-sm">{product.supplier}</TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatDate(product.lastUpdated)}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(product)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => onDelete(product.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
