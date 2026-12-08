"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { LEAD_STATUSES } from "@/lib/leads";

const UpdateLead = z.object({
  id: z.string().min(1),
  status: z.enum(LEAD_STATUSES),
  notes: z.string().max(5000).optional(),
});

export async function updateLead(formData: FormData) {
  await requireUser(FULL_ACCESS);
  const d = UpdateLead.parse(Object.fromEntries(formData));
  await db.lead.update({ where: { id: d.id }, data: { status: d.status, notes: d.notes || null } });
  revalidatePath(`/admin/leads/${d.id}`);
}

export async function deleteLead(formData: FormData) {
  await requireUser(FULL_ACCESS);
  const id = z.string().min(1).parse(formData.get("id"));
  await db.lead.delete({ where: { id } });
  redirect("/admin/leads");
}
