import { Truck, Clock, PackageSearch, ShieldCheck } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

const deliveryZones = [
  { zone: 'Patna Local (Gola Road & Nearby Areas)', time: 'Same Day / Next Business Day' },
  { zone: 'Major Metro Cities (Delhi, Mumbai, Bengaluru, Kolkata, etc.)', time: '2 – 4 Business Days' },
  { zone: 'Tier-2 & Tier-3 Cities', time: '3 – 5 Business Days' },
  { zone: 'Remote & Out-of-Delivery-Area Pincodes', time: '5 – 7 Business Days' },
];

export default function ShippingPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-muted/30 py-10">
        <div className="container mx-auto max-w-4xl px-4 lg:px-8">
          {/* Page Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Truck className="h-7 w-7" />
            </div>
            <h1 className="font-display text-3xl font-bold sm:text-4xl">Shipping &amp; Delivery Policy</h1>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Everything you need to know about our nationwide dispatch schedules, delivery charges, and
              order tracking at Online Print 4U.
            </p>
          </div>

          {/* Content Card */}
          <div className="animate-fade-in rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
            {/* Section 1 */}
            <section className="mb-10">
              <h2 className="mb-3 flex items-center gap-2.5 font-display text-xl font-bold">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  1
                </span>
                Estimated Delivery Timelines
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                We print and ship orders across India, with standard delivery taking 2–7 business days
                depending on your destination pincode. Orders are typically dispatched from our Patna
                facility within 24 hours of confirmation.
              </p>
              <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50 text-left">
                      <th className="px-4 py-3 font-semibold">Destination Zone</th>
                      <th className="px-4 py-3 font-semibold">Estimated Delivery Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deliveryZones.map((row) => (
                      <tr key={row.zone} className="border-b border-border/50 last:border-b-0">
                        <td className="px-4 py-3 text-muted-foreground">{row.zone}</td>
                        <td className="px-4 py-3 font-medium">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 2 */}
            <section className="mb-10">
              <h2 className="mb-3 flex items-center gap-2.5 font-display text-xl font-bold">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  2
                </span>
                Shipping &amp; Delivery Charges
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Delivery fees are calculated automatically at checkout based on your delivery pincode,
                total parcel weight, and chosen shipping method. You will always see the exact,
                transparent shipping fee on the checkout screen before making your payment.
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="mb-3 flex items-center gap-2.5 font-display text-xl font-bold">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  3
                </span>
                Missing or &ldquo;Delivered&rdquo; Marked Packages
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                If your tracking status shows &lsquo;Delivered&rsquo; but you have not received the
                parcel, please first check with your building security guard, reception desk, hostel
                warden, or family members. If the package still cannot be located, reach out to our
                support team at{' '}
                <a
                  href="tel:+917808981226"
                  className="font-medium text-primary hover:underline"
                >
                  +91 78089 81226
                </a>{' '}
                within 24 hours of the delivery update—we will immediately raise an inquiry with our
                courier partner to trace the parcel or arrange a replacement print.
              </p>
            </section>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" /> Dispatch within 24 hours
              </span>
              <span className="flex items-center gap-1.5">
                <PackageSearch className="h-4 w-4 text-primary" /> Track every order
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" /> Secure, tamper-proof packaging
              </span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
