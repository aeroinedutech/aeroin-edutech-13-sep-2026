'use client';

import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

export function FilterSelect({
  value,
  onChange,
  all,
  options,
  testId,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  all: string;
  options: string[];
  testId?: string;
  placeholder?: string;
}) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger
        className="flex h-11 w-full items-center justify-between gap-3 rounded-full border border-[#0A1640]/10 bg-white px-4 text-sm font-medium text-[#0A1640] outline-none transition-colors focus:border-[#0047FF] sm:w-48"
        data-testid={testId}
        aria-label={placeholder ?? all}
      >
        <Select.Value />
        <Select.Icon>
          <ChevronDown className="h-4 w-4 text-[#0A1640]/60" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          className="z-[60] max-h-72 overflow-hidden rounded-2xl border border-[#0A1640]/10 bg-white shadow-[0_24px_60px_-20px_rgba(10,22,64,0.3)]"
        >
          <Select.Viewport className="p-1">
            <Select.Item
              value="all"
              className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-[#0A1640] outline-none data-[highlighted]:bg-[#F5F6F2]"
            >
              <Select.ItemText>{all}</Select.ItemText>
              <Select.ItemIndicator>
                <Check className="h-4 w-4 text-[#0047FF]" />
              </Select.ItemIndicator>
            </Select.Item>
            {options.map((option) => (
              <Select.Item
                key={option}
                value={option}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-[#0A1640] outline-none data-[highlighted]:bg-[#F5F6F2]"
              >
                <Select.ItemText>{option}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check className="h-4 w-4 text-[#0047FF]" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
