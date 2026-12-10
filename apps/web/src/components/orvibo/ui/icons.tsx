import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** The ORVIBO word mark, in `currentColor` (from global.orvibo.com). */
export function OrviboLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 148.952 30.838" fill="currentColor" {...props}>
      <g transform="translate(-526.742 -385.645)">
        <path
          d="M637.323,411.647c0,3.482-3.176,6.117-7.279,6.117H628.26c-4.1,0-7.278-2.635-7.278-6.117v-9.569c0-3.482,3.174-6.116,7.278-6.116h1.785c4.1,0,7.279,2.633,7.279,6.116Zm-11.846,0a2.634,2.634,0,0,0,2.854,2.483h1.642a2.635,2.635,0,0,0,2.855-2.483v-9.569a2.635,2.635,0,0,0-2.855-2.483h-1.642a2.634,2.634,0,0,0-2.854,2.483Z"
          transform="translate(-52.968 -5.799)"
        />
        <path
          d="M685.033,404.288a5.948,5.948,0,0,1-4.461,5.557l4.926,8.074h-4.751l-4.675-7.659h-2.816v7.659h-4.39v-20.7h9.06c4.007,0,7.108,2.573,7.108,5.973Zm-4.39-1.094a2.573,2.573,0,0,0-2.787-2.425h-4.6v5.942h4.6a2.572,2.572,0,0,0,2.787-2.424Z"
          transform="translate(-79.882 -6.506)"
        />
        <path
          d="M714.765,397.222l4.95,16.322.068.24.07-.24,4.949-16.322h4.739l-6.829,20.7h-5.889l-6.8-20.7Z"
          transform="translate(-103.017 -6.507)"
        />
        <rect
          width="4.39"
          height="20.698"
          transform="translate(629.977 390.715)"
        />
        <path
          d="M800.97,412.451c0,3.1-3.032,5.469-7.109,5.469h-8.849v-20.7h8.849c4.078,0,7.109,2.365,7.109,5.469v.06a4.845,4.845,0,0,1-2.928,4.554,4.94,4.94,0,0,1,2.928,4.553ZM789.4,405.62H793.9a2.516,2.516,0,0,0,2.684-2.425v-.149a2.573,2.573,0,0,0-2.788-2.424H789.4Zm0,8.9h4.391a2.574,2.574,0,0,0,2.788-2.427v-.65a2.55,2.55,0,0,0-2.719-2.425H789.4Z"
          transform="translate(-145.162 -6.507)"
        />
        <path
          d="M845.888,411.647c0,3.482-3.174,6.117-7.278,6.117h-1.784c-4.1,0-7.278-2.635-7.278-6.117v-9.568c0-3.483,3.174-6.116,7.278-6.116h1.784c4.1,0,7.278,2.634,7.278,6.116Zm-11.845,0a2.634,2.634,0,0,0,2.853,2.483h1.643a2.635,2.635,0,0,0,2.854-2.483v-9.568a2.634,2.634,0,0,0-2.854-2.483H836.9a2.633,2.633,0,0,0-2.853,2.483Z"
          transform="translate(-170.195 -5.799)"
        />
        <path
          d="M528.673,406.465h4.778a11.189,11.189,0,0,1,1.33-2.054h-5.207a15.266,15.266,0,0,0-.9,2.054"
          transform="translate(-1.085 -10.548)"
        />
        <path
          d="M526.742,415.842h4.445a11.3,11.3,0,0,1,.381-2.054h-4.551a15.413,15.413,0,0,0-.276,2.054"
          transform="translate(0 -15.819)"
        />
        <path
          d="M533.119,423.166h-4.446a15.4,15.4,0,0,0,.273,2.054h4.545a11.269,11.269,0,0,1-.372-2.054"
          transform="translate(-1.085 -21.089)"
        />
        <path
          d="M545.135,385.645a15.4,15.4,0,0,0-12.334,6.164h6.1a10.526,10.526,0,0,1,6.238-2.045,11.3,11.3,0,1,1,0,22.6,11.017,11.017,0,0,1-9.781-6.18h-4.766a15.42,15.42,0,1,0,14.547-20.539"
          transform="translate(-2.162)"
        />
      </g>
    </svg>
  );
}

/** A 24 × 24 line icon in `currentColor`. */
function LineIcon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </LineIcon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M6 9l6 6 6-6" />
    </LineIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M4 8.5h16M4 15.5h16" />
    </LineIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <LineIcon {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </LineIcon>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3a15.7 15.7 0 0 0-1.3-3.9A8 8 0 0 1 18.9 8ZM12 4c.8 1.1 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.9 1.9-4ZM4.3 14a8 8 0 0 1 0-4h3.4a16.6 16.6 0 0 0 0 4H4.3Zm.8 2h3a15.7 15.7 0 0 0 1.3 3.9A8 8 0 0 1 5.1 16Zm3-8h-3a8 8 0 0 1 4.3-3.9C8.9 5.3 8.4 6.6 8.1 8ZM12 20c-.8-1.1-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.9-1.9 4Zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4Zm.3 5.9c.6-1.2 1-2.5 1.3-3.9h3a8 8 0 0 1-4.3 3.9ZM16.3 14a16.6 16.6 0 0 0 0-4h3.4a8 8 0 0 1 0 4h-3.4Z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <LineIcon strokeWidth={1.7} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </LineIcon>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <LineIcon strokeWidth={1.7} {...props}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" />
    </LineIcon>
  );
}

export function XIcon(props: IconProps) {
  return (
    <LineIcon strokeWidth={1.7} {...props}>
      <path d="M4.5 4.5l15 15M19.5 4.5l-15 15" />
    </LineIcon>
  );
}
