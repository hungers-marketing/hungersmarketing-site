"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import type { PhoneCountryInputProps } from "@/types";
import { COUNTRY_CODES } from "@/constants/countries";

export default function PhoneCountryInput({
  countryCode,
  phoneNumber,
  phone,
  onCountryChange,
  onCountryCodeChange,
  onPhoneChange,
  onPhoneNumberChange,
  required,
  phonePlaceholder = "Phone / WhatsApp Number",
  error,
  className = "",
}: PhoneCountryInputProps) {
  const selectId = useId();
  const activeCode = countryCode || "+1";
  const activePhone = phone ?? phoneNumber ?? "";

  const handleCountryChange = (val: string) => {
    if (onCountryChange) onCountryChange(val);
    if (onCountryCodeChange) onCountryCodeChange(val);
  };

  const handlePhoneChange = (val: string) => {
    if (onPhoneChange) onPhoneChange(val);
    if (onPhoneNumberChange) onPhoneNumberChange(val);
  };

  const selected =
    COUNTRY_CODES.find((c) => c.code === activeCode) || COUNTRY_CODES[0];

  return (
    <div
      className={`grid grid-cols-[112px_1fr] gap-2 items-center ${
        error ? "field-error rounded-xl" : ""
      } ${className}`}
    >
      <div className="relative group h-full">
        {/* Custom trigger displaying country flag and dial code (no truncated country text) */}
        <div
          aria-hidden="true"
          className="field flex items-center justify-between px-3 h-full cursor-pointer select-none group-focus-within:border-brand/70 group-focus-within:ring-4 group-focus-within:ring-brand/15 transition-colors"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <span className="relative inline-flex items-center justify-center w-5 h-3.5 overflow-hidden rounded-[2px] shrink-0 bg-white/10 shadow-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/flags/${selected.iso.toLowerCase()}.svg`}
                alt={selected.country}
                width={20}
                height={14}
                className="w-full h-full object-cover block"
                loading="eager"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
            </span>
            <span className="text-sm font-semibold text-white/90 tracking-tight">
              {selected.code}
            </span>
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-white/60 shrink-0 ml-1 transition-transform group-hover:text-white" />
        </div>

        {/* Native accessible select layered over the trigger */}
        <select
          id={selectId}
          aria-label="Country code"
          value={activeCode}
          onChange={(event) => handleCountryChange(event.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          required={required}
        >
          {COUNTRY_CODES.map((item) => (
            <option
              key={`${item.code}-${item.country}`}
              value={item.code}
              className="bg-[#1a1a1a] text-white py-2"
            >
              {item.flag} {item.code} ({item.country})
            </option>
          ))}
        </select>
      </div>

      <input
        aria-label="Phone / WhatsApp number"
        value={activePhone}
        onChange={(event) => handlePhoneChange(event.target.value)}
        placeholder={phonePlaceholder}
        className="field"
        required={required}
      />
    </div>
  );
}
