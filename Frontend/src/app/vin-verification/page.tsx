"use client";

import React, { useState, useRef, useEffect } from "react";
import { ShieldCheck, ChevronDown, CheckCircle, AlertCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { sendContact, resetContactState } from "@/redux/Slice/contactSlice";
import api from "@/utils/api";
import { useLanguage } from "@/utils/LanguageContext";

export default function VinVerificationPage() {
  const { language } = useLanguage();
  const dispatch = useAppDispatch();
  const { loading: submitting, success } = useAppSelector((state) => state.contact);

  const [vin, setVin] = useState("");
  const [oemNumber, setOemNumber] = useState("");
  const [vehicleMake, setVehicleMake] = useState("");
  const [makeDropdownOpen, setMakeDropdownOpen] = useState(false);
  const makeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (makeDropdownRef.current && !makeDropdownRef.current.contains(e.target as Node)) {
        setMakeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  const isPl = language === "pl";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (vin.trim().length !== 17) {
      setError(
        isPl
          ? "Numer VIN musi zawierać dokładnie 17 znaków."
          : "VIN number must be exactly 17 characters."
      );
      return;
    }

    try {
      let uploadedImageUrl: string | undefined;
      if (uploadedFile) {
        const fd = new FormData();
        fd.append("file", uploadedFile);
        fd.append("folder", "queries");
        const uploadRes = await api.post("/upload", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        uploadedImageUrl = uploadRes?.data?.data?.url;
      }

      await dispatch(
        sendContact({
          name: "VIN Verification Request",
          email: "vin-verification@lampaizderzak.pl",
          phone: "+48 000 000 000",
          category: vehicleMake || "VIN Verification",
          carModel: vehicleMake || "",
          vin: vin.trim(),
          oemNumber: oemNumber.trim() || undefined,
          image: uploadedImageUrl,
          message: `VIN: ${vin.trim()}${oemNumber ? ` | OEM: ${oemNumber.trim()}` : ""}${uploadedFile ? ` | File: ${uploadedFile.name}` : ""
            }`,
        } as any)
      ).unwrap();

      setVin("");
      setOemNumber("");
      setVehicleMake("");
      setUploadedFile(null);
      setTimeout(() => {
        dispatch(resetContactState());
      }, 6000);
    } catch {
      setError(
        isPl
          ? "Nie udało się wysłać zgłoszenia. Spróbuj ponownie."
          : "Failed to submit verification request. Please try again."
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#142122] text-white flex items-center py-16 sm:py-24">
      <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5">
            <span className="block text-[11px] font-semibold tracking-[0.22em] text-[#9CA2A2] uppercase">
              {isPl ? "WERYFIKACJA POJAZDU" : "VEHICLE VERIFICATION"}
            </span>
            <h1 className="text-54 sm:text-54 lg:text-[54px] font-light text-white tracking-tight leading-[1.12]">
              {isPl
                ? "Znajdź właściwą część po numerze VIN"
                : "Find the right part using VIN"}
            </h1>
            <p className="text-[#9CA2A2] text-[14px] sm:text-[15px] leading-relaxed max-w-lg">
              {isPl
                ? "Numer VIN pomaga zidentyfikować dokładną wersję pojazdu. Jeśli automatyczne dane są niedostępne, przekażemy Twoje zgłoszenie do ręcznej weryfikacji – bez generowania fikcyjnych wyników."
                : "VIN number helps identify the exact vehicle version. If automatic data is unavailable, we will forward your application for manual verification - no fictitious result generated."}
            </p>

            <div className="pt-4 flex items-start gap-3">
              <ShieldCheck size={18} className="text-[#10B981] shrink-0 mt-0.5" />
              <div>
                <p className="text-[16px] font-bold text-white">
                  {isPl ? "Bezpieczne wykorzystanie danych" : "Secure data usage"}
                </p>
                <p className="text-[14px] font-regular text-[#7A8A91] mt-0.5">
                  {isPl
                    ? "Numer VIN zostanie użyty wyłącznie do identyfikacji pojazdu i obsługi zapytania."
                    : "The VIN number will be used only to identify the vehicle and process the inquiry."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: White Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[460px] bg-white text-[#111827] border-t-[3px] border-[#33FDFF] p-7 sm:p-9 shadow-2xl">
              {success && (
                <div className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle size={16} className="shrink-0 text-emerald-600" />
                  <span>
                    {isPl
                      ? "Zgłoszenie zostało wysłane do weryfikacji!"
                      : "Your VIN verification request has been submitted!"}
                  </span>
                </div>
              )}

              {error && (
                <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0 text-red-500" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* VIN NUMBER */}
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.08em] text-[#4B5563] uppercase mb-1.5">
                    {isPl ? "NUMER VIN" : "VIN NUMBER"}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={17}
                      value={vin}
                      onChange={(e) => setVin(e.target.value.toUpperCase())}
                      placeholder={isPl ? "17 znaków" : "17 characters"}
                      className="w-full border border-[#D1D5DB] px-3.5 py-2.5 pr-12 text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#00C2CB]"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#9CA3AF]">
                      {vin.length}/17
                    </span>
                  </div>
                </div>

                {/* OEM / OE PART NUMBER (OPTIONAL) */}
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.08em] text-[#4B5563] uppercase mb-1.5">
                    {isPl
                      ? "NUMER CZĘŚCI OEM / OE (OPCJONALNIE)"
                      : "OEM / OE PART NUMBER (OPTIONAL)"}
                  </label>
                  <input
                    type="text"
                    value={oemNumber}
                    onChange={(e) => setOemNumber(e.target.value)}
                    className="w-full border border-[#D1D5DB] px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#00C2CB]"
                  />
                </div>

                {/* VEHICLE MAKE (OPTIONAL) */}
                <div>
                  <label className="block text-[10px] font-bold tracking-[0.08em] text-[#4B5563] uppercase mb-1.5">
                    {isPl ? "MARKA POJAZDU (OPCJONALNIE)" : "VEHICLE MAKE (OPTIONAL)"}
                  </label>
                  <div className="relative" ref={makeDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setMakeDropdownOpen((prev) => !prev)}
                      aria-expanded={makeDropdownOpen}
                      className="w-full flex items-center justify-between border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:outline-none focus:border-[#00C2CB] cursor-pointer"
                    >
                      <span className={vehicleMake ? "text-[#111827]" : "text-[#6B7280]"}>
                        {vehicleMake || (isPl ? "Wybierz" : "Select")}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-[#4B5563] transition-transform duration-200 ${makeDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {makeDropdownOpen && (
                      <div className="absolute left-0 right-0 mt-1 bg-white border border-[#D1D5DB] shadow-lg max-h-52 overflow-y-auto z-50">
                        {[
                          { value: "", label: isPl ? "Wybierz" : "Select" },
                          { value: "BMW", label: "BMW" },
                          { value: "Mercedes-Benz", label: "Mercedes-Benz" },
                          { value: "Audi", label: "Audi" },
                          { value: "Range Rover", label: "Range Rover" },
                          { value: "Toyota", label: "Toyota" },
                          { value: "Porsche", label: "Porsche" },
                        ].map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => {
                              setVehicleMake(opt.value);
                              setMakeDropdownOpen(false);
                            }}
                            className={`w-full text-left px-3.5 py-2 text-sm transition-colors cursor-pointer ${vehicleMake === opt.value
                              ? "bg-[#F3F4F6] text-[#111827] font-semibold"
                              : "text-[#374151] hover:bg-[#F9FAFB]"
                              }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Send for verification */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#33FDFF] hover:bg-[#00e5ee] text-[#081516] font-bold text-[13px] py-3 px-4 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? isPl
                      ? "Wysyłanie..."
                      : "Sending..."
                    : isPl
                      ? "Wyślij do weryfikacji"
                      : "Send for verification"}
                </button>

                {/* Upload image */}
                <div>
                  <input
                    id="vin-image-upload"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        setUploadedFile(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                  <label
                    htmlFor="vin-image-upload"
                    className="w-full border border-[#D1D5DB] hover:border-[#9CA3AF] text-[#6B7280] font-medium text-[13px] py-2.5 px-4 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    {uploadedFile
                      ? uploadedFile.name
                      : isPl
                        ? "Prześlij zdjęcie"
                        : "Upload image"}
                  </label>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
