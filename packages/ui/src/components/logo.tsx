import { type ComponentProps } from "solid-js"
import logoUrl from "../assets/brand/logo.png"

/**
 * AI Studio brand marks backed by the HWZN emblem artwork.
 */

const BASE = "block object-contain select-none"

export const Mark = (props: { class?: string }) => {
  return (
    <img
      data-component="logo-mark"
      src={logoUrl}
      alt=""
      draggable={false}
      classList={{ [BASE]: true, [props.class ?? ""]: !!props.class }}
    />
  )
}

export const Splash = (props: Pick<ComponentProps<"img">, "ref" | "class">) => {
  return (
    <img
      ref={props.ref}
      data-component="logo-splash"
      src={logoUrl}
      alt=""
      draggable={false}
      classList={{ [BASE]: true, [props.class ?? ""]: !!props.class }}
    />
  )
}

export const Logo = (props: { class?: string }) => {
  return (
    <img
      data-component="logo"
      src={logoUrl}
      alt="AI Studio"
      draggable={false}
      classList={{ [BASE]: true, [props.class ?? ""]: !!props.class }}
    />
  )
}
