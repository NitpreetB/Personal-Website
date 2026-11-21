import { motion } from 'framer-motion';

/**
 * Segmented control with a sliding active indicator (confirms the selection).
 * `id` must be unique per instance — it namespaces the layout animation.
 */
export default function SegmentedControl<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  // Outer radius md (8px) with 4px padding → inner radius sm (4px)
  return (
    <div className="flex flex-col gap-2">
      <span className="eyebrow">{label}</span>
      <div className="flex w-fit flex-wrap gap-1 rounded-md bg-surface p-1" role="group" aria-label={label}>
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              aria-pressed={active}
              className={`relative rounded-sm px-4 py-2 font-sans text-sm transition-colors duration-200 ${
                active ? 'text-background' : 'text-muted hover:text-foreground'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`segmented-${id}`}
                  className="absolute inset-0 rounded-sm bg-foreground"
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                />
              )}
              <span className="relative">{opt.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
