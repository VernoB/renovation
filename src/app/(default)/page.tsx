import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { preferredLocale } from "@/lib/preferred-locale";

export default async function RootRedirectPage() {
  const locale = preferredLocale((await headers()).get("accept-language"));
  redirect(`/${locale}`);
}
