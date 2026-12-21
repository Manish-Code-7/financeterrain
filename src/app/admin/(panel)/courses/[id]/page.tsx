import Link from "next/link";
import { notFound } from "next/navigation";
import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { blocksToText, plansToText, type PlanInput } from "@/lib/course-format";
import { CourseForm } from "@/components/admin/course-form";
import { deleteCourse } from "../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Edit course" };

export default async function EditCoursePage({ params }: PageProps<"/admin/courses/[id]">) {
  await requireUser(FULL_ACCESS);
  const { id } = await params;
  const course = id === "new" ? null : await db.course.findUnique({ where: { id }, include: { installmentPlans: true } });
  if (id !== "new" && !course) notFound();

  const structure = (course?.structure ?? []) as { title: string; body: string }[];
  const faqs = (course?.faqs ?? []) as { q: string; a: string }[];

  return (
    <>
      <p className="mb-3 text-sm"><Link href="/admin/courses" className="text-muted hover:text-foreground">← All courses</Link></p>
      <CourseForm
        values={{
          id: course?.id,
          title: course?.title ?? "",
          slug: course?.slug ?? "",
          paper: course?.paper ?? "SBL",
          summary: course?.summary ?? "",
          duration: course?.duration ?? "3 months",
          format: course?.format ?? "Live & recorded",
          price: course?.price?.toString() ?? "",
          sittings: course?.sittings.join(", ") ?? "March 2027, June 2027",
          includes: course?.includes.join("\n") ?? "",
          components: course?.components.join(", ") ?? "",
          images: course?.images.join("\n") ?? "",
          structure: blocksToText(structure.map((s) => ({ a: s.title, b: s.body }))),
          faqs: blocksToText(faqs.map((f) => ({ a: f.q, b: f.a }))),
          plans: plansToText((course?.installmentPlans ?? []).map((p) => ({ name: p.name, parts: p.parts as PlanInput["parts"] }))),
          sortOrder: course?.sortOrder ?? 0,
          popular: course?.popular ?? false,
          published: course?.published ?? true,
        }}
      />
      {course && (
        <form action={deleteCourse} className="mt-10 border-t border-line pt-6">
          <input type="hidden" name="id" value={course.id} />
          <ConfirmButton message="Delete this course and its instalment plans permanently? This cannot be undone." className="text-sm text-red-700 hover:underline">Delete this course permanently</ConfirmButton>
          <p className="mt-1 text-xs text-muted">Tip: untick “Visible on website” instead if you might bring it back.</p>
        </form>
      )}
    </>
  );
}
