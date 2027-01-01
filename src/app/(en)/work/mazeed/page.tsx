import { MazeedPage } from "@/components/mazeed-page";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("en", "mazeed");

export default function Page() {
  return <MazeedPage locale="en" />;
}
