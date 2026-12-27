"use client";

import { useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle2,
  Eye,
  Heart,
  ImagePlus,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  EmptyState,
  Input,
  Modal,
  SampleDataBanner,
  Select,
  Textarea,
} from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_PRODUCTS } from "@/data/mock-data";
import { formatCurrency, formatLabel, getExpiryStatus } from "@/lib/utils";
import type { BeautyProduct, ProductCategory } from "@/types";

const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  brand: z.string().min(1, "Brand name is required"),
  category: z.string().min(1, "Category is required"),
  shade: z.string().optional(),
  price: z.string().optional(),
  purchaseDate: z.string().optional(),
  expiryDate: z.string().optional(),
  notes: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

const CATEGORY_OPTIONS = [
  "cleanser",
  "toner",
  "serum",
  "moisturizer",
  "sunscreen",
  "primer",
  "foundation",
  "concealer",
  "blush",
  "eyes",
  "lips",
  "setting",
  "haircare",
  "fragrance",
  "other",
].map((v) => ({ value: v, label: formatLabel(v) }));

const SHOPPING_GAP_RECS = [
  {
    id: "shop-1",
    name: "Gentle Micellar Cleansing Water",
    brand: "Bioderma",
    price: 499,
    reason: "Only gap identified for effortless double cleansing on event nights.",
  },
  {
    id: "shop-2",
    name: "Clear Brow Sculpting Gel",
    brand: "e.l.f.",
    price: 450,
    reason: "Complements your existing soft-minimalist daily routine.",
  },
];

export default function InventoryPage() {
  const [products, setProducts] = useState<BeautyProduct[]>(SAMPLE_PRODUCTS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BeautyProduct | null>(null);
  const [detailProduct, setDetailProduct] = useState<BeautyProduct | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [purchaseTarget, setPurchaseTarget] = useState<string | null>(null);
  const [confirmedNote, setConfirmedNote] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: { category: "serum" },
  });

  const filtered = products.filter((p) => {
    const matchCat = categoryFilter === "all" || p.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const openAdd = () => {
    setEditing(null);
    setImagePreview("");
    reset({
      name: "",
      brand: "",
      category: "serum",
      shade: "",
      price: "",
      purchaseDate: "",
      expiryDate: "",
      notes: "",
    });
    setModalOpen(true);
  };

  const openEdit = (product: BeautyProduct) => {
    setEditing(product);
    setImagePreview(product.imageUrl ?? "");
    reset({
      name: product.name,
      brand: product.brand,
      category: product.category,
      shade: product.shade ?? "",
      price: product.price ? String(product.price) : "",
      purchaseDate: product.purchaseDate ?? "",
      expiryDate: product.expiryDate ?? "",
      notes: product.notes ?? "",
    });
    setModalOpen(true);
  };

  const onImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (values: ProductFormValues) => {
    const parsedPrice = values.price ? Number(values.price) : undefined;
    if (editing) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editing.id
            ? {
                ...item,
                name: values.name,
                brand: values.brand,
                category: values.category as ProductCategory,
                shade: values.shade || undefined,
                price: Number.isFinite(parsedPrice) ? parsedPrice : undefined,
                purchaseDate: values.purchaseDate || undefined,
                expiryDate: values.expiryDate || undefined,
                notes: values.notes || undefined,
                imageUrl: imagePreview || undefined,
                updatedAt: "2026-12-27T12:00:00Z",
              }
            : item,
        ),
      );
    } else {
      const next: BeautyProduct = {
        id: `inv-${products.length + 1}-${values.name.slice(0, 3).toLowerCase()}`,
        name: values.name,
        brand: values.brand,
        category: values.category as ProductCategory,
        shade: values.shade || undefined,
        price: Number.isFinite(parsedPrice) ? parsedPrice : undefined,
        purchaseDate: values.purchaseDate || undefined,
        expiryDate: values.expiryDate || undefined,
        notes: values.notes || undefined,
        imageUrl: imagePreview || undefined,
        isFavorite: false,
        createdAt: "2026-12-27T12:00:00Z",
        updatedAt: "2026-12-27T12:00:00Z",
      };
      setProducts((prev) => [next, ...prev]);
    }
    setModalOpen(false);
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
    if (detailProduct?.id === id) setDetailProduct(null);
  };

  return (
    <AppShell
      eyebrow="Module 04 · Shelf-First Management"
      title="Makeup Inventory"
      actions={
        <Button
          variant="primary"
          onClick={openAdd}
          leftIcon={<Plus className="h-4 w-4" strokeWidth={1.5} />}
        >
          Add Product
        </Button>
      }
    >
      <PageMotion className="space-y-9 pb-10">
        <SampleDataBanner message="Validated with React Hook Form & Zod. VEYRA never purchases automatically — every shopping suggestion requires your explicit confirmation." />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <Input
              aria-label="Search inventory"
              placeholder="Search name, brand, or category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="h-4 w-4" strokeWidth={1.5} />}
            />
          </div>
          <div className="w-full sm:w-52">
            <Select
              aria-label="Filter category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              options={[{ value: "all", label: "All Categories" }, ...CATEGORY_OPTIONS]}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No inventory products found"
            description="Try adjusting your filters or add a new item to your personal vanity."
            action={<Button onClick={openAdd}>Add Product</Button>}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const expiry = getExpiryStatus(product.expiryDate);
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between border border-champagne bg-alabaster"
                >
                  <div>
                    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-champagne-soft">
                      {product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-5xl font-light text-burgundy/55">
                          {product.brand.slice(0, 1)}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setProducts((prev) =>
                            prev.map((item) =>
                              item.id === product.id
                                ? { ...item, isFavorite: !item.isFavorite }
                                : item,
                            ),
                          )
                        }
                        className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center bg-ivory/90 text-burgundy cursor-pointer"
                        aria-label="Toggle favorite"
                      >
                        <Heart
                          className="h-4 w-4"
                          strokeWidth={1.5}
                          fill={product.isFavorite ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="beige">{formatLabel(product.category)}</Badge>
                        <Badge
                          variant={
                            expiry === "expired"
                              ? "berry"
                              : expiry === "expiring_soon"
                                ? "amber"
                                : "sage"
                          }
                        >
                          {expiry === "expired"
                            ? "Expired"
                            : expiry === "expiring_soon"
                              ? "Expiring Soon"
                              : "Safe"}
                        </Badge>
                      </div>
                      <h2 className="mt-3 font-display text-2xl font-medium text-espresso">
                        {product.name}
                      </h2>
                      <p className="text-xs uppercase tracking-[0.14em] text-burgundy">
                        {product.brand}
                        {product.shade ? ` · ${product.shade}` : ""}
                      </p>
                      {product.price !== undefined && (
                        <p className="mt-2 text-xs text-umber">
                          Value: {formatCurrency(product.price)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-champagne px-5 py-3 text-[11px] uppercase tracking-[0.14em]">
                    <button
                      type="button"
                      onClick={() => setDetailProduct(product)}
                      className="inline-flex items-center gap-1 text-espresso hover:text-burgundy cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" /> Details
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(product)}
                      className="inline-flex items-center gap-1 text-charcoal hover:text-burgundy cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeProduct(product.id)}
                      className="inline-flex items-center gap-1 text-umber hover:text-crimson cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Shopping Gap Suggestions (Explicit Confirmation Required) */}
        <section className="border-t border-champagne pt-8">
          <div className="mb-5">
            <p className="label-caps flex items-center gap-2 text-burgundy">
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
              Optional Gap Additions
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-espresso">
              Only considered after checking your owned shelf
            </h2>
          </div>

          {confirmedNote && (
            <div className="mb-5 flex items-center gap-2 border-l-2 border-sage bg-sage-soft px-4 py-3 text-xs text-sage">
              <CheckCircle2 className="h-4 w-4" />
              {confirmedNote}
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {SHOPPING_GAP_RECS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-champagne bg-champagne-soft/45 p-6 sm:flex-row sm:items-center sm:gap-5"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-burgundy">
                    {item.brand}
                  </p>
                  <h3 className="font-display text-2xl font-medium text-espresso">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-umber">{item.reason}</p>
                </div>
                <div className="mt-4 flex items-center gap-4 sm:mt-0 sm:flex-col sm:items-end">
                  <span className="font-display text-2xl text-espresso">
                    {formatCurrency(item.price)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPurchaseTarget(item.name)}
                  >
                    Save to Wishlist
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </PageMotion>

      {/* Add / Edit Modal (RHF + Zod) */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit Inventory Item" : "Add to Inventory"}
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="inv-form" variant="burgundy">
              {editing ? "Save Changes" : "Add Product"}
            </Button>
          </>
        }
      >
        <form id="inv-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <label className="flex h-24 cursor-pointer items-center justify-center gap-2 border border-dashed border-sand bg-champagne-soft/45 text-xs text-charcoal hover:border-burgundy">
            <ImagePlus className="h-4 w-4 text-burgundy" />
            <span>{imagePreview ? "Replace product photo" : "Upload optional product photo"}</span>
            <input type="file" accept="image/*" onChange={onImageChange} className="sr-only" />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Product Name" error={errors.name?.message} {...register("name")} />
            <Input label="Brand" error={errors.brand?.message} {...register("brand")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Select label="Category" options={CATEGORY_OPTIONS} {...register("category")} />
            <Input label="Shade" {...register("shade")} />
            <Input label="Price (INR)" type="number" {...register("price")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Purchase Date" type="date" {...register("purchaseDate")} />
            <Input label="Expiry Date" type="date" {...register("expiryDate")} />
          </div>
          <Textarea label="Notes" rows={2} {...register("notes")} />
        </form>
      </Modal>

      {/* Product Detail Modal */}
      <Modal
        open={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        title={detailProduct?.name ?? "Product Detail"}
        description={detailProduct ? `${detailProduct.brand} · ${formatLabel(detailProduct.category)}` : undefined}
        size="md"
      >
        {detailProduct && (
          <div className="space-y-4 text-sm text-charcoal">
            <dl className="grid grid-cols-2 gap-4 border-y border-champagne py-4 text-xs">
              <div><dt className="text-umber uppercase tracking-wider">Shade</dt><dd className="mt-1 font-medium">{detailProduct.shade ?? "—"}</dd></div>
              <div><dt className="text-umber uppercase tracking-wider">Price</dt><dd className="mt-1 font-medium">{detailProduct.price ? formatCurrency(detailProduct.price) : "—"}</dd></div>
              <div><dt className="text-umber uppercase tracking-wider">Purchased</dt><dd className="mt-1 font-medium">{detailProduct.purchaseDate ?? "—"}</dd></div>
              <div><dt className="text-umber uppercase tracking-wider">Expires</dt><dd className="mt-1 font-medium">{detailProduct.expiryDate ?? detailProduct.expiryMonth ?? "—"}</dd></div>
            </dl>
            {detailProduct.keyIngredients && (
              <p className="text-xs"><strong>Key Ingredients:</strong> {detailProduct.keyIngredients.join(", ")}</p>
            )}
            {detailProduct.notes && <p className="text-xs text-umber">{detailProduct.notes}</p>}
          </div>
        )}
      </Modal>

      {/* Explicit Confirmation Modal for Shopping Action */}
      <Modal
        open={Boolean(purchaseTarget)}
        onClose={() => setPurchaseTarget(null)}
        title="Confirm Wishlist Action"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setPurchaseTarget(null)}>Cancel</Button>
            <Button
              variant="burgundy"
              onClick={() => {
                setConfirmedNote(`"${purchaseTarget}" added to your local preview wishlist. No purchase was made.`);
                setPurchaseTarget(null);
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-umber">
          VEYRA never places orders automatically. Confirm to add{" "}
          <strong className="text-espresso">{purchaseTarget}</strong> to your
          local preview wishlist only.
        </p>
      </Modal>
    </AppShell>
  );
}
