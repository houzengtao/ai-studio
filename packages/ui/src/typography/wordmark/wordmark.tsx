import { type ComponentProps } from "solid-js"

/**
 * AI Studio wordmark. The former OpenCode glyph paths are replaced with a text lockup so the
 * product name can change without redrawing outlines.
 */
export function Wordmark(
  props: Pick<ComponentProps<"svg">, "class"> & { fade?: boolean; muted?: boolean; outline?: boolean },
) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 720 129"
      fill="none"
      classList={{
        [props.class ?? ""]: !!props.class,
        "overflow-visible": true,
      }}
    >
      <text
        x="360"
        y="65"
        text-anchor="middle"
        dominant-baseline="central"
        fill={props.outline ? "none" : "currentColor"}
        stroke={props.outline ? "currentColor" : undefined}
        stroke-width={props.outline ? 1 : undefined}
        style={{
          "font-family": "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif",
          "font-size": "96px",
          "font-weight": "700",
          "letter-spacing": "-1px",
        }}
      >
        AI Studio
      </text>
    </svg>
  )
}
