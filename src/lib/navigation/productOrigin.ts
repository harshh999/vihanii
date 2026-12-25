export interface ProductOrigin {
  href: string;
  label: string;
  type: "industry" | "home" | "products";
  scrollY: number;
}

const ORIGIN_KEY = "vihani-product-origin";
const RESTORE_SCROLL_KEY = "vihani-restore-scroll";

export function saveProductOrigin(
  origin: Omit<ProductOrigin, "scrollY">
): void {
  if (typeof window === "undefined") return;
  try {
    const payload: ProductOrigin = {
      ...origin,
      scrollY: window.scrollY,
    };
    sessionStorage.setItem(ORIGIN_KEY, JSON.stringify(payload));
  } catch {}
}

export function getProductOrigin(): ProductOrigin | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(ORIGIN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ProductOrigin;
    if (!parsed || typeof parsed.href !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function markScrollRestore(pathname: string, scrollY: number): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(
      RESTORE_SCROLL_KEY,
      JSON.stringify({ pathname, scrollY })
    );
  } catch {}
}

export function consumeScrollRestore(pathname: string): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(RESTORE_SCROLL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { pathname: string; scrollY: number };
    if (parsed?.pathname === pathname && typeof parsed.scrollY === "number") {
      sessionStorage.removeItem(RESTORE_SCROLL_KEY);
      return parsed.scrollY;
    }
    return null;
  } catch {
    return null;
  }
}
