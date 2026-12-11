import { useEffect, useMemo, useState } from 'react';
import { Minus, Package, PackageSearch, Plus, ShoppingCart, Loader2, MapPin, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/lib/cart-context';
import {
  getActiveStationeryProducts,
  isPatnaStationeryPincode,
  STATIONERY_PINCODE_MESSAGE,
  type StationeryProduct,
} from '@/lib/stationery';
import { formatINR } from '@/lib/pricing';
import { cn } from '@/lib/utils';

function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge variant="destructive">Out of Stock</Badge>;
  if (stock <= 10) return <Badge className="bg-amber-500 hover:bg-amber-500 text-white">Low Stock</Badge>;
  return <Badge className="bg-emerald-500 hover:bg-emerald-500 text-white">In Stock</Badge>;
}

export default function StationeryPage() {
  const { addStationery, stationeryItems, updateStationeryQty } = useCart();
  const [products, setProducts] = useState<StationeryProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [pinInput, setPinInput] = useState('');
  const [pinSaved, setPinSaved] = useState('');

  const pinOk = isPatnaStationeryPincode(pinSaved);
  const pinChecked = pinSaved.length === 6;

  useEffect(() => {
    let alive = true;
    getActiveStationeryProducts().then((data) => {
      if (!alive) return;
      setProducts(data);
      setLoadError(false);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<string, StationeryProduct[]>();
    for (const p of products) {
      const list = map.get(p.category) ?? [];
      list.push(p);
      map.set(p.category, list);
    }
    return map;
  }, [products]);

  const inCartQty = (productId: string) =>
    stationeryItems.find((s) => s.product_id === productId)?.qty ?? 0;

  const handleAdd = (p: StationeryProduct) => {
    if (!pinChecked) {
      toast.error('Please enter your 6-digit delivery pin code first.');
      return;
    }
    if (!pinOk) {
      toast.error(STATIONERY_PINCODE_MESSAGE);
      return;
    }
    const qty = quantities[p.id] ?? 1;
    const remaining = p.stock - inCartQty(p.id);
    if (qty > remaining) {
      toast.error(`Only ${p.stock} unit(s) available.`);
      return;
    }
    addStationery(p, qty);
    setQuantities((prev) => ({ ...prev, [p.id]: 1 }));
    toast.success(`${p.name} added to cart.`);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30 py-10">
        <div className="container mx-auto max-w-7xl px-4 lg:px-8">
          {/* Header */}
          <div className="mb-8 text-center">
            <Badge className="mb-3 bg-primary/10 text-primary hover:bg-primary/10" variant="secondary">
              <Package className="mr-1 h-3.5 w-3.5" /> Stationery Store
            </Badge>
            <h1 className="font-display text-3xl font-bold sm:text-4xl">School &amp; Office Stationery</h1>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              Pens, notebooks, A4 paper reams, geometry sets and more — delivered to your doorstep.
              Delivery available in Patna only (800xxx / 801xxx pin codes).
            </p>
          </div>

          {/* Pin code gate */}
          <Card className="mx-auto mb-10 max-w-2xl">
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <div className="flex-1">
                <label className="mb-1.5 block text-sm font-medium">Delivery Pin Code</label>
                <Input
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit pin code (e.g. 801503)"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className={cn(
                    'max-w-xs',
                    pinChecked && (pinOk ? 'border-emerald-500' : 'border-destructive')
                  )}
                />
              </div>
              <Button
                className="sm:self-end"
                onClick={() => {
                  if (pinInput.length !== 6) {
                    toast.error('Please enter a valid 6-digit pin code.');
                    return;
                  }
                  setPinSaved(pinInput);
                  if (!isPatnaStationeryPincode(pinInput)) {
                    toast.error(STATIONERY_PINCODE_MESSAGE);
                  } else {
                    toast.success('Patna delivery confirmed. Happy shopping!');
                  }
                }}
              >
                Check Delivery
              </Button>
              {pinChecked && (
                <div className="sm:self-end">
                  {pinOk ? (
                    <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                      <CheckCircle2 className="h-4 w-4" /> Delivering to {pinSaved}
                    </p>
                  ) : (
                    <p className="max-w-xs text-sm font-medium text-destructive">{STATIONERY_PINCODE_MESSAGE}</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Products */}
          {loading ? (
            <div className="flex flex-col items-center gap-3 py-20">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <p className="text-muted-foreground">Loading stationery products...</p>
            </div>
          ) : loadError || products.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-20 text-center">
              <PackageSearch className="h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                {loadError
                  ? 'Could not load products. Please refresh and try again.'
                  : 'No stationery products available right now. Please check back soon.'}
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {[...grouped.entries()].map(([category, items]) => (
                <section key={category}>
                  <h2 className="mb-4 font-display text-xl font-bold">{category}</h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((p) => {
                      const qty = quantities[p.id] ?? 1;
                      const out = p.stock <= 0;
                      const remaining = p.stock - inCartQty(p.id);
                      return (
                        <Card key={p.id} className="overflow-hidden pt-0 transition-shadow hover:shadow-md">
                          <CardContent className="flex h-full flex-col gap-2 p-4">
                            <div className="mb-1 flex h-36 items-center justify-center overflow-hidden rounded-lg bg-muted">
                              {p.image_url ? (
                                <img src={p.image_url} alt={p.name} className="h-full w-full object-cover" />
                              ) : (
                                <Package className="h-10 w-10 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-display text-sm font-semibold leading-tight">{p.name}</h3>
                              <StockBadge stock={p.stock} />
                            </div>
                            <p className="text-xs text-muted-foreground">{p.category}</p>
                            {p.pack_info && <p className="text-xs text-muted-foreground">{p.pack_info}</p>}
                            <p className="font-display text-lg font-bold text-primary">{formatINR(p.price)}</p>
                            <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                              <div className="flex items-center rounded-md border border-border">
                                <button
                                  type="button"
                                  className="px-2 py-1 text-muted-foreground hover:text-foreground disabled:opacity-40"
                                  onClick={() => setQuantities((prev) => ({ ...prev, [p.id]: Math.max(1, qty - 1) }))}
                                  disabled={out || qty <= 1}
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-8 text-center text-sm font-medium">{qty}</span>
                                <button
                                  type="button"
                                  className="px-2 py-1 text-muted-foreground hover:text-foreground disabled:opacity-40"
                                  onClick={() => setQuantities((prev) => ({ ...prev, [p.id]: Math.min(remaining, qty + 1) }))}
                                  disabled={out || qty >= remaining}
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <Button
                                size="sm"
                                className="gap-1.5"
                                disabled={out || (pinChecked && !pinOk)}
                                onClick={() => handleAdd(p)}
                              >
                                <ShoppingCart className="h-3.5 w-3.5" />
                                Add to Cart
                              </Button>
                            </div>
                            {inCartQty(p.id) > 0 && (
                              <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1 text-xs">
                                <span className="text-muted-foreground">In cart: {inCartQty(p.id)}</span>
                                <div className="flex items-center gap-1">
                                  <button
                                    className="px-1 text-muted-foreground hover:text-foreground"
                                    onClick={() => updateStationeryQty(p.id, inCartQty(p.id) - 1)}
                                    aria-label="Reduce cart quantity"
                                  >
                                    −
                                  </button>
                                  <button
                                    className="px-1 text-muted-foreground hover:text-foreground"
                                    onClick={() => updateStationeryQty(p.id, Math.min(p.stock, inCartQty(p.id) + 1))}
                                    aria-label="Increase cart quantity"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
