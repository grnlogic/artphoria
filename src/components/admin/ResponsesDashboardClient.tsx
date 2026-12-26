'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import {
  deleteResponseAction,
  getPaginatedResponsesAction,
  loadMoreTextAnswersAction,
} from '@/lib/actions/forms';
import {
  formatJakartaDateTime,
  type ResponsesAnalyticsData,
  type PaginatedResponsesData,
  type ResponseWithAnswers,
} from '@/lib/analytics';
import type { FormDetailWithQuestions } from '@/lib/types/form';
import {
  Download,
  Users,
  Clock,
  TrendingUp,
  Copy,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Eye,
  Search,
  Check,
  BarChart2,
  ListFilter,
  FileQuestion,
  Loader2,
} from 'lucide-react';

interface ResponsesDashboardClientProps {
  adminSlug: string;
  form: FormDetailWithQuestions;
  analytics: ResponsesAnalyticsData;
  initialIndividualResponses: PaginatedResponsesData;
}

export function ResponsesDashboardClient({
  adminSlug,
  form,
  analytics,
  initialIndividualResponses,
}: ResponsesDashboardClientProps) {
  const router = useRouter();

  // Active Tab: 'summary' | 'questions' | 'individual'
  const [activeTab, setActiveTab] = React.useState('summary');

  // Trend Range Toggle: 14 | 30 days
  const [trendDays, setTrendDays] = React.useState<14 | 30>(14);

  // Pagination & Search untuk Respons Individual (Server-Side)
  const [page, setPage] = React.useState(initialIndividualResponses.page);
  const [individualResponses, setIndividualResponses] = React.useState<ResponseWithAnswers[]>(
    initialIndividualResponses.items
  );
  const [totalIndividualCount, setTotalIndividualCount] = React.useState(
    initialIndividualResponses.totalCount
  );
  const [totalPages, setTotalPages] = React.useState(initialIndividualResponses.totalPages);
  const [individualSearch, setIndividualSearch] = React.useState('');
  const [isLoadingIndividual, setIsLoadingIndividual] = React.useState(false);
  const pageSize = 20;

  // Search & Load More untuk Text Answers pada tab Per Pertanyaan
  const [textSearch, setTextSearch] = React.useState<Record<string, string>>({});
  const [textLimits, setTextLimits] = React.useState<Record<string, number>>({});
  const [loadedTextAnswers, setLoadedTextAnswers] = React.useState<
    Record<string, { id: string; responseId: string; value: string; submittedAt: Date }[]>
  >(() => {
    const init: Record<string, { id: string; responseId: string; value: string; submittedAt: Date }[]> = {};
    for (const q of analytics.questionsAnalytics) {
      if (q.textAnswers) {
        init[q.id] = q.textAnswers;
      }
    }
    return init;
  });
  const [loadingMoreText, setLoadingMoreText] = React.useState<Record<string, boolean>>({});

  // Detail Modal Respons
  const [selectedResponse, setSelectedResponse] = React.useState<ResponseWithAnswers | null>(null);

  // Delete Response Target
  const [deleteTarget, setDeleteTarget] = React.useState<ResponseWithAnswers | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  // State toast salin tautan
  const [copiedLink, setCopiedLink] = React.useState(false);

  // Data Analitik Teragregasi (Dihitung dari server, tanpa payload JSON masif di browser)
  const summaryKPIs = analytics.summaryKPIs;
  const dailyTrend = trendDays === 14 ? analytics.dailyTrend14 : analytics.dailyTrend30;
  const hourlyDistribution = analytics.hourlyDistribution;
  const questionsAnalytics = analytics.questionsAnalytics;
  const totalResponses = analytics.totalResponses;

  // Salin Tautan Publik
  const handleCopyLink = async () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const fullUrl = `${origin}/f/${form.slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Paginasi & Pencarian Server-Side untuk Respons Individual
  const fetchIndividualResponses = React.useCallback(
    async (targetPage: number, query: string) => {
      setIsLoadingIndividual(true);
      try {
        const res = await getPaginatedResponsesAction(
          adminSlug,
          form.id,
          targetPage,
          pageSize,
          query
        );
        if (res.success && res.data) {
          setIndividualResponses(res.data.items);
          setPage(res.data.page);
          setTotalIndividualCount(res.data.totalCount);
          setTotalPages(res.data.totalPages);
        }
      } finally {
        setIsLoadingIndividual(false);
      }
    },
    [adminSlug, form.id, pageSize]
  );

  const searchDebounceRef = React.useRef<NodeJS.Timeout | null>(null);
  const handleSearchChange = (val: string) => {
    setIndividualSearch(val);
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    searchDebounceRef.current = setTimeout(() => {
      fetchIndividualResponses(1, val);
    }, 350);
  };

  const handlePageChange = (newPage: number) => {
    fetchIndividualResponses(newPage, individualSearch);
  };

  // Konfirmasi Hapus Respons
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await deleteResponseAction(adminSlug, form.id, deleteTarget.id);
      if (res.success) {
        setDeleteTarget(null);
        if (selectedResponse?.id === deleteTarget.id) {
          setSelectedResponse(null);
        }
        await fetchIndividualResponses(page, individualSearch);
        router.refresh();
      } else {
        alert(res.error || 'Gagal menghapus tanggapan.');
      }
    } finally {
      setIsDeleting(false);
    }
  };

  // Load More Jawaban Teks Tambahan dari Server
  const handleLoadMoreText = async (questionId: string) => {
    setLoadingMoreText((prev) => ({ ...prev, [questionId]: true }));
    try {
      const currentLoaded = loadedTextAnswers[questionId] || [];
      const query = textSearch[questionId] || '';
      const res = await loadMoreTextAnswersAction(
        adminSlug,
        form.id,
        questionId,
        query,
        currentLoaded.length,
        50
      );

      if (res.success && res.data) {
        setLoadedTextAnswers((prev) => ({
          ...prev,
          [questionId]: [...(prev[questionId] || []), ...res.data!.answers],
        }));
        setTextLimits((prev) => ({
          ...prev,
          [questionId]: (prev[questionId] || 10) + res.data!.answers.length,
        }));
      }
    } finally {
      setLoadingMoreText((prev) => ({ ...prev, [questionId]: false }));
    }
  };

  // Max count untuk chart scaling
  const maxTrendCount = React.useMemo(() => {
    return Math.max(1, ...dailyTrend.map((d) => d.count));
  }, [dailyTrend]);

  const maxHourlyCount = React.useMemo(() => {
    return Math.max(1, ...hourlyDistribution.map((h) => h.count));
  }, [hourlyDistribution]);

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E2E0EC] pb-5">
        <div>
          <div className="flex max-md:flex-wrap max-md:[overflow-wrap:anywhere] items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1533]">
              {form.judul}
            </h1>
            <Badge variant="purple" className="text-[10px]">
              {totalResponses} Tanggapan
            </Badge>
          </div>
          <p className="text-xs text-[#504E72] mt-1">
            Data tanggapan masuk, grafik tren, dan analisis per pertanyaan dalam waktu nyata.
          </p>
        </div>

        <div className="flex max-md:flex-wrap max-md:[&>*]:min-h-11 items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] text-xs font-medium text-[#504E72] hover:text-[#0F1533] hover:bg-[#F6F5FA] transition-colors cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>Salin Link</span>
          </button>

          <Link
            href={`/${adminSlug}/forms/${form.id}/edit`}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] text-xs font-medium text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/30 transition-colors"
          >
            <FileQuestion className="h-3.5 w-3.5" />
            <span>Edit Form</span>
          </Link>

          <a
            href={`/api/admin/${adminSlug}/forms/${form.id}/export-csv`}
            download
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Ekspor CSV</span>
          </a>
        </div>
      </div>

      {/* Toast Salin Link */}
      {copiedLink && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs text-emerald-800 flex items-center gap-2 shadow-xs animate-in fade-in">
          <Check className="h-4 w-4 text-emerald-600" />
          <span>Tautan publik formulir (/f/{form.slug}) berhasil disalin!</span>
        </div>
      )}

      {/* Tabs Navigasi Analisis */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-[#F6F5FA] border border-[#E2E0EC] max-sm:grid max-sm:items-stretch max-sm:[&>button]:min-h-11 max-sm:[&>button]:justify-start">
          <TabsTrigger value="summary" className="gap-1.5">
            <BarChart2 className="h-3.5 w-3.5" />
            <span>Ringkasan &amp; Tren</span>
          </TabsTrigger>
          <TabsTrigger value="questions" className="gap-1.5">
            <ListFilter className="h-3.5 w-3.5" />
            <span>Per Pertanyaan</span>
          </TabsTrigger>
          <TabsTrigger value="individual" className="gap-1.5">
            <Users className="h-3.5 w-3.5" />
            <span>Respons Individual ({totalIndividualCount})</span>
          </TabsTrigger>
        </TabsList>

        {/* ======================================================== */}
        {/* TAB 1: RINGKASAN & TREN */}
        {/* ======================================================== */}
        <TabsContent value="summary" className="space-y-6">
          {totalResponses === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#58428B] mb-3">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-semibold text-[#0F1533]">
                Belum ada tanggapan yang masuk
              </h3>
              <p className="mt-1 text-xs text-[#504E72] max-w-sm mx-auto leading-relaxed">
                Bagikan tautan publik formulir kepada audiens atau responden target Anda untuk mulai mengumpulkan data.
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <Button
                  type="button"
                  onClick={handleCopyLink}
                  className="h-9 px-4 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-medium cursor-pointer"
                >
                  <Copy className="h-4 w-4 mr-1.5" />
                  <span>Salin Tautan Formulir</span>
                </Button>
                <a
                  href={`/f/${form.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-[#E2E0EC] bg-white text-xs font-medium text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/30 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Buka Formulir</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* 6 KPI Cards Ringkasan */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {/* 1. Total Respons */}
                <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 shadow-2xs">
                  <div className="text-xs font-semibold text-[#504E72]">Total Respons</div>
                  <div className="mt-1.5 text-2xl font-bold text-[#58428B]">
                    {summaryKPIs.totalResponses}
                  </div>
                  <p className="mt-1 text-[10px] text-[#504E72]">Responden tercatat</p>
                </div>

                {/* 2. Hari Ini */}
                <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 shadow-2xs">
                  <div className="text-xs font-semibold text-[#504E72]">Hari Ini</div>
                  <div className="mt-1.5 text-2xl font-bold text-emerald-700">
                    {summaryKPIs.responsesToday}
                  </div>
                  <p className="mt-1 text-[10px] text-[#504E72]">Waktu Jakarta (WIB)</p>
                </div>

                {/* 3. 7 Hari Terakhir */}
                <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 shadow-2xs">
                  <div className="text-xs font-semibold text-[#504E72]">7 Hari Terakhir</div>
                  <div className="mt-1.5 text-2xl font-bold text-[#0F1533]">
                    {summaryKPIs.responsesLast7Days}
                  </div>
                  <p className="mt-1 text-[10px] text-[#504E72]">Aktivitas sepekan</p>
                </div>

                {/* 4. Rata-rata per Hari */}
                <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 shadow-2xs">
                  <div className="text-xs font-semibold text-[#504E72]">Rata-rata / Hari</div>
                  <div className="mt-1.5 text-2xl font-bold text-[#0F1533]">
                    {summaryKPIs.dailyAverage}
                  </div>
                  <p className="mt-1 text-[10px] text-[#504E72]">Rata-rata harian</p>
                </div>

                {/* 5. Hari Tersibuk */}
                <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 shadow-2xs">
                  <div className="text-xs font-semibold text-[#504E72]">Hari Tersibuk</div>
                  <div className="mt-1.5 text-lg font-bold text-[#0F1533] truncate">
                    {summaryKPIs.busiestDay ? summaryKPIs.busiestDay.formatted : '-'}
                  </div>
                  <p className="mt-1 text-[10px] text-[#504E72]">
                    {summaryKPIs.busiestDay ? `${summaryKPIs.busiestDay.count} tanggapan` : '-'}
                  </p>
                </div>

                {/* 6. Tingkat Kelengkapan */}
                <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 shadow-2xs">
                  <div className="text-xs font-semibold text-[#504E72]">Kelengkapan</div>
                  <div className="mt-1.5 text-2xl font-bold text-purple-700">
                    {summaryKPIs.completionRate}%
                  </div>
                  <p className="mt-1 text-[10px] text-[#504E72]">Rata-rata jawaban terisi</p>
                </div>
              </div>

              {/* Grafik Tren Respons Harian (SVG Buatan Sendiri) */}
              <div className="rounded-2xl border border-[#E2E0EC] bg-[#FBFBFE] p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-[#0F1533] flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-[#58428B]" />
                      <span>Tren Tanggapan Harian (Zona Waktu Jakarta / WIB)</span>
                    </h2>
                    <p className="text-xs text-[#504E72] mt-0.5">
                      Fluktuasi volume pengisian formulir dari hari ke hari.
                    </p>
                  </div>

                  <div className="inline-flex rounded-lg border border-[#E2E0EC] bg-[#F6F5FA] p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setTrendDays(14)}
                      className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        trendDays === 14
                          ? 'bg-white text-[#58428B] shadow-2xs font-semibold'
                          : 'text-[#504E72] hover:text-[#0F1533]'
                      }`}
                    >
                      14 Hari
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrendDays(30)}
                      className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        trendDays === 30
                          ? 'bg-white text-[#58428B] shadow-2xs font-semibold'
                          : 'text-[#504E72] hover:text-[#0F1533]'
                      }`}
                    >
                      30 Hari
                    </button>
                  </div>
                </div>

                {/* Render SVG Grafik */}
                <div className="pt-2">
                  <div className="relative w-full overflow-x-auto">
                    <svg
                      viewBox="0 0 800 240"
                      className="w-full h-56 min-w-[600px] overflow-visible"
                    >
                      <defs>
                        <linearGradient id="artphoriaAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#58428B" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#58428B" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Garis Horizontal Grid */}
                      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                        const y = 200 - ratio * 160;
                        const labelVal = Math.round(ratio * maxTrendCount);
                        return (
                          <g key={i}>
                            <line
                              x1="40"
                              y1={y}
                              x2="780"
                              y2={y}
                              stroke="#E2E0EC"
                              strokeDasharray="4 4"
                              strokeWidth="1"
                            />
                            <text
                              x="32"
                              y={y + 4}
                              textAnchor="end"
                              className="text-[10px] fill-[#717295] font-mono"
                            >
                              {labelVal}
                            </text>
                          </g>
                        );
                      })}

                      {/* Kalkulasi Titik Data & Path SVG */}
                      {(() => {
                        const count = dailyTrend.length;
                        const stepX = (780 - 60) / Math.max(1, count - 1);
                        const points = dailyTrend.map((d, idx) => {
                          const x = 60 + idx * stepX;
                          const y = 200 - (d.count / maxTrendCount) * 160;
                          return { x, y, ...d };
                        });

                        const pathD = points
                          .map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
                          .join(' ');

                        const areaD = `${pathD} L ${points[points.length - 1].x} 200 L ${points[0].x} 200 Z`;

                        return (
                          <>
                            {/* Area Fill */}
                            <path d={areaD} fill="url(#artphoriaAreaGrad)" />

                            {/* Main Stroke Line */}
                            <path
                              d={pathD}
                              fill="none"
                              stroke="#58428B"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />

                            {/* Titik Lingkaran & Label */}
                            {points.map((p, idx) => {
                              const showLabel =
                                trendDays === 14 || idx % 2 === 0 || idx === points.length - 1;

                              return (
                                <g key={idx} className="group cursor-pointer">
                                  <circle
                                    cx={p.x}
                                    cy={p.y}
                                    r={p.count > 0 ? '4' : '2'}
                                    fill={p.count > 0 ? '#58428B' : '#E2E0EC'}
                                    stroke="#FBFBFE"
                                    strokeWidth="2"
                                    className="transition-transform duration-150 group-hover:scale-150"
                                  />
                                  {p.count > 0 && (
                                    <text
                                      x={p.x}
                                      y={p.y - 10}
                                      textAnchor="middle"
                                      className="text-[10px] font-bold fill-[#58428B]"
                                    >
                                      {p.count}
                                    </text>
                                  )}
                                  {showLabel && (
                                    <text
                                      x={p.x}
                                      y={225}
                                      textAnchor="middle"
                                      className="text-[9px] fill-[#504E72]"
                                    >
                                      {p.displayLabel}
                                    </text>
                                  )}
                                </g>
                              );
                            })}
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Grafik Distribusi per Jam (00 - 23 WIB) */}
              <div className="rounded-2xl border border-[#E2E0EC] bg-[#FBFBFE] p-6 shadow-xs space-y-4">
                <div>
                  <h2 className="text-sm font-bold text-[#0F1533] flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#58428B]" />
                    <span>Distribusi Pengiriman per Jam (00:00 – 23:00 WIB)</span>
                  </h2>
                  <p className="text-xs text-[#504E72] mt-0.5">
                    Menampilkan waktu puncak audiens saat mengisi formulir.
                  </p>
                </div>

                <div className="pt-2">
                  <div className="grid grid-cols-12 sm:grid-cols-24 gap-1 items-end h-36 border-b border-[#E2E0EC] pb-2">
                    {hourlyDistribution.map((h) => {
                      const heightPercent =
                        maxHourlyCount > 0 ? Math.round((h.count / maxHourlyCount) * 100) : 0;
                      return (
                        <div
                          key={h.hour}
                          className="flex flex-col items-center h-full justify-end group relative"
                          title={`Pukul ${h.label}: ${h.count} tanggapan`}
                        >
                          <div
                            style={{ height: `${Math.max(4, heightPercent)}%` }}
                            className={`w-full max-w-[14px] rounded-t transition-all ${
                              h.count > 0
                                ? 'bg-[#58428B] group-hover:bg-[#483572]'
                                : 'bg-[#E2E0EC]/60'
                            }`}
                          />
                          <span className="text-[9px] text-[#717295] mt-1 font-mono hidden sm:block">
                            {h.hour % 3 === 0 ? h.hour : ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-[10px] text-[#504E72] mt-2 px-1">
                    <span>00:00 WIB</span>
                    <span>12:00 WIB (Siang)</span>
                    <span>23:00 WIB</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </TabsContent>

        {/* ======================================================== */}
        {/* TAB 2: PER PERTANYAAN */}
        {/* ======================================================== */}
        <TabsContent value="questions" className="space-y-6">
          {totalResponses === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-10 text-center text-xs text-[#504E72]">
              Belum ada data respons untuk dianalisis per pertanyaan.
            </div>
          ) : (
            <div className="space-y-5">
              {questionsAnalytics.map((q, idx) => {
                const currentLoadedText = loadedTextAnswers[q.id] || [];

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-[#E2E0EC] bg-[#FBFBFE] p-6 shadow-xs space-y-4"
                  >
                    {/* Header Pertanyaan */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-b border-[#E2E0EC] pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F3E8FF] font-mono text-[11px] font-bold text-[#58428B]">
                            {idx + 1}
                          </span>
                          <h3 className="text-sm font-semibold text-[#0F1533]">
                            {q.label}
                          </h3>
                          {q.wajib && <span className="text-red-500 font-bold">*</span>}
                        </div>
                        {q.deskripsi && (
                          <p className="mt-1 text-xs text-[#504E72] pl-7">
                            {q.deskripsi}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto pl-7 sm:pl-0">
                        <Badge variant="outline" className="text-[10px]">
                          {q.tipe}
                        </Badge>
                        <Badge variant="purple" className="text-[10px]">
                          {q.totalAnswered} / {totalResponses} Terjawab ({q.percentageAnswered}%)
                        </Badge>
                      </div>
                    </div>

                    {/* Breakdown Konten Berdasarkan Tipe */}

                    {/* 1. MULTIPLE_CHOICE, DROPDOWN, CHECKBOX (Horizontal Bar Chart) */}
                    {q.optionsBreakdown && (
                      <div className="space-y-3 pt-1">
                        {q.optionsBreakdown.map((opt, optIdx) => (
                          <div key={optIdx} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#0F1533]">{opt.option}</span>
                              <span className="font-semibold text-[#58428B]">
                                {opt.count} suara ({opt.percentage}%)
                              </span>
                            </div>
                            <div className="h-3 w-full rounded-full bg-[#F6F5FA] overflow-hidden border border-[#E2E0EC]">
                              <div
                                style={{ width: `${opt.percentage}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-[#58428B] to-[#7B61B3] transition-all duration-300"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 2. LINEAR_SCALE (Stats & Distribution) */}
                    {q.scaleStats && (
                      <div className="space-y-4 pt-1">
                        {/* Summary Badges */}
                        <div className="flex max-md:flex-wrap items-center gap-4 text-xs">
                          <div className="rounded-lg bg-[#F6F5FA] border border-[#E2E0EC] px-3 py-1.5">
                            <span className="text-[#504E72]">Nilai Rata-rata: </span>
                            <strong className="text-[#58428B] text-sm ml-1">
                              {q.scaleStats.average}
                            </strong>
                          </div>
                          <div className="rounded-lg bg-[#F6F5FA] border border-[#E2E0EC] px-3 py-1.5">
                            <span className="text-[#504E72]">Median: </span>
                            <strong className="text-[#0F1533] text-sm ml-1">
                              {q.scaleStats.median}
                            </strong>
                          </div>
                        </div>

                        {/* Distribution Bars */}
                        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 items-end pt-2">
                          {q.scaleStats.distribution.map((dist) => (
                            <div
                              key={dist.value}
                              className="flex flex-col items-center bg-[#F6F5FA] border border-[#E2E0EC] rounded-xl p-2.5"
                            >
                              <span className="text-sm font-bold text-[#58428B]">
                                {dist.value}
                              </span>
                              <div className="text-[11px] font-semibold text-[#0F1533] mt-1">
                                {dist.count}x
                              </div>
                              <span className="text-[10px] text-[#504E72]">
                                {dist.percentage}%
                              </span>
                            </div>
                          ))}
                        </div>

                        {(q.scaleStats.minLabel || q.scaleStats.maxLabel) && (
                          <div className="flex justify-between text-[11px] text-[#504E72] px-1">
                            <span>
                              {q.scaleStats.minLabel
                                ? `${q.scaleStats.min}: ${q.scaleStats.minLabel}`
                                : ''}
                            </span>
                            <span>
                              {q.scaleStats.maxLabel
                                ? `${q.scaleStats.max}: ${q.scaleStats.maxLabel}`
                                : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 3. DATE */}
                    {q.dateBreakdown && (
                      <div className="space-y-2 pt-1">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {q.dateBreakdown.map((d, dIdx) => (
                            <div
                              key={dIdx}
                              className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-3 text-xs flex items-center justify-between"
                            >
                              <span className="font-mono text-[#0F1533]">{d.date}</span>
                              <Badge variant="purple">{d.count} responden</Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4. TEXT & PARAGRAPH (Searchable list with lean load more) */}
                    {(q.tipe === 'SHORT_TEXT' || q.tipe === 'PARAGRAPH') && (() => {
                      const currentSearch = textSearch[q.id] || '';
                      const limit = textLimits[q.id] || 10;

                      const filteredAnswers = currentLoadedText.filter((a) =>
                        a.value.toLowerCase().includes(currentSearch.toLowerCase())
                      );

                      const visibleAnswers = filteredAnswers.slice(0, limit);
                      const hasMoreOnClient = filteredAnswers.length > limit;
                      const hasMoreOnServer = currentLoadedText.length < q.totalAnswered;
                      const isLoadingServer = !!loadingMoreText[q.id];

                      return (
                        <div className="space-y-3 pt-1">
                          {/* Search bar */}
                          <div className="relative max-w-sm">
                            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#504E72]" />
                            <Input
                              type="text"
                              placeholder="Cari kata kunci dalam jawaban..."
                              value={currentSearch}
                              onChange={(e) =>
                                setTextSearch((prev) => ({ ...prev, [q.id]: e.target.value }))
                              }
                              className="pl-8 text-xs h-8 bg-[#F6F5FA]"
                            />
                          </div>

                          <div className="space-y-2 divide-y divide-[#E2E0EC]">
                            {visibleAnswers.map((a) => (
                              <div key={a.id} className="pt-2.5 first:pt-0">
                                <p className="text-xs text-[#0F1533] leading-relaxed whitespace-pre-wrap">
                                  &ldquo;{a.value}&rdquo;
                                </p>
                                <span className="text-[10px] text-[#717295] mt-1 block">
                                  {formatJakartaDateTime(new Date(a.submittedAt))}
                                </span>
                              </div>
                            ))}

                            {visibleAnswers.length === 0 && (
                              <p className="text-xs text-[#717295] italic py-2">
                                Tidak ada jawaban teks yang sesuai pencarian.
                              </p>
                            )}
                          </div>

                          {/* Load more controls */}
                          <div className="flex flex-wrap items-center gap-3 pt-2">
                            {hasMoreOnClient && (
                              <button
                                type="button"
                                onClick={() =>
                                  setTextLimits((prev) => ({
                                    ...prev,
                                    [q.id]: limit + 10,
                                  }))
                                }
                                className="text-xs font-semibold text-[#58428B] hover:underline cursor-pointer"
                              >
                                Tampilkan lebih banyak (+10 dari {filteredAnswers.length})
                              </button>
                            )}

                            {hasMoreOnServer && (
                              <button
                                type="button"
                                disabled={isLoadingServer}
                                onClick={() => handleLoadMoreText(q.id)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#504E72] hover:text-[#58428B] bg-[#F6F5FA] hover:bg-[#F3E8FF]/40 border border-[#E2E0EC] px-3 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                              >
                                {isLoadingServer ? (
                                  <>
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    <span>Memuat dari server...</span>
                                  </>
                                ) : (
                                  <span>
                                    Muat 50 respons berikutnya dari server ({currentLoadedText.length} / {q.totalAnswered})
                                  </span>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* ======================================================== */}
        {/* TAB 3: RESPONS INDIVIDUAL (Paginasi Server-Side) */}
        {/* ======================================================== */}
        <TabsContent value="individual" className="space-y-4">
          {totalResponses === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-10 text-center text-xs text-[#504E72]">
              Belum ada data respons individual yang terekam.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Search Bar Server-Side */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="relative w-full max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#504E72]" />
                  <Input
                    type="text"
                    placeholder="Cari ID respons atau kata kunci jawaban..."
                    value={individualSearch}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-9 text-xs h-9 bg-[#FBFBFE]"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs text-[#504E72]">
                  {isLoadingIndividual && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#58428B]" />}
                  <span>
                    Menampilkan {individualResponses.length} dari {totalIndividualCount} respons
                  </span>
                </div>
              </div>

              {/* Tabel Respons */}
              <div className="overflow-hidden rounded-xl border border-[#E2E0EC] bg-[#FBFBFE] shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E0EC] bg-[#F6F5FA] text-[#504E72] font-semibold">
                        <th className="py-3 px-4 w-14">No</th>
                        <th className="py-3 px-3">Waktu Masuk (WIB)</th>
                        <th className="py-3 px-4">Ringkasan Jawaban</th>
                        <th className="py-3 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y divide-[#E2E0EC] transition-opacity duration-200 ${
                        isLoadingIndividual ? 'opacity-60' : 'opacity-100'
                      }`}
                    >
                      {individualResponses.map((r, rIdx) => {
                        const globalNo = (page - 1) * pageSize + rIdx + 1;
                        // Ambil 2 jawaban pertama sebagai ringkasan
                        const previewAnswers = r.answers.slice(0, 2);

                        return (
                          <tr key={r.id} className="hover:bg-[#F6F5FA]/60 transition-colors">
                            <td className="py-3 px-4 font-mono text-[#717295]">
                              #{globalNo}
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap text-[#0F1533] font-medium">
                              {formatJakartaDateTime(new Date(r.submittedAt))}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex flex-col gap-0.5 max-w-md">
                                {previewAnswers.map((a, aIdx) => (
                                  <span key={aIdx} className="text-xs text-[#504E72] line-clamp-1">
                                    &bull; {a.value}
                                  </span>
                                ))}
                                {r.answers.length > 2 && (
                                  <span className="text-[10px] text-[#717295] italic">
                                    +{r.answers.length - 2} isian lainnya...
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setSelectedResponse(r)}
                                  className="h-7 px-2.5 text-xs text-[#58428B] hover:bg-[#F3E8FF]/40 border-[#E2E0EC]"
                                >
                                  <Eye className="h-3.5 w-3.5 mr-1" />
                                  <span>Detail</span>
                                </Button>
                                <button
                                  type="button"
                                  title="Hapus respons ini"
                                  onClick={() => setDeleteTarget(r)}
                                  className="p-1 rounded text-[#504E72] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                      {individualResponses.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-8 text-center text-xs text-[#717295] italic">
                            Tidak ada respons yang cocok dengan kriteria pencarian.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls Server-Side */}
                {totalPages > 1 && (
                  <div className="flex max-md:flex-wrap max-sm:gap-2 items-center justify-between border-t border-[#E2E0EC] p-3 text-xs text-[#504E72]">
                    <span>
                      Halaman {page} dari {totalPages}
                    </span>
                    <div className="flex items-center gap-1">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={page === 1 || isLoadingIndividual}
                        onClick={() => handlePageChange(Math.max(1, page - 1))}
                        className="h-7 w-7 p-0"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={page === totalPages || isLoadingIndividual}
                        onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                        className="h-7 w-7 p-0"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Modal Detail Respons Individual */}
      {selectedResponse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#0F1533]/50 backdrop-blur-xs"
            onClick={() => setSelectedResponse(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-50 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[#E2E0EC] bg-[#FBFBFE] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex max-md:flex-wrap max-md:[overflow-wrap:anywhere] items-center justify-between border-b border-[#E2E0EC] pb-4 mb-5">
              <div>
                <h3 className="text-base font-bold text-[#0F1533]">
                  Detail Respons Responden
                </h3>
                <span className="text-xs text-[#504E72]">
                  Dikirim pada: {formatJakartaDateTime(new Date(selectedResponse.submittedAt))}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResponse(null)}
                className="p-1 rounded-lg text-[#504E72] hover:bg-[#F6F5FA] hover:text-[#0F1533] cursor-pointer"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-4">
              {form.questions.map((q, idx) => {
                const ans = selectedResponse.answers.find((a) => a.questionId === q.id);
                let displayVal = ans?.value || '(Tidak dijawab)';
                if (q.tipe === 'CHECKBOX' && ans?.value) {
                  try {
                    const parsed = JSON.parse(ans.value);
                    if (Array.isArray(parsed)) displayVal = parsed.join(', ');
                  } catch {
                    displayVal = ans.value;
                  }
                }

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4 text-xs space-y-1"
                  >
                    <span className="font-semibold text-[#58428B] block">
                      {idx + 1}. {q.label}
                    </span>
                    <p className="text-sm font-medium text-[#0F1533] whitespace-pre-wrap pt-0.5">
                      {displayVal}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                type="button"
                onClick={() => setSelectedResponse(null)}
                className="bg-[#58428B] text-[#FBFBFE] text-xs h-9 px-4"
              >
                Selesai
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Dialog Konfirmasi Hapus Respons */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Hapus Tanggapan Ini?"
        description="Data tanggapan responden ini akan dihapus secara permanen dari statistik dan ekspor CSV. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Hapus Permanen"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
