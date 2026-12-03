import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export function InputDemo() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [value, setValue] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (value) params.set("category", value);

    const getParams = params.get("category");
    const getSearch = params.get("search");
    console.log({ getParams, getSearch });

    router.push(`/products?${params.toString()}`);
  };

  const handleReset = () => {
    setSearch("");
    setValue("");

    router.push("/products");
  };

  return (
    <div className="w-full flex justify-center items-center gap-8">
      <div>
        <Field className="">
          <FieldLabel htmlFor="search">Search Input</FieldLabel>
          <Input
            id="search"
            type="text"
            placeholder="search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Field>
      </div>

      <div>
        <FieldLabel htmlFor="search">Select category</FieldLabel>
        <div className="mt-3">
          <Select value={value} onValueChange={setValue}>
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
      <div>
        <Button type="submit" variant="outline" onClick={handleSearch}>
          Search
        </Button>
        <Button type="reset" variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </div>
  );
}
