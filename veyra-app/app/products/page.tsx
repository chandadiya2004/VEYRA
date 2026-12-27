"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import {
  Heart,
  ImagePlus,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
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
import { SAMPLE_PRODUCTS } from "@/lib/mock";
import { formatLabel } from "@/lib/utils";
import type { BeautyProduct, ProductCategory } from "@/types";

const CATEGORY_OPTIONS: Array<{ value: ProductCategory; label: string }> = [
  { value: "cleanser", label: "Cleanser" },
  { value: "toner", label: "Toner" },
  { value: "serum", label: "Serum" },
  { value: "moisturizer", label: "Moisturizer" },
  { value: "sunscreen", label: "Sunscreen" },
  { value: "makeup", label: "Makeup" },
  { value: "haircare", label: "Haircare" },
  { value: "fragrance", label: "Fragrance" },
  { value: "bodycare", label: "Bodycare" },
  { value: "other", label: "Other" },
];

const FILTER_TABS: Array<{ value: "all" | ProductCategory; label: string }> = [
  { value: "all", label: "All" },
  { value: "cleanser", label: "Cleanser" },
  { value: "serum", label: "Serum" },
  { value: "moisturizer", label: "Moisturizer" },
  { value: "sunscreen", label: "Sunscreen" },
  { value: "makeup", label: "Makeup" },
  { value: "haircare", label: "Haircare" },
];

interface DraftFormState {
  name: string;
  brand: string;
  category: ProductCategory;
  shade: string;
  keyIngredients: string;
  expiryMonth: string;
  notes: string;
  imageUrl: string;
}

const EMPTY_DRAFT: DraftFormState = {
  name: "",
  brand: "",
  category: "serum",
  shade: "",
  keyIngredients: "",
  expiryMonth: "",
  notes: "",
  imageUrl: "",
};

export default function ProductsPage() {
  const [products, setProducts] = useState<BeautyProduct[]>(SAMPLE_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<DraftFormState>(EMPTY_DRAFT);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BeautyProduct | null>(null);

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const openAddModal = () => {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (product: BeautyProduct) => {
    setEditingId(product.id);
    setDraft({
      name: product.name,
      brand: product.brand,
      category: product.category,
      shade: product.shade ?? "",
      keyIngredients: product.keyIngredients?.join(", ") ?? "",
      expiryMonth: product.expiryMonth ?? "",
      notes: product.notes ?? "",
      imageUrl: product.imageUrl ?? "",
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFormError("Please select a valid image file (PNG, JPG, or WEBP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((prev) => ({ ...prev, imageUrl: reader.result as string }));
        setFormError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.brand.trim()) {
      setFormError("Product name and brand are required.");
      return;
    }

    const parsedIngredients = draft.keyIngredients
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const nowIso = new Date().toISOString();

    if (editingId) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                name: draft.name.trim(),
                brand: draft.brand.trim(),
                category: draft.category,
                shade: draft.shade.trim() || undefined,
                keyIngredients: parsedIngredients.length
                  ? parsedIngredients
                  : undefined,
                expiryMonth: draft.expiryMonth.trim() || undefined,
                notes: draft.notes.trim() || undefined,
                imageUrl: draft.imageUrl || undefined,
                updatedAt: nowIso,
              }
            : item,
        ),
      );
    } else {
      const nextProduct: BeautyProduct = {
        id: `prod-local-${Date.now()}`,
        name: draft.name.trim(),
        brand: draft.brand.trim(),
        category: draft.category,
        shade: draft.shade.trim() || undefined,
        keyIngredients: parsedIngredients.length ? parsedIngredients : undefined,
        expiryMonth: draft.expiryMonth.trim() || undefined,
        notes: draft.notes.trim() || undefined,
        imageUrl: draft.imageUrl || undefined,
        isFavorite: false,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      setProducts((prev) => [nextProduct, ...prev]);
    }

    setModalOpen(false);
  };

  const toggleFavorite = (id: string) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
      ),
    );
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setProducts((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <AppShell
      eyebrow="Private Vanity"
      title="My Products"
      actions={
        <Button
          variant="primary"
          size="md"
          onClick={openAddModal}
          leftIcon={<Plus className="h-4 w-4" strokeWidth={1.5} />}
        >
          Add Product
        </Button>
      }
    >
      <div className="space-y-9 pb-10">
        {/* Editorial Shelf Header Strip */}
        <div className="relative h-48 overflow-hidden bg-espresso sm:h-56">
          <Image
            src="/images/product-shelf.jpg"
            alt="Minimalist travertine beauty shelf"
            fill
            sizes="100vw"
            className="object-cover opacity-80"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/45 to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-end p-7 sm:p-10">
            <p className="label-caps text-rose-light">
              {products.length} Curated{" "}
              {products.length === 1 ? "Vessel" : "Vessels"}
            </p>
            <p className="mt-2 max-w-lg font-display text-3xl font-light text-ivory sm:text-4xl">
              Your personal shelf shapes every routine.
            </p>
          </div>
        </div>

        <SampleDataBanner message="Preview shelf: Changes are stored in your current browser session only until the Python FastAPI products API is connected." />

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-5 border-b border-champagne pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex items-center gap-6 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter products by category"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.value)}
                  className={`relative shrink-0 pb-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? "text-espresso"
                      : "text-umber hover:text-burgundy"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-burgundy"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-72">
            <Input
              aria-label="Search products"
              placeholder="Search name, brand, or type…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" strokeWidth={1.5} />}
            />
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <EmptyState
            title={
              products.length === 0
                ? "Your vanity shelf is empty"
                : "No products match your view"
            }
            description={
              products.length === 0
                ? "Add the cleansers, serums, pigments, and haircare you already own so VEYRA can build routines around your collection."
                : "Try switching categories or clearing your search query."
            }
            action={
              products.length === 0 ? (
                <Button
                  variant="primary"
                  onClick={openAddModal}
                  leftIcon={<Plus className="h-4 w-4" strokeWidth={1.5} />}
                >
                  Add First Product
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                >
                  Reset Filters
                </Button>
              )
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col justify-between bg-alabaster transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(33,23,25,0.08)]"
              >
                <div>
                  {/* Image or Architectural Monogram Frame */}
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-champagne-soft">
                    {product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-6">
                        <span className="font-display text-5xl font-light text-burgundy/55">
                          {product.brand.slice(0, 1)}
                        </span>
                        <span className="mt-2 text-[10px] uppercase tracking-[0.22em] text-umber">
                          {formatLabel(product.category)}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleFavorite(product.id)}
                      className="focus-ring absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center bg-ivory/90 text-burgundy backdrop-blur-sm transition-colors hover:bg-burgundy hover:text-ivory cursor-pointer"
                      aria-label={
                        product.isFavorite
                          ? "Remove from favorites"
                          : "Mark as favorite"
                      }
                    >
                      <Heart
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        fill={product.isFavorite ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="beige">
                        {formatLabel(product.category)}
                      </Badge>
                      {product.expiryMonth && (
                        <span className="text-[10px] uppercase tracking-[0.14em] text-umber">
                          Exp {product.expiryMonth}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-medium leading-snug text-espresso">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-burgundy">
                      {product.brand}
                      {product.shade ? ` · ${product.shade}` : ""}
                    </p>

                    {product.notes && (
                      <p className="mt-3 text-sm leading-relaxed text-umber">
                        {product.notes}
                      </p>
                    )}

                    {product.keyIngredients &&
                      product.keyIngredients.length > 0 && (
                        <p className="mt-4 text-[11px] text-charcoal/80">
                          {product.keyIngredients.join(" · ")}
                        </p>
                      )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-champagne px-6 py-3.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(product)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:text-burgundy cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(product)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-umber transition-colors hover:text-crimson cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Product" : "Add to Your Shelf"}
        description="Log details for your beauty collection. Optional photo uploads stay locally in your browser during preview."
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              form="product-editor-form"
            >
              {editingId ? "Save Changes" : "Add Product"}
            </Button>
          </>
        }
      >
        <form id="product-editor-form" onSubmit={handleSave} className="space-y-5">
          {formError && (
            <p
              role="alert"
              className="border-l-2 border-crimson bg-crimson-soft/70 px-4 py-2.5 text-xs text-crimson"
            >
              {formError}
            </p>
          )}

          {/* Product image upload */}
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-espresso">
              Product Image (Optional)
            </p>
            {draft.imageUrl ? (
              <div className="relative h-40 w-full overflow-hidden border border-sand bg-champagne-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={draft.imageUrl}
                  alt="Product preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, imageUrl: "" }))}
                  className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center bg-espresso text-ivory hover:bg-burgundy cursor-pointer"
                  aria-label="Remove uploaded image"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <label className="flex h-28 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-sand bg-champagne-soft/45 text-center transition-colors hover:border-burgundy">
                <ImagePlus className="h-5 w-5 text-burgundy" strokeWidth={1.5} />
                <span className="text-xs text-charcoal">
                  Click to upload a bottle or compact photograph
                </span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-umber">
                  PNG, JPG, or WEBP
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Product Name"
              required
              placeholder="e.g. Niacinamide 5% Serum"
              value={draft.name}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, name: e.target.value }))
              }
            />
            <Input
              label="Brand"
              required
              placeholder="e.g. Minimalist"
              value={draft.brand}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, brand: e.target.value }))
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Select
              label="Category"
              value={draft.category}
              options={CATEGORY_OPTIONS}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  category: e.target.value as ProductCategory,
                }))
              }
            />
            <Input
              label="Shade / Variant"
              placeholder="e.g. Dusty Rose"
              value={draft.shade}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, shade: e.target.value }))
              }
            />
            <Input
              label="Expiry Month"
              placeholder="YYYY-MM"
              value={draft.expiryMonth}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, expiryMonth: e.target.value }))
              }
            />
          </div>

          <Input
            label="Key Ingredients"
            placeholder="Ceramides, Hyaluronic acid (comma separated)"
            value={draft.keyIngredients}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, keyIngredients: e.target.value }))
            }
          />

          <Textarea
            label="Personal Notes"
            rows={3}
            placeholder="How your skin reacts, best weather, or preferred step…"
            value={draft.notes}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, notes: e.target.value }))
            }
          />
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Remove Product?"
        description={
          deleteTarget
            ? `Remove "${deleteTarget.name}" by ${deleteTarget.brand} from your preview shelf?`
            : undefined
        }
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Remove
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-umber">
          This only updates your current browser preview. Once connected to the
          Python backend, deletions will sync with your account.
        </p>
      </Modal>
    </AppShell>
  );
}
