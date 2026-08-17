export default function LogoMark({ size = 30, color = '#FFFFFF' }) {
  // Geometric interlocking mark based on the Fixensy office signage —
  // two notched squares offset to form a connected zigzag motif.
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 4H22V14H14V22H4V4Z"
        fill={color}
      />
      <path
        d="M44 44H26V34H34V26H44V44Z"
        fill={color}
      />
    </svg>
  )
}
