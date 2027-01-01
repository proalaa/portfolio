import { MazeedPage } from "@/components/mazeed-page";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("ar", "mazeed");

export default function Page() {
  return <MazeedPage locale="ar" />;
}
