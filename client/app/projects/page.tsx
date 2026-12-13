import { redirect } from "next/navigation";

// The site is now one scrolling page; keep old links working.
export default function Page() {
  redirect("/#projects");
}
