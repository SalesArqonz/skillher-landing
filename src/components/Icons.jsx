function Icon({ size = 24, children, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

// Calendar and session icons redrawn from the video's closing card.
export const CalendarIcon = (props) => (
  <Icon strokeWidth="1.5" {...props}>
    <rect x="2.5" y="4" width="19" height="17.5" rx="2.5" />
    <path d="M2.5 9h19M7 2.5V5M12 2.5V5M17 2.5V5" />
    <path strokeWidth="2.2" d="M7 13h.01M10.4 13h.01M13.7 13h.01M17 13h.01M7 17h.01M10.4 17h.01M13.7 17h.01M17 17h.01" />
  </Icon>
)
export const SessionIcon = (props) => (
  <Icon strokeWidth="1.5" {...props}>
    <path d="M20.2 8.4A9.3 9.3 0 1 1 12 3.7h3.4" />
    <path d="m12.8 1.1 2.8 2.6-2.8 2.7" />
  </Icon>
)
export const PlayIcon = (props) => (
  <Icon {...props}>
    <path fill="currentColor" d="M8 5v14l11-7z" />
  </Icon>
)
export const PauseIcon = (props) => (
  <Icon strokeWidth="3.5" {...props}>
    <path d="M8.5 6v12M15.5 6v12" />
  </Icon>
)
const speaker = <path fill="currentColor" d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z" />
export const SoundOnIcon = (props) => (
  <Icon {...props}>
    {speaker}
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
  </Icon>
)
export const SoundOffIcon = (props) => (
  <Icon {...props}>
    {speaker}
    <path d="m16 9.500 5 5M21 9.500l-5 5" />
  </Icon>
)
export const SpinnerIcon = (props) => (
  <Icon strokeWidth="3" className="animate-spin" {...props}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </Icon>
)
