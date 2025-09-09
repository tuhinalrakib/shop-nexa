/**
 * frontend/
  app/
    (public)/
      layout.tsx
      page.tsx                // Home (ISR)
      products/
        page.tsx              // listing (SSR/ISR)
      product/
        [slug]/
          page.tsx            // PDP (SSR/ISR)
    (private)/
      layout.tsx
      cart/page.tsx           // client (RTKQ)
      checkout/page.tsx
      orders/page.tsx
      orders/[id]/page.tsx
      account/page.tsx
      admin/
        layout.tsx
        dashboard/page.tsx
        products/page.tsx
        orders/page.tsx
  components/
    ui/ ...                   // shadcn as needed
    product/
      ProductCard.tsx
      Price.tsx
    common/
      Header.tsx
      Footer.tsx
      Protected.tsx
  lib/
    apiClient.ts              // fetch base (for SSR) if needed
    socket.ts                 // socket.io client
    utils.ts
    cloudinary.ts             // upload helper
  redux/
    store.ts
    api.ts                    // RTK Query createApi
    slices/
      authSlice.ts
      cartSlice.ts
  styles/
    globals.css
  public/
  next.config.js
  tailwind.config.js

 * 
 */