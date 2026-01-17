import { Package, TrendingDown, DollarSign, FolderTree, Plus, FileText, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatsCard } from '@/components/features/StatsCard';
import { useDashboardStats } from '@/hooks/useDashboard';
import { useProducts } from '@/hooks/useProducts';
import { formatCurrency } from '@/lib/utils';
import { Header } from '@/components/layout/Header';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'react-router-dom';
import heroDashboard from '@/assets/hero-dashboard.jpg';

export function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: products, isLoading: productsLoading } = useProducts();

  const lowStockProducts = products?.filter(
    (p) => p.status === 'low-stock' || p.status === 'out-of-stock'
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background border-b border-border/40">
        <div className="absolute inset-0 -z-10 opacity-10">
          <img src={heroDashboard} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold mb-2">Manager Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Overview of your commodities management system
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsLoading ? (
            <>
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </>
          ) : (
            <>
              <StatsCard
                title="Total Products"
                value={stats?.totalProducts || 0}
                icon={Package}
                trend={{ value: 12, isPositive: true }}
              />
              <StatsCard
                title="Low Stock Alerts"
                value={stats?.lowStockItems || 0}
                icon={TrendingDown}
                className="border-l-4 border-l-yellow-500"
              />
              <StatsCard
                title="Total Inventory Value"
                value={formatCurrency(stats?.totalValue || 0)}
                icon={DollarSign}
                trend={{ value: 8, isPositive: true }}
              />
              <StatsCard
                title="Categories"
                value={stats?.categoriesCount || 0}
                icon={FolderTree}
              />
            </>
          )}
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/products">
              <Button className="w-full gap-2 h-auto py-4" variant="outline">
                <Plus className="h-5 w-5" />
                <div className="text-left">
                  <p className="font-semibold">Add New Product</p>
                  <p className="text-xs text-muted-foreground">Create inventory item</p>
                </div>
              </Button>
            </Link>
            <Button className="w-full gap-2 h-auto py-4" variant="outline">
              <FileText className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">Generate Report</p>
                <p className="text-xs text-muted-foreground">Inventory analytics</p>
              </div>
            </Button>
            <Button className="w-full gap-2 h-auto py-4" variant="outline">
              <Users className="h-5 w-5" />
              <div className="text-left">
                <p className="font-semibold">Manage Users</p>
                <p className="text-xs text-muted-foreground">Team permissions</p>
              </div>
            </Button>
          </div>
        </div>

        {/* Low Stock Alert */}
        {!productsLoading && lowStockProducts && lowStockProducts.length > 0 && (
          <div className="glass-card p-6 border-l-4 border-l-yellow-500">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <TrendingDown className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  Low Stock Alerts
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Items requiring immediate attention
                </p>
              </div>
              <Link to="/products">
                <Button variant="outline" size="sm">View All Products</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {lowStockProducts.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-12 w-12 rounded object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://via.placeholder.com/48?text=?';
                      }}
                    />
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-yellow-600 dark:text-yellow-400">
                      {product.quantity} {product.unit}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {product.status.replace('-', ' ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
