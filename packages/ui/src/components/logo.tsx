import { type ComponentProps } from "solid-js"

/**
 * AI Studio brand marks. The original OpenCode geometry is replaced with a text-based lockup so the
 * product name and brand can be swapped without redrawing SVG outlines.
 */

const FONT = "Inter, 'Segoe UI', system-ui, -apple-system, sans-serif"

export const Mark = (props: { class?: string }) => {
  return (
    <svg
      data-component="logo-mark"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 16 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="8"
        y="10"
        text-anchor="middle"
        dominant-baseline="central"
        fill="var(--icon-strong-base)"
        style={{ "font-family": FONT, "font-size": "11px", "font-weight": "700", "letter-spacing": "-0.3px" }}
      >
        AI
      </text>
    </svg>
  )
}

export const Splash = (props: Pick<ComponentProps<"svg">, "ref" | "class">) => {
  return (
    <svg
      ref={props.ref}
      data-component="logo-splash"
      classList={{ [props.class ?? ""]: !!props.class }}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="40"
        y="50"
        text-anchor="middle"
        dominant-baseline="central"
        fill="var(--icon-strong-base)"
        style={{ "font-family": FONT, "font-size": "38px", "font-weight": "700", "letter-spacing": "-1px" }}
      >
        AI
      </text>
    </svg>
  )
}

export const Logo = (props: { class?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 234 42"
      fill="none"
      classList={{ [props.class ?? ""]: !!props.class }}
    >
      <text
        x="117"
        y="21"
        text-anchor="middle"
        dominant-baseline="central"
        fill="var(--icon-base)"
        style={{ "font-family": FONT, "font-size": "30px", "font-weight": "700", "letter-spacing": "-0.4px" }}
      >
        AI Studio
      </text>
    </svg>
  )
}
