import { extraLongDistance } from "@/content/routes";
import { services } from "@/content/services";
import { storagePages } from "@/content/storage";

/** Pages kept out of search until Boxhubb confirms their facts (they carry noindex too). */
export const NOINDEX = new Set([
  "/login",
  "/reviews",
  "/terms-and-conditions",
  ...[...services, ...storagePages, ...extraLongDistance].filter((s) => s.needsConfirm).map((s) => s.slug),
]);

