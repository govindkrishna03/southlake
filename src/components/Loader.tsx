"use client";
import { useEffect, useState } from "react";
import { Lexend_Deca } from "next/font/google";

const lexend = Lexend_Deca({
  subsets: ["latin"],
  weight: "700",
});

export default function Loader() {
  return (
    <div className="bg-black fixed inset-0  flex items-center justify-center z-50">
      <h1
        className={`${lexend.className} text-2xl md:text-6xl font-bold relative overflow-hidden`}
      >
<span
  className={`shine-text`}

>
  southlake.
</span>
      </h1>
    </div>
  );
}