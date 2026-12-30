export function OpenCodeLogo(props: { class?: string }) {
  return (
    <svg
      data-component="opencode-logo"
      aria-hidden="true"
      class={props.class}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="1" width="14" height="14" rx="3.5" fill="currentColor" opacity="0.14" />
      <path
        d="M4.4 11.6 7.35 4.4h1.3l2.95 7.2h-1.5l-.62-1.62H6.52L5.9 11.6H4.4Zm2.5-2.86h1.2L7.5 6.68 6.9 8.74Z"
        fill="currentColor"
      />
      <rect x="10.35" y="4.4" width="1.45" height="7.2" rx="0.4" fill="currentColor" />
    </svg>
  )
}
