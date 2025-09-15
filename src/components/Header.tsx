"use client";
import React from "react";
import { HeaderProps } from "@/types/common";

const Header = ({ handleClear }: HeaderProps) => {
  return (
    <div className="font-bold bg-secondary px-10 py-4 border-b-2 border-primary flex justify-between">
      <div style={{ height: 30, width: 80 }} />
      <span className="text-3xl text-white">Review Sense</span>
      <button
        className="text-primary border-2 rounded-3xl cursor-pointer px-5 text-sm hover:brightness-160 active:brightness-100"
        onClick={handleClear}
      >
        Clear
      </button>
    </div>
  );
};
export default Header;
