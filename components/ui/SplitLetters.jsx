// One span per letter; --i is its place in the line. --k is its progress, --e the eased version.
const LETTER = "inline-block [--k:clamp(0,(var(--p)_-_var(--i)*0.022)*5,1)] [--e:calc(1_-_(1_-_var(--k))*(1_-_var(--k))*(1_-_var(--k)))] opacity-[calc(var(--k)*(1_-_var(--out)))] motion-reduce:[transform:none] motion-reduce:[filter:none]";

export default function SplitLetters({ text, className = "", letterClassName = "" }) {
    return (
        <span className={`flex ${className}`} aria-hidden="true">
            {[...text].map((c, i) => (
                <span key={i} className={`${LETTER} ${letterClassName}`} style={{ "--i": i }}>{c === " " ? "\u00a0" : c}</span>
            ))}
        </span>
    );
}
