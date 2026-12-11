export function ClinicIllustration({ className }: { className?: string }) {
  return (
    <svg
      width="420"
      height="340"
      viewBox="0 0 420 340"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Facade Base Geometry */}
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Cornice & Roof */}
        <path d="M126 36 L210 20 L294 36" />
        <path d="M118 44 L210 28 L302 44" />
        <line x1="126" y1="36" x2="126" y2="236" />
        <line x1="294" y1="36" x2="294" y2="236" />
        <line x1="168" y1="31" x2="168" y2="244" />
        <line x1="252" y1="31" x2="252" y2="244" />

        {/* Left & Right Angled Wings */}
        <path d="M88 64 L126 50" />
        <path d="M332 64 L294 50" />
        <line x1="88" y1="64" x2="88" y2="218" />
        <line x1="332" y1="64" x2="332" y2="218" />

        {/* Upper Floor Center Window & Balcony */}
        <rect x="190" y="54" width="40" height="44" />
        <line x1="210" y1="54" x2="210" y2="98" />
        <line x1="190" y1="74" x2="230" y2="74" />
        <rect x="172" y="96" width="76" height="16" />
        <path d="M178 96 v16 M186 96 v16 M194 96 v16 M202 96 v16 M210 96 v16 M218 96 v16 M226 96 v16 M234 96 v16 M242 96 v16" />

        {/* Middle Floor Center Window & Balcony */}
        <rect x="190" y="128" width="40" height="44" />
        <line x1="210" y1="128" x2="210" y2="172" />
        <line x1="190" y1="148" x2="230" y2="148" />
        <rect x="172" y="170" width="76" height="16" />
        <path d="M178 170 v16 M186 170 v16 M194 170 v16 M202 170 v16 M210 170 v16 M218 170 v16 M226 170 v16 M234 170 v16 M242 170 v16" />

        {/* Side Windows */}
        <rect x="100" y="76" width="18" height="34" />
        <rect x="100" y="138" width="18" height="34" />
        <rect x="302" y="76" width="18" height="34" />
        <rect x="302" y="138" width="18" height="34" />

        {/* Ground Floor Arches & Entrance */}
        <path d="M180 244 V208 C180 191 240 191 240 208 V244" />
        <path d="M192 244 V212 C192 200 228 200 228 212 V244" />
        <path d="M138 238 V206 C138 195 160 195 160 206 V238" />
        <path d="M260 238 V206 C260 195 282 195 282 206 V238" />
        <path d="M100 224 V196 C100 187 118 187 118 196 V224" />
        <path d="M302 224 V196 C302 187 320 187 320 196 V224" />

        {/* Cobblestone Perspective & Fountain */}
        <ellipse cx="210" cy="296" rx="54" ry="20" />
        <ellipse cx="210" cy="296" rx="40" ry="13" />
        <path d="M204 294 L206 266 H214 L216 294" />
        <ellipse cx="210" cy="264" rx="14" ry="4" />
        <path d="M210 264 V248" />
        <path d="M210 248 C203 248 201 255 204 260" opacity="0.7" />
        <path d="M210 248 C217 248 219 255 216 260" opacity="0.7" />

        {/* Subtle Piazza Paving Lines */}
        <path d="M90 250 L148 242 M272 242 L330 250" opacity="0.75" />
        <path d="M74 274 L145 268 M275 268 L346 274" opacity="0.6" />
        <path d="M110 296 L146 294 M274 294 L310 296" opacity="0.5" />
      </g>
    </svg>
  );
}

