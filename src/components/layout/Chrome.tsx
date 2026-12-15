"use client";

import { useState } from "react";
import { Nav } from "./Nav";
import { CommandPalette } from "./CommandPalette";

/** Client shell that owns the shared palette state for the nav. */
export function Chrome() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Nav onOpenPalette={() => setOpen(true)} />
      <CommandPalette open={open} setOpen={setOpen} />
    </>
  );
}
