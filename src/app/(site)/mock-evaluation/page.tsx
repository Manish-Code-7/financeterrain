import { permanentRedirect } from "next/navigation";

// Mock evaluation is now the "SBL Mocks" course.
export default function MockEvaluationPage() {
  permanentRedirect("/courses/sbl-mocks");
}
