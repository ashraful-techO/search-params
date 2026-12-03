"use client";

import { Input } from "../ui/input";
import { SelectDemo } from "./CategoryDropdown";
import { InputDemo } from "./InputField";
import { ButtonDemo } from "./Search-Button";

export default function ProductFilter() {
  return (
    <div className="border p-6 rounded-4xl">
      <InputDemo />
      {/* <SelectDemo /> */}
      {/* <ButtonDemo /> */}
    </div>
  );
}
