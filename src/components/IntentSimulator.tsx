import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Play, CheckCircle2, Loader2, Sparkles, Cpu, Zap } from 'lucide-react';
import { IntentSimStep } from '../types';

const SAMPLE_PROMPTS = [
  'Stream local ImageNet folder via RDTP 50051 to remote PyTorch ViT training job',
  'Provision Bubblewrap Linux workspace on Shiro node and inject Tailscale host IP',
  'Deploy Node.js microservice to local Docker and open reverse port tunnel',
  'Allocate disposable Google Colab T4 GPU runtime with checkpoint fallback',
];

export const IntentSimulator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(SAMPLE_PROMPTS[0]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [steps, setSteps] = useState<IntentSimStep[]>([]);
  const [completed, setCompleted] = useState<boolean>(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const buildDynamicTimeline = (inputPrompt: string) => {
    const lower = inputPrompt.toLowerCase();
    const isRdtp = lower.includes('rdtp') || lower.includes('stream') || lower.includes('pytorch') || lower.includes('train') || lower.includes('dataset');
    const isSandbox = lower.includes('bwrap') || lower.includes('bubblewrap') || lower.includes('shiro') || lower.includes('ssh') || lower.includes('tailscale');
    const isGpu = lower.includes('gpu') || lower.includes('colab') || lower.includes('t4') || lower.includes('a100');

    const actionToken = isRdtp ? 'RDTP_ZERO_WAIT_STREAM' : isGpu ? 'COLAB_GPU_PROVISION' : isSandbox ? 'SHIRO_BWRAP_SANDBOX' : 'DOCKER_WORKLOAD_DEPLOY';
    const targetNode = isGpu ? 'colab-t4-ephemeral' : isSandbox || isRdtp ? 'shiro-arch-node (100.100.172.28:8080)' : 'local-docker-daemon';

    return [
      {
        delay: 300,
        step: {
          phase: '1. Intent & Protocol Classification',
          status: 'running' as const,
          detail: 'Tokenizing plain-English engineering intent in Shiro Control Plane...',
          timestamp: '00:00.08',
          log: `[INTENT-PARSER] "${inputPrompt}" -> Primitives: [ACTION: ${actionToken}, TARGET: ${targetNode}]`,
        },
      },
      {
        delay: 900,
        step: {
          phase: '2. Workspace & Bubblewrap Isolation',
          status: 'running' as const,
          detail: 'Resolving Tailscale mesh IP & mounting read-only bwrap namespaces...',
          timestamp: '00:00.34',
          log: '[BWRAP-SANDBOX] chmod 0700 /workspace | --ro-bind /usr /bin /etc | injected RENKAIRO_IDE_HOST=100.80.255.14:50051',
        },
      },
      {
        delay: 1500,
        step: {
          phase: isRdtp ? '3. RDTP Handshake (TCP :50051)' : '3. Provider Scheduling & Port Bridge',
          status: 'running' as const,
          detail: isRdtp
            ? 'Sending PULL_REQUEST (codec=10) & computing CRC32 batch frame header...'
            : 'Binding CloudProvider SPI & configuring reverse WebSocket port forwarder...',
          timestamp: '00:00.91',
          log: isRdtp
            ? '[RDTP-ENGINE] Batch #01 transmitted (36B header, magic=0x52445450). CREDIT_ACK pacing active; prefetching Batch #02...'
            : '[ORCHESTRATOR] CloudProvider provisioned cleanly. Streaming PTY telemetry back to xterm.js...',
        },
      },
      {
        delay: 2150,
        step: {
          phase: '4. Theorem 1 Overlap & Live Telemetry',
          status: 'running' as const,
          detail: 'Confirming compute-bound regime (T_gpu >= T_net) and streaming metrics...',
          timestamp: '00:01.42',
          log: '[TELEMETRY] GPU Duty Cycle: 91.4% | Zero upfront upload wait | 16 KB PTY replay buffer armed.',
        },
      },
    ];
  };

  const runSimulation = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setIsSimulating(true);
    setCompleted(false);
    setSteps([]);

    const timeline = buildDynamicTimeline(prompt.trim());

    timeline.forEach(({ delay, step }, idx) => {
      const t = window.setTimeout(() => {
        setSteps((prev) => {
          const updated = prev.map((s) => ({ ...s, status: 'completed' as const }));
          return [...updated, step];
        });

        if (idx === timeline.length - 1) {
          const doneTimer = window.setTimeout(() => {
            setSteps((prev) => prev.map((s) => ({ ...s, status: 'completed' as const })));
            setIsSimulating(false);
            setCompleted(true);
          }, 500);
          timersRef.current.push(doneTimer);
        }
      }, delay);
      timersRef.current.push(t);
    });
  };

  return (
    <section className="py-16 lg:py-24 border-t border-b border-slate-200 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-600 font-mono text-xs font-bold uppercase">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Orchestration & RDTP Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Test the RenKairo <span className="text-red-600">Intent & Streaming Pipeline</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Enter a cloud or ML workflow command below to watch how RenKairo classifies intent, provisions a Bubblewrap sandbox, and initiates RDTP zero-wait streaming.
          </p>
        </div>

        {/* Simulator Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Panel (Left 5 Cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            
            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-700 dark:text-slate-300 uppercase font-semibold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-red-600" />
                <span>Natural Language Intent Prompt:</span>
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isSimulating}
                rows={3}
                className="w-full bg-slate-50 dark:bg-[#0a0b0e] text-slate-900 dark:text-slate-100 font-mono text-xs sm:text-sm p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 focus:border-red-600 outline-none resize-none transition-all"
                placeholder="e.g. Stream dataset via RDTP to remote GPU..."
              />
            </div>

            {/* Quick Preset Prompts */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 uppercase font-semibold">
                Preset Engineering Scenarios:
              </span>
              <div className="space-y-1.5">
                {SAMPLE_PROMPTS.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setPrompt(p)}
                    disabled={isSimulating}
                    className={`w-full text-left text-xs font-mono px-3 py-2 rounded-lg border transition-all truncate font-medium ${
                      prompt === p
                        ? 'bg-red-600/10 border-red-600/40 text-red-600 dark:text-red-400'
                        : 'bg-slate-100 dark:bg-[#0a0b0e] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    "{p}"
                  </button>
                ))}
              </div>
            </div>

            {/* Simulate Button */}
            <button
              onClick={runSimulation}
              disabled={isSimulating || !prompt.trim()}
              className="w-full flex items-center justify-center gap-3 px-6 py-3.5 bg-red-700 hover:bg-red-600 text-white font-bold rounded-xl text-base shadow-md transition-all disabled:opacity-50"
            >
              {isSimulating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Running Pipeline Trace...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Simulate Orchestration</span>
                </>
              )}
            </button>

          </div>

          {/* Execution Trace Terminal (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#12151e] p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-sm">
            
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 font-mono text-xs text-slate-600 dark:text-slate-400 font-semibold">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-red-600" />
                <span>SHIRO + RDTP EXECUTION LOG STREAM</span>
              </div>
              {completed && (
                <span className="text-red-600 bg-red-600/10 px-2 py-0.5 rounded border border-red-600/30 font-bold">
                  PIPELINE ACTIVE (0.00s WAIT)
                </span>
              )}
            </div>

            {/* Output Steps */}
            <div className="bg-slate-50 dark:bg-[#0a0b0e] rounded-xl p-4 border border-slate-200 dark:border-slate-800 font-mono text-xs space-y-4 min-h-[300px]">
              {steps.length === 0 && !isSimulating && (
                <div className="flex flex-col items-center justify-center py-16 text-slate-500 dark:text-slate-400 space-y-2 text-center">
                  <Terminal className="w-8 h-8 stroke-[1.5]" />
                  <span className="font-medium">Click "Simulate Orchestration" to trace the end-to-end execution lifecycle.</span>
                </div>
              )}

              {steps.map((step, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-slate-900 dark:text-slate-100 font-bold">
                    <span className="flex items-center gap-2 text-red-600 dark:text-red-500">
                      {step.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-red-600 dark:text-red-500 shrink-0" />
                      ) : (
                        <Loader2 className="w-4 h-4 text-red-600 dark:text-red-500 animate-spin shrink-0" />
                      )}
                      {step.phase}
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{step.timestamp}</span>
                  </div>
                  <div className="text-slate-800 dark:text-slate-200 pl-6">{step.detail}</div>
                  {step.log && (
                    <div className="text-[11px] text-slate-800 dark:text-slate-300 pl-6 bg-slate-100 dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 break-words">
                      {step.log}
                    </div>
                  )}
                </div>
              ))}

              {completed && (
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-red-600 font-bold flex items-center gap-2">
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>All orchestration & streaming stages verified across IDE and Shiro compute nodes.</span>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
