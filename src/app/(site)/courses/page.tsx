import type { Metadata } from "next";
import { getCourses } from "@/lib/data";
import { CourseCard } from "@/components/cards";
import { Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "ACCA Courses: SBL, SBR, APM",
  description: "Online ACCA courses for SBL, SBR and APM with marked homework, mock exams, 1:1 Zoom feedback and instalment options.",
};

export default async function CoursesPage() {
  const courses = await getCourses();
  return (
    <>
      <PageHeader
        eyebrow="Courses"
        title="ACCA courses for SBL, SBR and APM"
        intro="Every course is exam-focused: learn the concepts, practise real questions, get your answers marked, and review your mocks 1:1."
      />
      <Section>
        <Container className="grid gap-5 md:grid-cols-2">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </Container>
      </Section>
    </>
  );
}
