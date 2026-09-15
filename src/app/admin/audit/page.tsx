import { redirect } from "next/navigation";
import { getAdminContext } from "@/lib/admin-context";
import { AuditLog } from "./audit-log";

export const dynamic = "force-dynamic";

export default async function AuditPage() {
  const ctx = await getAdminContext();
  if (!ctx) return redirect("/admin/login");
  if (!ctx.isSuper) return redirect("/admin/dashboard");
  return <AuditLog />;
}