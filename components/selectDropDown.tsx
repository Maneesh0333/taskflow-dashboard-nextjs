"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PropsTypes = {
  placeholder?: string;
  items: { label: string; value: string }[];
  value?: string;
  onChange?: (value: "todo" | "in-progress" | "completed") => void;
};

export function SelectDropDown({
  placeholder,
  items,
  value,
  onChange,
}: PropsTypes) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full h-10!">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
