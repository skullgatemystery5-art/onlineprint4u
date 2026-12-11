import { Link } from 'react-router-dom';
import { ArrowRight, Package, PenTool, Notebook, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const items = [
  { icon: PenTool, label: 'Pens, Pencils & Markers' },
  { icon: Notebook, label: 'Copies & Notebooks' },
  { icon: FileText, label: 'A4 Paper Reams & Sheets' },
  { icon: Package, label: 'Geometry, Files & More' },
];

export function StationeryPromo() {
  return (
    <section id="stationery" className="py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12">
          <div className="relative z-10 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                <Package className="h-3.5 w-3.5" /> New: Stationery Store
              </p>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                School &amp; Office Stationery, Delivered to Your Door
              </h2>
              <p className="mt-2 text-sm text-primary-foreground/90">
                Pens, notebooks, A4 paper reams, geometry sets and more — delivered across Patna.
              </p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {items.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2 text-sm">
                    <Icon className="h-4 w-4 shrink-0" /> {label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-stretch gap-3">
              <Button asChild size="lg" variant="secondary" className="gap-2">
                <Link to="/stationery">
                  Shop Stationery <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <p className="text-center text-xs text-primary-foreground/80">
                Patna delivery only (800xxx / 801xxx)
              </p>
            </div>
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 right-24 h-64 w-64 rounded-full bg-white/5"
          />
        </div>
      </div>
    </section>
  );
}
