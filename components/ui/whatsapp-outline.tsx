// Icône WhatsApp au trait (bulle + combiné), de la même famille que les icônes lucide.
// Elle prend la couleur du texte (currentColor).
export function WhatsappOutline({ size = 18, strokeWidth = 1.9 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* La bulle, avec sa pointe en bas à gauche */}
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      {/* Le combiné de téléphone, réduit au centre de la bulle */}
      <g transform="translate(6.6 6.6) scale(0.46)" strokeWidth={strokeWidth / 0.46}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </g>
    </svg>
  );
}
