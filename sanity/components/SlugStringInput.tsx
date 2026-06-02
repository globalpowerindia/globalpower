"use client";
import { useCallback } from "react";
import { set, useFormValue } from "sanity";
import type { StringInputProps } from "sanity";

function titleToSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function SlugStringInput(props: StringInputProps) {
  const parentPath = props.path.slice(0, -1);
  const title = useFormValue([...parentPath, "title"]) as string | undefined;

  const handleGenerate = useCallback(() => {
    if (!title) return;
    props.onChange(set(titleToSlug(title)));
  }, [title, props]);

  return (
    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <div style={{ flex: 1 }}>
        <input
          {...props.elementProps}
          value={props.value ?? ""}
          placeholder="auto-generated from title if left blank"
          style={{
            width: "100%",
            padding: "6px 10px",
            border: "1px solid var(--card-border-color, #e0e0e0)",
            borderRadius: "3px",
            fontSize: "14px",
            background: "var(--card-bg-color, #fff)",
            color: "var(--card-fg-color, #000)",
          }}
        />
      </div>
      <button
        type="button"
        onClick={handleGenerate}
        disabled={!title}
        title={title ? `Generate from: "${title}"` : "Enter a title first"}
        style={{
          padding: "6px 14px",
          fontSize: "13px",
          fontWeight: 600,
          border: "1px solid #2276fc",
          borderRadius: "3px",
          background: title ? "#2276fc" : "#ccc",
          color: "#fff",
          cursor: title ? "pointer" : "not-allowed",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        Generate
      </button>
    </div>
  );
}
