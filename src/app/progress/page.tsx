import { progressGroups, STUDY_ORDER } from "@/lib/progress-data";
import ProgressClient from "./ProgressClient";

export const metadata = { title: "My progress · Alex Exam Prep ❤️" };

export default function ProgressPage() {
  return <ProgressClient groups={progressGroups()} order={STUDY_ORDER} />;
}
