import {
  FaBoxOpen,
  FaStar,
  FaRegStar,
  FaTruck,
  FaCheck,
  FaUndo,
  FaShieldAlt,
} from "react-icons/fa";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Product } from "@/types/productType";

const features = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

// Placeholder breakdown (the API doesn't return per-star percentages)
const ratingBars = [
  { star: 5, percent: 25 },
  { star: 4, percent: 60 },
  { star: 3, percent: 25 },
  { star: 2, percent: 5 },
  { star: 1, percent: 5 },
];

const shipping = [
  "Free shipping on orders over $50",
  "Standard delivery: 3-5 business days",
  "Express delivery available (1-2 business days)",
  "Track your order in real-time",
];

const returns = [
  "30-day hassle-free returns",
  "Full refund or exchange available",
  "Free return shipping on defective items",
  "Easy online return process",
];

const triggerClass =
  "h-18 flex-none rounded-none border-0 border-b-2 border-transparent bg-transparent px-6 py-4 text-base text-slate-600 shadow-none hover:text-green-600 data-[state=active]:border-green-600 data-[state=active]:bg-green-50 data-[state=active]:text-green-600 data-[state=active]:shadow-none";

export default function ProductTabs({ product }: { product: Product }) {
  const info = [
    { label: "Category", value: product.category.name },
    { label: "Subcategory", value: product.subcategory[0]?.name ?? "-" },
    { label: "Brand", value: product.brand.name },
    { label: "Items Sold", value: `${product.sold}+ sold` },
  ];

  return (
    <section className="mt-8 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
      <Tabs defaultValue="details" className="gap-0">
        <TabsList className="w-full justify-start rounded-none  border-slate-100 bg-transparent p-0">
          <TabsTrigger value="details" className={triggerClass}>
            <FaBoxOpen size={14} />
            Product Details
          </TabsTrigger>
          <TabsTrigger value="reviews" className={triggerClass}>
            <FaStar size={14} />
            Reviews ({product.ratingsQuantity})
          </TabsTrigger>
          <TabsTrigger value="shipping" className={triggerClass}>
            <FaTruck size={14} />
            Shipping &amp; Returns
          </TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="p-6">
          <h3 className="text-lg font-semibold text-slate-900">About this Product</h3>
          <p className="mt-3 text-slate-600">{product.description}</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-5">
              <h4 className="mb-3 font-medium text-slate-900">Product Information</h4>
              <dl className="space-y-2.5 text-sm">
                {info.map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-right font-medium text-slate-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <h4 className="mb-3 font-medium text-slate-900">Key Features</h4>
              <ul className="space-y-2.5 text-sm text-slate-600">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <FaCheck className="text-green-600" size={13} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="p-6">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
            {/* Summary */}
            <div className="flex shrink-0 flex-col items-center sm:w-44">
              <span className="text-6xl font-bold text-slate-900">
                {product.ratingsAverage}
              </span>
              <div className="mt-2 flex gap-0.5 text-yellow-400">
                {[1, 2, 3, 4, 5].map((n) =>
                  n <= Math.round(product.ratingsAverage) ? (
                    <FaStar key={n} size={18} />
                  ) : (
                    <FaRegStar key={n} size={18} />
                  )
                )}
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Based on {product.ratingsQuantity} reviews
              </p>
            </div>

            <div className="flex-1 space-y-3">
              {ratingBars.map(({ star, percent }) => (
                <div key={star} className="flex items-center gap-4">
                  <span className="w-12 shrink-0 text-sm text-slate-600">{star} star</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-yellow-400"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right text-sm text-slate-600">
                    {percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <hr className="my-8 border-slate-100" />

          <div className="flex flex-col items-center py-6 text-center">
            <FaStar size={44} className="text-slate-300" />
            <p className="mt-4 text-slate-600">Customer reviews will be displayed here.</p>
            <button className="mt-4 font-medium text-green-600 hover:underline">
              Write a Review
            </button>
          </div>
        </TabsContent>


        <TabsContent value="shipping" className="space-y-6 p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: "Shipping Information", Icon: FaTruck, items: shipping },
              { title: "Returns & Refunds", Icon: FaUndo, items: returns },
            ].map(({ title, Icon, items }) => (
              <div
                key={title}
                className="rounded-xl bg-linear-to-br from-green-50 to-green-100/60 p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white">
                    <Icon size={20} />
                  </span>
                  <h4 className="text-lg font-semibold text-slate-900">{title}</h4>
                </div>
                <ul className="mt-5 space-y-3 text-slate-700">
                  {items.map((text) => (
                    <li key={text} className="flex items-center gap-3">
                      <FaCheck className="shrink-0 text-green-600" size={14} />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-5 rounded-xl bg-slate-50 p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
              <FaShieldAlt size={20} />
            </span>
            <div>
              <h4 className="font-semibold text-slate-900">Buyer Protection Guarantee</h4>
              <p className="mt-1 text-slate-600">
                Get a full refund if your order doesn&apos;t arrive or isn&apos;t as described.
                We ensure your shopping experience is safe and secure.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
