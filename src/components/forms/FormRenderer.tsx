'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { QuestionType, QuestionKonfigurasi } from '@/lib/types/form';
import { Check, Calendar } from 'lucide-react';

export interface RenderQuestionItem {
  id: string;
  tipe: QuestionType;
  label: string;
  deskripsi?: string | null;
  wajib: boolean;
  urutan?: number;
  konfigurasi?: QuestionKonfigurasi;
}

export interface FormRendererProps {
  questions: RenderQuestionItem[];
  values: Record<string, string | string[]>;
  onChange?: (questionId: string, value: string | string[]) => void;
  errors?: Record<string, string>;
  disabled?: boolean;
  isPreview?: boolean;
}

export function FormRenderer({
  questions,
  values,
  onChange,
  errors = {},
  disabled = false,
  isPreview = false,
}: FormRendererProps) {
  // Urutkan pertanyaan berdasarkan urutan asc
  const sortedQuestions = React.useMemo(() => {
    return [...questions].sort((a, b) => (a.urutan ?? 0) - (b.urutan ?? 0));
  }, [questions]);

  const handleTextChange = (id: string, val: string) => {
    if (!onChange || disabled) return;
    onChange(id, val);
  };

  const handleMultipleChoiceSelect = (id: string, opt: string) => {
    if (!onChange || disabled) return;
    onChange(id, opt);
  };

  const handleCheckboxToggle = (id: string, opt: string) => {
    if (!onChange || disabled) return;
    const current = (values[id] as string[]) || [];
    const next = current.includes(opt)
      ? current.filter((item) => item !== opt)
      : [...current, opt];
    onChange(id, next);
  };

  const handleScaleSelect = (id: string, score: number) => {
    if (!onChange || disabled) return;
    onChange(id, String(score));
  };

  if (sortedQuestions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-8 text-center text-xs text-[#504E72]">
        Belum ada pertanyaan pada formulir ini.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {sortedQuestions.map((q, idx) => {
        const errorMsg = errors[q.id];
        const val = values[q.id];

        return (
          <div
            key={q.id || `idx-${idx}`}
            className={cn(
              'rounded-xl border bg-[#FBFBFE] p-4 sm:p-6 max-md:[overflow-wrap:anywhere] transition-all shadow-xs',
              errorMsg
                ? 'border-red-400 ring-2 ring-red-100'
                : 'border-[#E2E0EC] hover:border-[#58428B]/30'
            )}
          >
            {/* Header Pertanyaan */}
            <div className="mb-3">
              <label
                htmlFor={`field-${q.id}`}
                className="block text-sm font-semibold text-[#0F1533] leading-snug"
              >
                <span className="text-[#58428B] font-mono mr-1.5">{idx + 1}.</span>
                {q.label || '(Pertanyaan belum memiliki judul)'}
                {q.wajib && <span className="text-red-500 ml-1.5 font-bold">*</span>}
              </label>
              {q.deskripsi && (
                <p className="mt-1 text-xs text-[#504E72] leading-relaxed">
                  {q.deskripsi}
                </p>
              )}
            </div>

            {/* Input berdasarkan Tipe */}
            <div className="mt-4">
              {/* 1. SHORT_TEXT */}
              {q.tipe === 'SHORT_TEXT' && (
                <div>
                  <Input
                    id={`field-${q.id}`}
                    name={`q_${q.id}`}
                    type="text"
                    disabled={disabled}
                    maxLength={500}
                    placeholder="Jawaban singkat Anda..."
                    value={(val as string) || ''}
                    onChange={(e) => handleTextChange(q.id, e.target.value)}
                    error={!!errorMsg}
                    className="bg-[#F6F5FA] border-[#E2E0EC] focus-visible:bg-[#FBFBFE]"
                  />
                  <div className="mt-1 flex justify-end text-[10px] text-[#504E72]">
                    <span>{((val as string) || '').length} / 500 karakter</span>
                  </div>
                </div>
              )}

              {/* 2. PARAGRAPH */}
              {q.tipe === 'PARAGRAPH' && (
                <div>
                  <Textarea
                    id={`field-${q.id}`}
                    name={`q_${q.id}`}
                    disabled={disabled}
                    maxLength={5000}
                    rows={4}
                    placeholder="Tuliskan jawaban lengkap Anda di sini..."
                    value={(val as string) || ''}
                    onChange={(e) => handleTextChange(q.id, e.target.value)}
                    error={!!errorMsg}
                    className="bg-[#F6F5FA] border-[#E2E0EC] focus-visible:bg-[#FBFBFE]"
                  />
                  <div className="mt-1 flex justify-end text-[10px] text-[#504E72]">
                    <span>{((val as string) || '').length} / 5000 karakter</span>
                  </div>
                </div>
              )}

              {/* 3. MULTIPLE_CHOICE */}
              {q.tipe === 'MULTIPLE_CHOICE' && (() => {
                const cfg = q.konfigurasi as { options?: string[] } | null;
                const options = cfg?.options || [];
                return (
                  <div className="space-y-2.5" role="radiogroup" aria-labelledby={`field-${q.id}`}>
                    {options.map((opt, optIdx) => {
                      const isSelected = val === opt;
                      return (
                        <label
                          key={optIdx}
                          className={cn(
                            'flex items-center gap-3 rounded-lg border p-3 text-xs sm:text-sm font-medium transition-all cursor-pointer select-none',
                            isSelected
                              ? 'border-[#58428B] bg-[#F3E8FF]/30 text-[#0F1533]'
                              : 'border-[#E2E0EC] bg-[#F6F5FA] text-[#504E72] hover:border-[#58428B]/40 hover:bg-[#FBFBFE]'
                          )}
                        >
                          <input
                            type="radio"
                            name={`q_${q.id}`}
                            value={opt}
                            disabled={disabled}
                            checked={isSelected}
                            onChange={() => handleMultipleChoiceSelect(q.id, opt)}
                            className="sr-only"
                          />
                          <div
                            className={cn(
                              'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all',
                              isSelected
                                ? 'border-[#58428B] bg-[#58428B]'
                                : 'border-[#717295] bg-white'
                            )}
                          >
                            {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                          </div>
                          <span className="flex-1">{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                );
              })()}

              {/* 4. CHECKBOX */}
              {q.tipe === 'CHECKBOX' && (() => {
                const cfg = q.konfigurasi as { options?: string[] } | null;
                const options = cfg?.options || [];
                const currentArr = Array.isArray(val) ? val : [];

                return (
                  <div className="space-y-2.5" role="group" aria-labelledby={`field-${q.id}`}>
                    {options.map((opt, optIdx) => {
                      const isChecked = currentArr.includes(opt);
                      return (
                        <label
                          key={optIdx}
                          className={cn(
                            'flex items-center gap-3 rounded-lg border p-3 text-xs sm:text-sm font-medium transition-all cursor-pointer select-none',
                            isChecked
                              ? 'border-[#58428B] bg-[#F3E8FF]/30 text-[#0F1533]'
                              : 'border-[#E2E0EC] bg-[#F6F5FA] text-[#504E72] hover:border-[#58428B]/40 hover:bg-[#FBFBFE]'
                          )}
                        >
                          <input
                            type="checkbox"
                            name={`q_${q.id}`}
                            value={opt}
                            disabled={disabled}
                            checked={isChecked}
                            onChange={() => handleCheckboxToggle(q.id, opt)}
                            className="sr-only"
                          />
                          <div
                            className={cn(
                              'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all',
                              isChecked
                                ? 'border-[#58428B] bg-[#58428B] text-white'
                                : 'border-[#717295] bg-white'
                            )}
                          >
                            {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>
                          <span className="flex-1">{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                );
              })()}

              {/* 5. DROPDOWN */}
              {q.tipe === 'DROPDOWN' && (() => {
                const cfg = q.konfigurasi as { options?: string[] } | null;
                const options = cfg?.options || [];
                return (
                  <div>
                    <select
                      id={`field-${q.id}`}
                      name={`q_${q.id}`}
                      disabled={disabled}
                      value={(val as string) || ''}
                      onChange={(e) => handleTextChange(q.id, e.target.value)}
                      className={cn(
                        'flex h-10 w-full rounded-md border bg-[#F6F5FA] px-3.5 py-2 text-xs sm:text-sm text-[#0F1533] transition-colors',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]',
                        errorMsg ? 'border-red-500' : 'border-[#E2E0EC]'
                      )}
                    >
                      <option value="">-- Pilih salah satu opsi --</option>
                      {options.map((opt, optIdx) => (
                        <option key={optIdx} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })()}

              {/* 6. DATE */}
              {q.tipe === 'DATE' && (
                <div className="relative max-w-xs">
                  <Input
                    id={`field-${q.id}`}
                    name={`q_${q.id}`}
                    type="date"
                    disabled={disabled}
                    value={(val as string) || ''}
                    onChange={(e) => handleTextChange(q.id, e.target.value)}
                    error={!!errorMsg}
                    className="bg-[#F6F5FA] border-[#E2E0EC] pr-10"
                  />
                  <Calendar className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-[#504E72]" />
                </div>
              )}

              {/* 7. LINEAR_SCALE */}
              {q.tipe === 'LINEAR_SCALE' && (() => {
                const cfg = q.konfigurasi as {
                  min?: number;
                  max?: number;
                  minLabel?: string;
                  maxLabel?: string;
                } | null;
                const min = cfg?.min ?? 1;
                const max = cfg?.max ?? 5;
                const scalePoints = [];
                for (let i = min; i <= max; i++) {
                  scalePoints.push(i);
                }

                const selectedScore = val ? parseInt(val as string, 10) : null;

                return (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 max-sm:justify-start">
                      {scalePoints.map((score) => {
                        const isScoreSelected = selectedScore === score;
                        return (
                          <button
                            key={score}
                            type="button"
                            disabled={disabled}
                            onClick={() => handleScaleSelect(q.id, score)}
                            className={cn(
                              'flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer',
                              isScoreSelected
                                ? 'border-[#58428B] bg-[#58428B] text-white shadow-xs'
                                : 'border-[#E2E0EC] bg-[#F6F5FA] text-[#0F1533] hover:border-[#58428B]/40 hover:bg-[#F3E8FF]/20'
                            )}
                          >
                            {score}
                          </button>
                        );
                      })}
                    </div>

                    {(cfg?.minLabel || cfg?.maxLabel) && (
                      <div className="flex max-sm:gap-3 max-sm:items-start max-sm:[&>span:last-child]:text-right items-center justify-between text-[11px] font-medium text-[#504E72] px-1">
                        <span>{cfg.minLabel ? `${min}: ${cfg.minLabel}` : ''}</span>
                        <span>{cfg.maxLabel ? `${max}: ${cfg.maxLabel}` : ''}</span>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {/* Error Message */}
            {errorMsg && (
              <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1.5" role="alert">
                <span className="h-1 w-1 rounded-full bg-red-600" />
                {errorMsg}
              </p>
            )}
          </div>
        );
      })}

      {isPreview && (
        <div className="rounded-lg bg-[#F6F5FA] p-3 text-center text-[11px] text-[#504E72] border border-[#E2E0EC]">
          Ini adalah mode pratinjau interaktif. Pengiriman formulir dinonaktifkan di sini.
        </div>
      )}
    </div>
  );
}
