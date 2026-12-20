import { PageHeading, SiteLink } from "@/components/ui";

export default function NotFound() {
  return <div className="inner-page"><PageHeading title="Page unavailable" description="This page may have moved or is still being prepared."><SiteLink href="/" filled>Back home</SiteLink></PageHeading></div>;
}
