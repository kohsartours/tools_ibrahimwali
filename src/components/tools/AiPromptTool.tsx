import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import {
  extractPlaceholders,
  fieldSpec,
  fillPromptTemplate,
  getAiPrompt,
  placeholderHint,
  splitList,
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

/** Accepts a new value or an updater, like React's own setState. */
type FieldUpdate = (next: string | ((current: string) => string)) => void;

/** Loose match so "Twitter" and "X (Twitter)" count as the same selection. */
const sameOption = (a: string, b: string) =>
  a.toLowerCase().replace(/[()\s]+/g, "") ===
  b.toLowerCase().replace(/[()\s]+/g, "");

/**
 * Chip multi-select stored as a comma-joined string, so the prompt engine and
 * every existing default value keep working unchanged.
 */
function MultiSelect({
  fieldId,
  value,
  options,
  allowCustom,
  onChange,
}: {
  fieldId: string;
  value: string;
  options: string[];
  allowCustom: boolean;
  onChange: FieldUpdate;
}) {
  const [draft, setDraft] = useState("");
  const selected = splitList(value);
  const isOn = (option: string) => selected.some((s) => sameOption(s, option));
  const isListed = (entry: string) => options.some((o) => sameOption(o, entry));

  // Updates read the latest stored value, so fast consecutive taps all land.
  // Entries are rebuilt in list order so the prompt reads the same either way.
  const commit = (next: (current: string[]) => string[]) =>
    onChange((stored) => {
      const list = next(splitList(stored));
      const picked = (entry: string) => list.some((n) => sameOption(n, entry));
      return [
        ...options.filter(picked),
        ...list.filter((n) => !isListed(n)),
      ].join(", ");
    });

  const toggle = (option: string) =>
    commit((current) =>
      current.some((s) => sameOption(s, option))
        ? current.filter((s) => !sameOption(s, option))
        : [...current, option],
    );

  const addCustom = () => {
    const entry = draft.trim();
    setDraft("");
    if (!entry) return;
    commit((current) =>
      current.some((s) => sameOption(s, entry)) ? current : [...current, entry],
    );
  };

  const custom = selected.filter((s) => !isListed(s));

  return (
    <div className="field-multiselect">
      <div className="field-chips" role="group" aria-labelledby={`${fieldId}-label`}>
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`chip-toggle${isOn(option) ? " is-on" : ""}`}
            aria-pressed={isOn(option)}
            onClick={() => toggle(option)}
          >
            {isOn(option) && <Check size={13} aria-hidden />}
            {option}
          </button>
        ))}
        {custom.map((entry) => (
          <button
            key={entry}
            type="button"
            className="chip-toggle is-on is-custom"
            aria-pressed
            onClick={() => toggle(entry)}
          >
            {entry}
            <X size={13} aria-hidden />
          </button>
        ))}
      </div>
      {allowCustom && (
        <div className="field-chip-add">
          <input
            id={fieldId}
            type="text"
            placeholder="Add another, e.g. Discord"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustom();
              }
            }}
          />
          <button type="button" className="text-button" onClick={addCustom}>
            <Plus size={14} aria-hidden />
            Add
          </button>
        </div>
      )}
      <p className="helper">
        {selected.length === 0
          ? "Nothing selected yet — pick at least one."
          : `${selected.length} selected: ${selected.join(", ")}`}
      </p>
    </div>
  );
}

function PromptField({
  slug,
  fieldKey,
  tip,
  value,
  optional,
  onChange,
}: {
  slug: string;
  fieldKey: string;
  tip: string;
  value: string;
  optional: boolean;
  onChange: FieldUpdate;
}) {
  const fieldId = `ph-${slug}-${fieldKey.replace(/\s+/g, "-").toLowerCase()}`;
  const spec = fieldSpec(fieldKey, slug);
  const choices = spec.options;
  const kind =
    spec.kind === "text" && LONG_FIELDS.has(fieldKey) ? "textarea" : spec.kind;
  return (
    <div className="field">
      <div className="field-label-row">
        <label id={`${fieldId}-label`} htmlFor={fieldId}>
          {fieldKey}
        </label>
        {optional && <span className="field-optional">optional</span>}
        {kind === "multiselect" && (
          <span className="field-optional">choose any</span>
        )}
        <FieldInfo tip={tip} label={fieldKey} />
      </div>
      {kind === "multiselect" && choices ? (
        <MultiSelect
          fieldId={fieldId}
          value={value}
          options={choices}
          allowCustom={spec.allowCustom !== false}
          onChange={onChange}
        />
      ) : kind === "select" && choices ? (
        <select
          id={fieldId}
          className="field-select"
          value={choices.some((c) => c === value) ? value : ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">
            {optional ? "Not set — omitted from prompt" : "Choose one…"}
          </option>
          {choices.map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
      ) : kind === "combobox" && choices ? (
        <input
          id={fieldId}
          type="text"
          list={`${fieldId}-choices`}
          placeholder={
            optional
              ? `Leave blank to omit — or pick one of ${choices.length} options`
              : `Type, or pick one of ${choices.length} options`
          }
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : kind === "textarea" ? (
        <textarea
          id={fieldId}
          rows={
            fieldKey === "CODE" || fieldKey === "DRAFT" || fieldKey === "SOURCE"
              ? 8
              : 5
          }
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck
        />
      ) : (
        <input
          id={fieldId}
          type="text"
          placeholder={optional ? "Leave blank to omit from prompt" : ""}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck
        />
      )}
      {kind === "combobox" && choices && (
        <datalist id={`${fieldId}-choices`}>
          {choices.map((choice) => (
            <option key={choice} value={choice} />
          ))}
        </datalist>
      )}
    </div>
  );
}

export default function AiPromptTool({ slug }: { slug: string }) {
  const meta = getAiPrompt(slug);
  const template = meta?.template ?? "";
  const defaults = meta?.defaults ?? {};
  const optionalKeys = useMemo(() => meta?.optional ?? [], [meta]);
  const placeholders = useMemo(
    () => extractPlaceholders(template),
    [template],
  );
  const groups = useMemo(() => {
    const optional = new Set(optionalKeys);
    return {
      required: placeholders.filter((k) => !optional.has(k)),
      optional: placeholders.filter((k) => optional.has(k)),
    };
  }, [placeholders, optionalKeys]);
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

  const filled = fillPromptTemplate(meta.template, values, optionalKeys);
  const longPrompt = !promptFitsInUrl(filled);
  const missing = groups.required.filter((key) => !(values[key] ?? "").trim());

  const setValue: (key: string, ...args: Parameters<FieldUpdate>) => void = (
    key,
    next,
  ) => {
    setValues((prev) => ({
      ...prev,
      [key]: typeof next === "function" ? next(prev[key] ?? "") : next,
    }));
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
          for guidance, then replace the examples with your facts. Empty
          required fields stay as brackets; empty optional controls are dropped
          from the prompt entirely. Nothing is uploaded to Ibrahim Tools.
        </p>
        {missing.length > 0 && (
          <p className="field-warning" role="status">
            Still bracketed in the prompt: {missing.join(", ")}. The assistant
            will ask about these or guess, so fill them before you open it.
          </p>
        )}
        {groups.required.map((key) => (
          <PromptField
            key={key}
            slug={slug}
            fieldKey={key}
            tip={placeholderHint(key, meta.defaults[key])}
            value={values[key] ?? ""}
            optional={false}
            onChange={(v) => setValue(key, v)}
          />
        ))}

        {groups.optional.length > 0 && (
          <div className="field-group-optional">
            <h3>Optional controls</h3>
            <p className="helper">
              Leave any of these blank and the whole instruction is removed from
              the prompt — the assistant never sees an empty rule. Set a word
              limit to cap the response length, or pick an output language to
              get the whole answer in one of 90 languages.
            </p>
            {groups.optional.map((key) => (
              <PromptField
                key={key}
                slug={slug}
                fieldKey={key}
                tip={placeholderHint(key, meta.defaults[key])}
                value={values[key] ?? ""}
                optional
                onChange={(v) => setValue(key, v)}
              />
            ))}
          </div>
        )}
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
