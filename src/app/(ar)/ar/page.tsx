import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata("ar", "home");

export default function Page() {
  return <HomePage locale="ar" />;
}
