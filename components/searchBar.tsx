"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useTaskStore } from "@/store/useTaskStore";
import { useState, useRef, ChangeEvent } from "react";

export function SearchBar() {
  const setSearchQuery = useTaskStore((s) => s.setSearchQuery);
  const [value, setValue] = useState("");
  
  // Use useRef to persist the timer between renders
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue(val);

    // Clear the existing timer
    if (timerRef.current) clearTimeout(timerRef.current);

    // Set a new timer
    timerRef.current = setTimeout(() => {
      setSearchQuery(val);
    }, 300);
  };

  return (
    <div className="relative w-full">
      <Search 
        size={15} 
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
      />
      <Input
        value={value}
        placeholder="Search tasks..."
        className="pl-9 h-10 focus-visible:ring-1"
        onChange={handleChange}
      />
    </div>
  );
}
