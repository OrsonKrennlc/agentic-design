import { CopyButton } from '@/components/ui/copy-button';

interface InstallPromptBarProps {
  prompt: string;
}

export function InstallPromptBar({ prompt }: InstallPromptBarProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--navy-panel)] bg-[var(--navy-panel)] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/65">/// AUTO INSTALL</span>
          <h3 className="m-0 text-sm font-medium text-white">
            让 Agent 一次安装全部技能
          </h3>
        </div>
        <CopyButton
          value={prompt}
          variant="outline"
          copyLabel="复制安装提示词"
          copiedLabel="已复制安装提示词"
          className="h-9 rounded-[var(--radius)] border-white/20 bg-white/10 px-3 text-xs font-medium text-white shadow-none hover:bg-white/20 hover:text-white"
        />
      </div>
      <div className="px-4 py-3.5 sm:px-5 sm:py-4">
        <pre className="m-0 overflow-x-auto whitespace-pre-wrap break-words font-sans text-sm leading-6 text-white/85"><code>{prompt}</code></pre>
      </div>
    </div>
  );
}
