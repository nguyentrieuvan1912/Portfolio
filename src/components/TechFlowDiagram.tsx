import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowLeftRight, Cpu, Database, Mic, Smartphone, Sparkles } from 'lucide-react';
import { DiagramId, Language } from '../types/portfolio';

interface TechFlowDiagramProps {
  diagramId: DiagramId;
  lang: Language;
}

interface FlowNode {
  id: string;
  label: string;
  sublabel: string;
  detail: { vi: string; en: string };
  accent: 'indigo' | 'cyan' | 'emerald' | 'amber' | 'violet';
}

const FLOW_CONFIG: Record<
  DiagramId,
  {
    title: { vi: string; en: string };
    bidirectional?: boolean;
    nodes: FlowNode[];
  }
> = {
  'voice-ai': {
    title: {
      vi: 'Voice AI Pipeline (Đặt lịch bằng giọng nói tiếng Việt)',
      en: 'Voice AI Pipeline (Vietnamese Voice Booking)',
    },
    nodes: [
      {
        id: 'audio',
        label: 'Audio Input',
        sublabel: 'Mobile / Web',
        detail: {
          vi: 'Thu âm giọng nói tiếng Việt từ người dùng trên ứng dụng CleanMaster.',
          en: 'Captures Vietnamese voice commands from CleanMaster mobile/web clients.',
        },
        accent: 'indigo',
      },
      {
        id: 'ffmpeg',
        label: 'FFmpeg',
        sublabel: 'Normalize 16kHz',
        detail: {
          vi: 'Chuẩn hóa định dạng âm thanh đầu vào (sample rate, mono PCM) trước khi lọc.',
          en: 'Normalizes incoming audio streams (sample rate, mono PCM) before detection.',
        },
        accent: 'cyan',
      },
      {
        id: 'vad',
        label: 'Silero VAD',
        sublabel: 'Silence Filter',
        detail: {
          vi: 'Loại bỏ khoảng lặng & tạp âm nền, giảm tải suy luận cho tầng ASR.',
          en: 'Filters silence and background pauses to reduce wasted ASR compute.',
        },
        accent: 'emerald',
      },
      {
        id: 'asr',
        label: 'Gipformer 68M / Whisper.cpp',
        sublabel: 'CPU / GPU Fallback',
        detail: {
          vi: 'Nhận diện tiếng nói tiếng Việt: ưu tiên Gipformer 68M (CPU) và fallback Whisper.cpp khi có GPU.',
          en: 'Vietnamese ASR: Gipformer 68M on CPU with Whisper.cpp GPU fallback.',
        },
        accent: 'violet',
      },
      {
        id: 'llm',
        label: 'Ollama (Qwen3)',
        sublabel: 'Intent + Entities',
        detail: {
          vi: 'Trích xuất ý định dịch vụ, thời gian, địa chỉ và gọi Booking API.',
          en: 'Extracts booking intent, time slot, and address to trigger Booking API.',
        },
        accent: 'amber',
      },
    ],
  },
  'vector-rag': {
    title: {
      vi: 'Vector Recommendation & Gemini Semantic Flow',
      en: 'Vector Recommendation & Gemini Semantic Flow',
    },
    nodes: [
      {
        id: 'track',
        label: 'User Tracking',
        sublabel: 'recentlyViewed',
        detail: {
          vi: 'Ghi nhận lịch sử xem mẫu đồng hồ (user_tracking / recentlyViewed) theo phiên người dùng.',
          en: 'Captures product view behavior (user_tracking / recentlyViewed) per session.',
        },
        accent: 'indigo',
      },
      {
        id: 'embed',
        label: '768-dim Embedding',
        sublabel: 'Feature Vector',
        detail: {
          vi: 'Biểu diễn mô tả sản phẩm và ngữ nghĩa truy vấn thành vector 768 chiều.',
          en: 'Encodes catalog metadata and user intent into 768-dimensional vectors.',
        },
        accent: 'cyan',
      },
      {
        id: 'mariadb',
        label: 'MariaDB 11.7 Vector',
        sublabel: 'Cosine Similarity',
        detail: {
          vi: 'Truy vấn láng giềng gần nhất trực tiếp trên MariaDB 11.7 Vector Store bằng Cosine Similarity.',
          en: 'Runs nearest-neighbor Cosine Similarity search natively in MariaDB 11.7 Vector Store.',
        },
        accent: 'emerald',
      },
      {
        id: 'gemini',
        label: 'Spring AI + Gemini',
        sublabel: 'Function Calling',
        detail: {
          vi: 'Kết hợp Spring AI & Google Gemini function calling để trả lời tư vấn chính xác từ 104 sản phẩm.',
          en: 'Combines Spring AI & Google Gemini function calling for grounded advice across 104 watches.',
        },
        accent: 'violet',
      },
    ],
  },
  'kotlin-bridge': {
    title: {
      vi: 'Flutter ↔ Kotlin Native Bridge (Fix OOM khi đặt ảnh 4K)',
      en: 'Flutter ↔ Kotlin Native Bridge (Fixing 4K Wallpaper OOM)',
    },
    bidirectional: true,
    nodes: [
      {
        id: 'flutter',
        label: 'Flutter UI (Dart)',
        sublabel: 'Freezed + Drift DB',
        detail: {
          vi: 'Thư viện Flutter thuần bị Android kill/restart app do tăng RAM & nghẽn main thread với ảnh 4K.',
          en: 'Pure Flutter wallpaper plugins caused Android OOM app kills & main-thread jank on 4K images.',
        },
        accent: 'cyan',
      },
      {
        id: 'channel',
        label: 'MethodChannel',
        sublabel: 'Async Platform Bridge',
        detail: {
          vi: 'Truyền đường dẫn ảnh cục bộ & target screen (Home / Lock / Both) sang native Android an toàn.',
          en: 'Safely passes local file path & target flags (Home / Lock / Both) across the platform channel.',
        },
        accent: 'indigo',
      },
      {
        id: 'kotlin',
        label: 'Kotlin WallpaperManager',
        sublabel: 'Background Thread',
        detail: {
          vi: 'Xử lý decode & setBitmap/setStream qua WallpaperManager trên background thread — mượt mà, không bị kill app.',
          en: 'Executes WallpaperManager on a dedicated background thread — zero main-thread block, zero OOM kill.',
        },
        accent: 'emerald',
      },
    ],
  },
};

const ACCENT_CLASSES: Record<FlowNode['accent'], string> = {
  indigo: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

export function TechFlowDiagram({ diagramId, lang }: TechFlowDiagramProps) {
  const config = FLOW_CONFIG[diagramId];
  const [selectedId, setSelectedId] = useState<string>(config.nodes[0].id);
  const prefersReducedMotion = useReducedMotion();

  const selectedNode = config.nodes.find((n) => n.id === selectedId) ?? config.nodes[0];

  const DiagramIcon =
    diagramId === 'voice-ai' ? Mic : diagramId === 'vector-rag' ? Database : Smartphone;

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-border-dark dark:bg-obsidian/80 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <DiagramIcon className="h-4 w-4 text-indigo-500" />
          <h4 className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
            {config.title[lang]}
          </h4>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
          <Sparkles className="h-3 w-3 text-cyan-500" />
          {lang === 'vi' ? 'Bấm từng bước để xem chi tiết' : 'Click each node to inspect'}
        </span>
      </div>

      {/* Interactive Node Pipeline */}
      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {config.nodes.map((node, index) => {
          const isSelected = node.id === selectedId;
          return (
            <div key={node.id} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                onClick={() => setSelectedId(node.id)}
                className={`relative w-full flex-1 rounded-xl border p-3 text-left transition-all ${
                  isSelected
                    ? `${ACCENT_CLASSES[node.accent]} ring-2 ring-indigo-500/30`
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400/40 dark:border-border-dark dark:bg-surface dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    0{index + 1}
                  </span>
                  {isSelected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  )}
                </div>
                <p className="mt-1 text-xs font-bold leading-snug">{node.label}</p>
                <p className="mt-0.5 font-mono text-[11px] opacity-80">{node.sublabel}</p>
              </motion.button>

              {index < config.nodes.length - 1 && (
                <div className="flex shrink-0 items-center justify-center text-slate-400 dark:text-slate-600">
                  {config.bidirectional ? (
                    <ArrowLeftRight className="h-4 w-4 rotate-90 text-indigo-400 md:rotate-0" />
                  ) : (
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { x: [0, 3, 0], opacity: [0.5, 1, 0.5] }
                      }
                      transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.25 }}
                    >
                      <ArrowRight className="h-4 w-4 rotate-90 text-indigo-400 md:rotate-0" />
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Step Detail */}
      <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs text-slate-700 dark:border-border-dark dark:bg-surface dark:text-slate-300">
        <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" />
        <div>
          <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
            {selectedNode.label}:{' '}
          </span>
          <span>{selectedNode.detail[lang]}</span>
        </div>
      </div>
    </div>
  );
}
