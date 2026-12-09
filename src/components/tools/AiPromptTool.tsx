import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Copy, Info, RotateCcw, Sparkles } from "lucide-react";
import {
  extractPlaceholders,
  fillPromptTemplate,
  getAiPrompt,
  placeholderHint,
} from "../../data/ai-prompts";
import {
  AI_PLATFORMS,
  promptFitsInUrl,
  resolvePlatformHref,
} from "../../lib/ai-platforms";
import { CopyButton } from "../WorkspaceUi";

const LONG_FIELDS = new Set([
  "DRAFT",
  "SOURCE",
  "NOTES",
  "TEXT",
  "CODE",
  "CLAUSE",
  "EXTRACT",
  "BRIEF",
  "TABLE",
  "SCHEMA",
  "SAMPLE",
  "COLUMNS",
  "CLOS",
  "EVIDENCE",
  "CLAIMS",
  "ENDPOINTS",
  "EXAMPLES",
  "RULES",
  "PROCESS",
  "GOALS",
  "RESPONSIBILITIES",
]);

function FieldInfo({ tip, label }: { tip: string; label: string }) {
  const [open, setOpen] = useState(false);
  const tipId = useId();
  const wrap = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  return (
    <span className={`field-info${open ? " is-open" : ""}`} ref={wrap}>
      <button
        type="button"
        className="field-info-btn"
        aria-label={`What to put in ${label}`}
        aria-expanded={open}
        aria-controls={tipId}
        title={tip}
        onClick={() => setOpen((v) => !v)}
      >
        <Info size={14} aria-hidden />
      </button>
      <span id={tipId} role="tooltip" className="field-info-tip">
        {tip}
      </span>
    </span>
  );
}

export default function AiPromptTool({ slug }: { slug: string }) {
  const meta = getAiPrompt(slug);
  const template = meta?.template ?? "";
  const defaults = meta?.defaults ?? {};
  const placeholders = useMemo(
    () => extractPlaceholders(template),
    [template],
  );
  const [values, setValues] = useState<Record<string, string>>(() => ({
    ...defaults,
  }));
  const [status, setStatus] = useState("");

  if (!meta) {
    return (
      <div className="editor-panel" role="alert">
        <h2>Prompt not found</h2>
        <p>This AI prompt tool is missing its template definition.</p>
      </div>
    );
  }

  const filled = fillPromptTemplate(meta.template, values);
  const longPrompt = !promptFitsInUrl(filled);

  const setValue = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setStatus("");
  };

  const reset = () => {
    setValues({ ...meta.defaults });
    setStatus("Placeholders reset to example prefills.");
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(filled);
      setStatus("Prompt copied. Paste it into your assistant if needed.");
      return true;
    } catch {
      setStatus(
        "Copy was blocked. Select the prompt preview and copy manually.",
      );
      return false;
    }
  };

  return (
    <div className="tool-workspace ai-prompt-workspace">
      <section className="editor-panel">
        <div className="section-line">
          <h2 className="ai-prompt-heading">
            <Sparkles size={18} aria-hidden /> Edit placeholders
          </h2>
          <button className="text-button" type="button" onClick={reset}>
            <RotateCcw size={14} />
            Reset examples
          </button>
        </div>
        <p className="helper">
          Fields are prefilled with example content so you can see what good
          input looks like. Hover or tap the <Info size={12} aria-hidden /> icon
          for guidance, then replace the examples with your facts. Empty fields
          stay as brackets. Nothing is uploaded to Ibrahim Tools.
        </p>
        {placeholders.map((key) => {
          const tip = placeholderHint(key, meta.defaults[key]);
          const fieldId = `ph-${slug}-${key.replace(/\s+/g, "-").toLowerCase()}`;
          return (
            <div className="field" key={key}>
              <div className="field-label-row">
                <label htmlFor={fieldId}>{key}</label>
                <FieldInfo tip={tip} label={key} />
              </div>
              {LONG_FIELDS.has(key) ? (
                <textarea
                  id={fieldId}
                  rows={
                    key === "CODE" || key === "DRAFT" || key === "SOURCE"
                      ? 8
                      : 5
                  }
                  value={values[key] ?? ""}
                  onChange={(e) => setValue(key, e.target.value)}
                  spellCheck
                />
              ) : (
                <input
                  id={fieldId}
                  type="text"
                  value={values[key] ?? ""}
                  onChange={(e) => setValue(key, e.target.value)}
                  spellCheck
                />
              )}
            </div>
          );
        })}
      </section>

      <section className="result-box ai-prompt-result">
        <div className="result-bar">
          <span className="eyebrow">Filled prompt</span>
          <div className="actions">
            <CopyButton text={filled} label="Copy prompt" />
          </div>
        </div>
        <textarea
          className="ai-prompt-preview"
          readOnly
          rows={16}
          value={filled}
          aria-label="Filled prompt preview"
        />
        {longPrompt && (
          <p className="helper">
            This prompt is long for some assistant URLs. Prefer Copy, or use a
            copy-and-open provider (Gemini, Copilot, Mistral, Poe).
          </p>
        )}

        <div className="ai-open-block">
          <h3>Open in your AI assistant</h3>
          <p className="helper">
            Clicking a provider sends the filled prompt to that service (often
            via a URL query). Review secrets before you open. Each provider has
            its own account and privacy policy.
          </p>
          <div className="ai-open-grid">
            {AI_PLATFORMS.map((platform) => {
              const resolved = resolvePlatformHref(platform, filled);
              return (
                <a
                  key={platform.id}
                  className="ai-open-link"
                  href={resolved.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (resolved.copyFirst) void copyPrompt();
                  }}
                >
                  <span>
                    {platform.name}
                    <small>
                      {resolved.copyFirst
                        ? "Copy prompt & open"
                        : platform.note}
                    </small>
                  </span>
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              );
            })}
          </div>
          <button
            className="text-button"
            type="button"
            onClick={() => void copyPrompt()}
          >
            <Copy size={14} />
            Copy prompt only
          </button>
          <p role="status" className="helper">
            {status}
          </p>
        </div>
      </section>
    </div>
  );
}
