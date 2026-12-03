import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldLabel } from "../ui/field";

export function SelectDemo() {
  return (
    <div className="flex flex-col w-full">
      <FieldLabel htmlFor="search">Select category</FieldLabel>
      <div className="mt-3">
        <Select>
          <SelectTrigger className="w-full max-w-48">
            <SelectValue placeholder="Select a item" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Category</SelectLabel>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="clothing">Clothing</SelectItem>
              <SelectItem value="books">Books</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
