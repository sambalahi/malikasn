import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/admin-context";
import { MediaLibrary } from "./media-library";

export const dynamic = "force-dynamic";

export default async function MediasPage() {
  const ctx = await getAdminContext();
  if (!ctx) return redirect("/admin/login");
  if (!ctx.can("medias", "view")) return redirect("/admin/dashboard");
  return <MediaLibrary />;
}