"use client";

import Home_page_sec from "../../_components/_Area/Help_center/home_page/home_page_sec";
import { useSearchParams } from "next/navigation";
const Page = () => {
  // const SearchParams = useSearchParams();
  // let help_id: number | string | null = SearchParams.get("help_id");

  const searchParams = useSearchParams();
  const helpIdParam = searchParams.get("help_id");
  const help_id = Number(helpIdParam ?? 0)
  const StatusCodeParam = searchParams.get("status");
  const status = StatusCodeParam ?? ''
  const GlayoutParam = searchParams.get("Glayout");
  return <Home_page_sec help_id={help_id} layout={GlayoutParam} status={status ?? ''} />;
};
export default Page;
