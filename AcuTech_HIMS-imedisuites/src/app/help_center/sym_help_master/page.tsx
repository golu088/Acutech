"use client";

import Sym_help_master_sec from "../../../_components/_Area/Help_center/sym_help_master/sym_help_master_sec";


import { useSearchParams } from 'next/navigation';
import React from 'react'

const Sym_help_master = () => {
  const SearchParams = useSearchParams()
  var search = SearchParams.get('help_content_detail_id');
  const help_content_detail_id = Number(search ?? 0)
  const GlayoutParam = SearchParams.get("Glayout");
  return (
    <Sym_help_master_sec help_content_detail_id={help_content_detail_id} layout={GlayoutParam}></Sym_help_master_sec>
  )

}
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Sym_help_master></Sym_help_master>
      </React.Suspense>
    </React.Fragment>
  )
}


export default page
