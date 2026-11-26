'use client';

import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';

export interface ProjectsSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProjectsSearch({ value, onChange }: ProjectsSearchProps) {
  return (
    <div className="relative w-full">
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search name, location, or keyword..."
        aria-label="Search projects by name, location, or keyword"
        leftAdornment={<Search className="h-4 w-4" aria-hidden="true" />}
        className={value.length > 0 ? 'pr-11' : undefined}
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear project search"
          className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-[var(--text-muted)] hover:bg-[var(--state-hover-bg)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
