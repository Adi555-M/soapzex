import { useState } from "react";
import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { addProductToSavedCart, getProductById } from "@/lib/products";

export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = getProductById(params.productId);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => {
    const productName = loaderData?.name ?? "Handmade soap";
    const description = loaderData?.summary ?? "Explore handmade soap from Velora.";
    const title = `${productName} | Velora`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
    };
  },
  component: ProductPage,
  errorComponent: ProductLoadError,
  notFoundComponent: ProductNotFound,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    addProductToSavedCart(product);
    setAdded(true);
  };

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur border-b border-border/60">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl tracking-wide">
            Velora<span className="text-olive">.</span>
          </Link>
          <Link to="/" className="btn-ghost !py-2 !px-4 !text-xs">Shop all</Link>
        </div>
      </header>

      <section className="py-10 md:py-16">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to the collection
          </Link>
          <div className="mt-7 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative overflow-hidden rounded-[2rem] bg-muted shadow-[var(--shadow-lift)]">
              <img
                src={product.img}
                alt={product.name}
                className="aspect-[4/5] w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 bg-card text-xs eyebrow px-4 py-2 rounded-full shadow-[var(--shadow-soft)]">
                Made by hand
              </span>
            </div>

            <div className="py-2">
              <p className="eyebrow mb-4">{product.tag}</p>
              <h1 className="text-4xl md:text-6xl leading-tight">{product.name}</h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground leading-relaxed">
                {product.summary}
              </p>

              <div className="mt-8 grid sm:grid-cols-2 border-y border-border/70">
                <div className="py-5 sm:pr-5">
                  <p className="eyebrow mb-2">The experience</p>
                  <p className="text-sm leading-relaxed">{product.experience}</p>
                </div>
                <div className="py-5 sm:pl-5 sm:border-l border-border/70">
                  <p className="eyebrow mb-2">The ritual</p>
                  <p className="text-sm leading-relaxed">{product.ritual}</p>
                </div>
              </div>

              <p className="mt-7 max-w-xl text-sm text-muted-foreground leading-relaxed">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="eyebrow mb-1">Price</p>
                  <p className="font-serif text-3xl text-olive">₹{product.price}</p>
                </div>
                <button onClick={addToCart} className="btn-primary min-w-48">
                  {added ? "Added to Cart" : "Add to Cart"}
                </button>
              </div>
              {added && (
                <p role="status" className="mt-4 text-sm text-muted-foreground">
                  Added to your cart. <Link to="/" className="underline underline-offset-4">Return to the shop</Link> to review your order.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/35 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-16">
          <div>
            <p className="eyebrow mb-3">A daily essential</p>
            <h2 className="text-3xl md:text-4xl">Made for your ritual.</h2>
          </div>
          <p className="max-w-2xl text-muted-foreground leading-relaxed">
            {product.description} Keep it simple, make a moment of it, and enjoy a handmade bar made for everyday use.
          </p>
        </div>
      </section>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-serif text-xl">Velora<span className="text-olive">.</span></p>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">Explore the collection</Link>
        </div>
      </footer>
    </main>
  );
}

function ProductNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-5">
      <div className="text-center">
        <p className="eyebrow mb-3">Velora</p>
        <h1 className="text-4xl">This soap isn’t in the collection.</h1>
        <Link to="/" className="btn-primary mt-7">View the collection</Link>
      </div>
    </main>
  );
}

function ProductLoadError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <main className="min-h-screen flex items-center justify-center px-5">
      <div className="text-center">
        <p className="eyebrow mb-3">Velora</p>
        <h1 className="text-4xl">This page didn’t load.</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-primary mt-7"
        >
          Try again
        </button>
      </div>
    </main>
  );
}