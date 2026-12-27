import { redirect } from "next/navigation";
import { current } from "@/lib/docs";
export default function Home() {
  redirect(`/docs/${current}`);
}
