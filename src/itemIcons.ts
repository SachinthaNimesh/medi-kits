/* =============================================
   MediKits — Custom Cartoon SVG Illustrations
   ============================================= */

const ITEM_ICONS: Record<string, string> = {
  // === MEDICINE KIT ===
  'med-1': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Tubing background -->
      <path d="M16 20 C 16 48, 48 48, 48 20" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <path d="M16 20 C 16 48, 48 48, 48 20" fill="none" stroke="#1E293B" stroke-width="8" stroke-linecap="round" style="z-index:-1"/>
      <path d="M16 20 C 16 48, 48 48, 48 20" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
      <!-- Earpieces -->
      <path d="M24 16 L 24 8 C 24 6, 26 4, 28 4" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <path d="M40 16 L 40 8 C 40 6, 38 4, 36 4" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <circle cx="28" cy="4" r="3" fill="#E11D48" stroke="#1E293B" stroke-width="2"/>
      <circle cx="36" cy="4" r="3" fill="#E11D48" stroke="#1E293B" stroke-width="2"/>
      <!-- Metal branches -->
      <path d="M24 16 L 32 26 L 40 16" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M24 16 L 32 26 L 40 16" fill="none" stroke="#1E293B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="z-index:-1"/>
      <path d="M24 16 L 32 26 L 40 16" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Chestpiece connection -->
      <path d="M32 44 L 32 50" fill="none" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
      <!-- Chestpiece -->
      <circle cx="32" cy="52" r="8" fill="#F1F5F9" stroke="#1E293B" stroke-width="3"/>
      <circle cx="32" cy="52" r="4" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,
  'med-2': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Handle -->
      <rect x="29" y="24" width="6" height="34" rx="3" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
      <line x1="32" y1="32" x2="32" y2="52" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
      <!-- Triangular Hammer Head -->
      <polygon points="32,4 10,24 54,24" fill="#E11D48" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Highlight -->
      <polygon points="32,8 18,21 46,21" fill="#FB7185" opacity="0.6"/>
    </svg>
  `,
  'med-3': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Light Beams -->
      <path d="M42 42 L 58 58 M 48 36 L 62 46 M 36 48 L 46 62" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <!-- Pen Body -->
      <rect x="8" y="24" width="44" height="8" rx="4" transform="rotate(-45 30 28)" fill="#0284C7" stroke="#1E293B" stroke-width="3"/>
      <!-- Pen Tip / Clip -->
      <path d="M12 42 L 8 46 L 12 46 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2" transform="rotate(-45 10 44)"/>
      <rect x="36" y="22" width="10" height="2" fill="#F1F5F9" stroke="#1E293B" stroke-width="2" transform="rotate(-45 36 22)"/>
      <circle cx="48" cy="16" r="3" fill="#FCD34D" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,
  'med-4': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Fluffy cloud shape -->
      <path d="M22 42 C14 42, 10 34, 16 26 C12 18, 22 10, 30 16 C36 8, 48 10, 48 20 C54 18, 58 26, 54 32 C58 40, 48 46, 42 42 C36 48, 26 48, 22 42 Z" fill="#F8FAFC" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Inner swirls -->
      <path d="M24 28 C26 24, 30 24, 32 26" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
      <path d="M38 34 C40 32, 44 32, 44 36" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  'med-5': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Bottle 1 (Yellow Liquid) -->
      <rect x="8" y="20" width="20" height="34" rx="4" fill="#FFFBEB" stroke="#1E293B" stroke-width="3"/>
      <rect x="8" y="32" width="20" height="22" fill="#FCD34D" opacity="0.9"/>
      <line x1="8" y1="32" x2="28" y2="32" stroke="#1E293B" stroke-width="2"/>
      <rect x="14" y="10" width="8" height="10" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
      <!-- Label 1 -->
      <rect x="12" y="36" width="12" height="12" rx="1" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
      <text x="15" y="45" font-family="sans-serif" font-size="8" font-weight="bold" fill="#1E293B">C</text>

      <!-- Bottle 2 (Green Liquid) -->
      <rect x="36" y="20" width="20" height="34" rx="4" fill="#F0FDF4" stroke="#1E293B" stroke-width="3"/>
      <rect x="36" y="30" width="20" height="24" fill="#34D399" opacity="0.9"/>
      <line x1="36" y1="30" x2="56" y2="30" stroke="#1E293B" stroke-width="2"/>
      <rect x="42" y="10" width="8" height="10" fill="#94A3B8" stroke="#1E293B" stroke-width="3"/>
      <!-- Label 2 -->
      <rect x="40" y="36" width="12" height="12" rx="1" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
      <text x="43" y="45" font-family="sans-serif" font-size="8" font-weight="bold" fill="#1E293B">E</text>
    </svg>
  `,
  'med-6': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Holder -->
      <ellipse cx="32" cy="50" rx="18" ry="8" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
      <rect x="14" y="24" width="36" height="26" fill="#0284C7" stroke="#1E293B" stroke-width="3"/>
      <!-- Sticks -->
      <line x1="20" y1="34" x2="16" y2="8" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="34" x2="16" y2="8" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="20" y1="34" x2="16" y2="8" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>

      <line x1="26" y1="30" x2="24" y2="6" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="26" y1="30" x2="24" y2="6" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="26" y1="30" x2="24" y2="6" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>

      <line x1="32" y1="30" x2="32" y2="4" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="30" x2="32" y2="4" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="32" y1="30" x2="32" y2="4" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>

      <line x1="38" y1="30" x2="40" y2="6" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="38" y1="30" x2="40" y2="6" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="38" y1="30" x2="40" y2="6" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>

      <line x1="44" y1="34" x2="48" y2="8" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="44" y1="34" x2="48" y2="8" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="44" y1="34" x2="48" y2="8" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      
      <!-- Holder rim -->
      <ellipse cx="32" cy="24" rx="18" ry="6" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
    </svg>
  `,
  'med-7': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Key Ring -->
      <circle cx="32" cy="10" r="6" fill="none" stroke="#94A3B8" stroke-width="3"/>
      <!-- Connector -->
      <rect x="30" y="14" width="4" height="8" fill="#1E293B"/>
      <!-- Bottle -->
      <rect x="18" y="20" width="28" height="38" rx="6" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
      <!-- Sanitizer Label -->
      <rect x="22" y="32" width="20" height="18" rx="2" fill="#38BDF8" stroke="#1E293B" stroke-width="2"/>
      <path d="M32 36 L 32 46 M 27 41 L 37 41" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
  'med-8': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- White Pin -->
      <line x1="16" y1="58" x2="24" y2="20" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="16" y1="58" x2="24" y2="20" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="16" y1="58" x2="24" y2="20" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <circle cx="26" cy="18" r="7" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Red Pin -->
      <line x1="48" y1="58" x2="40" y2="20" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="48" y1="58" x2="40" y2="20" stroke="#1E293B" stroke-width="6" stroke-linecap="round" style="z-index:-1"/>
      <line x1="48" y1="58" x2="40" y2="20" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <circle cx="38" cy="18" r="7" fill="#E11D48" stroke="#1E293B" stroke-width="3"/>
    </svg>
  `,
  'med-9': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Coin -->
      <circle cx="22" cy="40" r="16" fill="#F59E0B" stroke="#1E293B" stroke-width="3"/>
      <circle cx="22" cy="40" r="11" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="14" y="46" font-family="sans-serif" font-weight="900" font-size="16" fill="#D97706">Rs</text>
      <!-- Key -->
      <path d="M48 14 A 8 8 0 0 0 33 23 L 15 48 L 23 54 L 27 50 L 23 44 L 29 40 L 35 44 L 44 32 A 8 8 0 0 0 48 14 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="43" cy="20" r="3" fill="#F1F5F9" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,
  'med-10': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Laminated Chart -->
      <rect x="10" y="4" width="44" height="56" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Snellen Letters -->
      <text x="32" y="18" font-family="monospace" font-weight="bold" font-size="14" text-anchor="middle" fill="#1E293B">E</text>
      <text x="32" y="28" font-family="monospace" font-weight="bold" font-size="9" text-anchor="middle" letter-spacing="4" fill="#1E293B">FP</text>
      <text x="32" y="38" font-family="monospace" font-weight="bold" font-size="7" text-anchor="middle" letter-spacing="3" fill="#1E293B">TOZ</text>
      <text x="32" y="46" font-family="monospace" font-weight="bold" font-size="5" text-anchor="middle" letter-spacing="2" fill="#1E293B">LPED</text>
      <!-- Red / Green Lines -->
      <line x1="16" y1="50" x2="48" y2="50" stroke="#E11D48" stroke-width="2"/>
      <line x1="16" y1="54" x2="48" y2="54" stroke="#10B981" stroke-width="2"/>
    </svg>
  `,
  'med-11': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Book cover -->
      <rect x="8" y="8" width="48" height="48" rx="4" fill="#0284C7" stroke="#1E293B" stroke-width="3"/>
      <!-- Color Plate -->
      <circle cx="32" cy="32" r="16" fill="#F1F5F9" stroke="#1E293B" stroke-width="2"/>
      <!-- Ishihara Dots -->
      <circle cx="24" cy="28" r="2.5" fill="#10B981"/>
      <circle cx="28" cy="24" r="2" fill="#10B981"/>
      <circle cx="36" cy="24" r="2" fill="#E11D48"/>
      <circle cx="40" cy="28" r="2.5" fill="#E11D48"/>
      <circle cx="38" cy="36" r="3" fill="#E11D48"/>
      <circle cx="32" cy="40" r="2" fill="#10B981"/>
      <circle cx="26" cy="36" r="3.5" fill="#10B981"/>
      <circle cx="32" cy="32" r="4.5" fill="#E11D48"/>
      <!-- Book Spine -->
      <rect x="8" y="8" width="6" height="48" fill="#0369A1" stroke="#1E293B" stroke-width="3"/>
    </svg>
  `,
  'med-12': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Ring -->
      <circle cx="24" cy="20" r="8" fill="none" stroke="#94A3B8" stroke-width="3"/>
      <!-- Card 3 (Back) -->
      <rect x="22" y="24" width="28" height="34" rx="2" transform="rotate(15 36 41)" fill="#FFFBEB" stroke="#1E293B" stroke-width="3"/>
      <!-- Card 2 (Middle) -->
      <rect x="18" y="22" width="28" height="34" rx="2" transform="rotate(5 32 39)" fill="#F0FDF4" stroke="#1E293B" stroke-width="3"/>
      <!-- Card 1 (Front) -->
      <rect x="14" y="20" width="28" height="34" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Writing lines on front card -->
      <line x1="20" y1="28" x2="36" y2="28" stroke="#0284C7" stroke-width="2" stroke-linecap="round"/>
      <line x1="20" y1="36" x2="36" y2="36" stroke="#94A3B8" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="20" y1="44" x2="32" y2="44" stroke="#94A3B8" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Card hole -->
      <circle cx="24" cy="20" r="2" fill="#E2E8F0" stroke="#1E293B" stroke-width="1.5"/>
    </svg>
  `,

  // === SURGERY KIT ===
  'surg-1': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Light beam -->
      <polygon points="12,12 2,52 38,60" fill="#FEF08A" opacity="0.6"/>
      <!-- PVC pipe tube body -->
      <rect x="20" y="6" width="18" height="48" rx="2" transform="rotate(45 29 30)" fill="#64748B" stroke="#1E293B" stroke-width="3"/>
      <!-- Tape rings -->
      <rect x="23" y="16" width="18" height="6" transform="rotate(45 23 16)" fill="#E11D48"/>
      <rect x="33" y="28" width="18" height="6" transform="rotate(45 33 28)" fill="#E11D48"/>
    </svg>
  `,
  'surg-2': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Coiled Tape -->
      <circle cx="32" cy="32" r="24" fill="#FCD34D" stroke="#1E293B" stroke-width="3"/>
      <circle cx="32" cy="32" r="18" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="4 2"/>
      <circle cx="32" cy="32" r="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Pull-out tab -->
      <path d="M48 20 L 58 14 L 56 8 L 46 14 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="4" fill="#1E293B"/>
    </svg>
  `,
  'surg-3': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Tourniquet Band -->
      <path d="M8 32 C 16 12, 48 12, 56 32 C 48 52, 16 52, 8 32 Z" fill="none" stroke="#0284C7" stroke-width="8" stroke-linecap="round"/>
      <path d="M8 32 C 16 12, 48 12, 56 32 C 48 52, 16 52, 8 32 Z" fill="none" stroke="#1E293B" stroke-width="12" stroke-linecap="round" style="z-index:-1"/>
      <path d="M8 32 C 16 12, 48 12, 56 32 C 48 52, 16 52, 8 32 Z" fill="none" stroke="#0284C7" stroke-width="8" stroke-linecap="round"/>
      <!-- Buckle -->
      <rect x="24" y="22" width="16" height="20" rx="3" fill="#E11D48" stroke="#1E293B" stroke-width="3"/>
      <rect x="29" y="27" width="6" height="10" rx="1" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,
  'surg-4': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Outer Dial -->
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Calendar markings -->
      <circle cx="32" cy="32" r="22" fill="none" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 4"/>
      <!-- Inner Dial -->
      <circle cx="32" cy="32" r="16" fill="#FFE4E6" stroke="#1E293B" stroke-width="2.5"/>
      <!-- Pointer Arrows -->
      <line x1="32" y1="32" x2="32" y2="12" stroke="#E11D48" stroke-width="3" stroke-linecap="round"/>
      <polygon points="32,8 29,14 35,14" fill="#E11D48" stroke="#1E293B" stroke-width="1.5"/>
      <circle cx="32" cy="32" r="4" fill="#1E293B"/>
    </svg>
  `,
  'surg-5': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Wooden horn Pinnard Stethoscope -->
      <path d="M32 10 L 16 50 C 16 50, 12 56, 32 56 C 52 56, 48 50, 48 50 Z" fill="#D97706" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Inner ear plate -->
      <ellipse cx="32" cy="10" rx="10" ry="4" fill="#F59E0B" stroke="#1E293B" stroke-width="3"/>
      <!-- Hollow center cylinder -->
      <line x1="32" y1="12" x2="32" y2="52" stroke="#1E293B" stroke-width="2" stroke-dasharray="4 4"/>
      <!-- Bottom rim -->
      <ellipse cx="32" cy="54" rx="16" ry="4" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,

  // === PAEDIATRICS KIT ===
  'paed-1': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Block 1 (Blue) -->
      <rect x="6" y="32" width="22" height="22" rx="3" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
      <text x="17" y="48" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle" fill="#FFFFFF">A</text>
      <!-- Block 2 (Yellow) -->
      <rect x="34" y="32" width="22" height="22" rx="3" fill="#FBBF24" stroke="#1E293B" stroke-width="3"/>
      <text x="45" y="48" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle" fill="#FFFFFF">B</text>
      <!-- Block 3 (Red, top) -->
      <rect x="20" y="8" width="22" height="22" rx="3" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <text x="31" y="24" font-family="sans-serif" font-weight="bold" font-size="16" text-anchor="middle" fill="#FFFFFF">C</text>
    </svg>
  `,
  'paed-2': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Strings -->
      <path d="M22 6 L 22 36" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M42 6 L 42 30" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Pebbles -->
      <path d="M14 42 C 14 36, 30 36, 30 42 C 30 48, 14 52, 14 42 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <path d="M34 34 C 34 28, 50 28, 50 34 C 50 40, 34 44, 34 34 Z" fill="#64748B" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
    </svg>
  `,
  'paed-3': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Doll / Teddy tag -->
      <circle cx="32" cy="34" r="18" fill="#FDBA74" stroke="#1E293B" stroke-width="3"/>
      <!-- Ears -->
      <circle cx="18" cy="18" r="7" fill="#FDBA74" stroke="#1E293B" stroke-width="3"/>
      <circle cx="18" cy="18" r="3" fill="#F472B6"/>
      <circle cx="46" cy="18" r="7" fill="#FDBA74" stroke="#1E293B" stroke-width="3"/>
      <circle cx="46" cy="18" r="3" fill="#F472B6"/>
      <!-- Eyes -->
      <circle cx="26" cy="30" r="2.5" fill="#1E293B"/>
      <circle cx="38" cy="30" r="2.5" fill="#1E293B"/>
      <!-- Snout -->
      <ellipse cx="32" cy="38" rx="5" ry="3" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <polygon points="32,36 30,38 34,38" fill="#1E293B"/>
      <!-- Clip slot -->
      <rect x="26" y="2" width="12" height="6" rx="2" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,
  'paed-4': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Ring Handle -->
      <circle cx="32" cy="50" r="8" fill="none" stroke="#0284C7" stroke-width="4"/>
      <circle cx="32" cy="50" r="8" fill="none" stroke="#1E293B" stroke-width="8" style="z-index:-1"/>
      <circle cx="32" cy="50" r="8" fill="none" stroke="#0284C7" stroke-width="4"/>
      <!-- Stick -->
      <rect x="30" y="28" width="4" height="15" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
      <!-- Rattle Head -->
      <circle cx="32" cy="20" r="14" fill="#E11D48" stroke="#1E293B" stroke-width="3"/>
      <!-- Highlights/Details -->
      <path d="M22 20 A 10 10 0 0 1 42 20" fill="none" stroke="#F43F5E" stroke-width="3"/>
      <circle cx="26" cy="16" r="2" fill="#FFFFFF"/>
    </svg>
  `,
  'paed-5': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Bouncing ball -->
      <circle cx="32" cy="32" r="24" fill="#3B82F6" stroke="#1E293B" stroke-width="3"/>
      <!-- Red stripe -->
      <path d="M8 32 C 20 12, 44 12, 56 32 C 44 52, 20 52, 8 32 Z" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <!-- Yellow stars -->
      <polygon points="32,24 34,29 39,29 35,32 37,37 32,34 27,37 29,32 25,29 30,29" fill="#FBBF24"/>
    </svg>
  `,
  'paed-6': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Left Handle -->
      <path d="M12 28 C 4 28, 4 44, 12 44" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <path d="M12 28 C 4 28, 4 44, 12 44" fill="none" stroke="#1E293B" stroke-width="8" stroke-linecap="round" style="z-index:-1"/>
      <path d="M12 28 C 4 28, 4 44, 12 44" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <!-- Right Handle -->
      <path d="M52 28 C 60 28, 60 44, 52 44" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <path d="M52 28 C 60 28, 60 44, 52 44" fill="none" stroke="#1E293B" stroke-width="8" stroke-linecap="round" style="z-index:-1"/>
      <path d="M52 28 C 60 28, 60 44, 52 44" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <!-- Cup Body -->
      <path d="M16 20 L 20 52 C 20 54, 44 54, 48 52 L 52 20 Z" fill="#10B981" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Rim -->
      <ellipse cx="34" cy="20" rx="18" ry="4" fill="#059669" stroke="#1E293B" stroke-width="3"/>
    </svg>
  `,
  'paed-7': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Baby Spoon -->
      <rect x="29" y="8" width="6" height="34" rx="3" transform="rotate(30 32 25)" fill="#F472B6" stroke="#1E293B" stroke-width="3"/>
      <!-- Spoon Bowl -->
      <ellipse cx="20" cy="46" rx="10" ry="14" transform="rotate(30 20 46)" fill="#F472B6" stroke="#1E293B" stroke-width="3"/>
      <ellipse cx="18" cy="44" rx="6" ry="10" transform="rotate(30 18 44)" fill="#FF90C2" opacity="0.6"/>
    </svg>
  `,
  'paed-8': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Open Book pages -->
      <rect x="6" y="10" width="26" height="42" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <rect x="32" y="10" width="26" height="42" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Spine -->
      <rect x="30" y="8" width="4" height="45" fill="#94A3B8" stroke="#1E293B" stroke-width="2"/>
      <!-- Drawings inside -->
      <!-- Left Page: Sun -->
      <circle cx="18" cy="26" r="6" fill="#FBBF24" stroke="#1E293B" stroke-width="1.5"/>
      <path d="M18 16 L 18 18 M 18 34 L 18 36 M 8 26 L 10 26 M 26 26 L 28 26" stroke="#D97706" stroke-width="2"/>
      <!-- Right Page: Text/Shapes -->
      <rect x="38" y="20" width="14" height="3" rx="1" fill="#38BDF8"/>
      <rect x="38" y="28" width="14" height="3" rx="1" fill="#E2E8F0"/>
      <rect x="38" y="36" width="10" height="3" rx="1" fill="#E2E8F0"/>
    </svg>
  `,
  'paed-9': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Marker Body -->
      <rect x="12" y="16" width="36" height="12" rx="2" fill="#8B5CF6" stroke="#1E293B" stroke-width="3" transform="rotate(-45 30 22)"/>
      <rect x="12" y="19" width="36" height="3" fill="#A78BFA" transform="rotate(-45 30 22)"/>
      <!-- Marker Tip -->
      <polygon points="12,12 6,18 12,24" fill="#C084FC" stroke="#1E293B" stroke-width="2" transform="rotate(-45 12 18)"/>
      <!-- Color Scribble -->
      <path d="M42 46 C 44 42, 52 42, 54 48 C 50 56, 42 54, 42 46 Z" fill="none" stroke="#A78BFA" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,
  'paed-10': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Clipboard -->
      <rect x="10" y="10" width="44" height="48" rx="3" fill="#D97706" stroke="#1E293B" stroke-width="3"/>
      <!-- Sheet of paper -->
      <rect x="16" y="18" width="32" height="34" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <!-- Clip -->
      <path d="M24 10 L 24 6 C 24 5, 25 4, 26 4 L 38 4 C 39 4, 40 5, 40 6 L 40 10 Z" fill="#94A3B8" stroke="#1E293B" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Writing lines -->
      <line x1="20" y1="26" x2="44" y2="26" stroke="#E2E8F0" stroke-width="2"/>
      <line x1="20" y1="32" x2="40" y2="32" stroke="#E2E8F0" stroke-width="2"/>
      <line x1="20" y1="38" x2="44" y2="38" stroke="#E2E8F0" stroke-width="2"/>
    </svg>
  `,
  'paed-11': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Clinical Growth Graph Sheet -->
      <rect x="8" y="6" width="48" height="52" rx="2" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
      <!-- Grid lines -->
      <line x1="16" y1="12" x2="16" y2="52" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="26" y1="12" x2="26" y2="52" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="36" y1="12" x2="36" y2="52" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="46" y1="12" x2="46" y2="52" stroke="#F1F5F9" stroke-width="1.5"/>

      <line x1="12" y1="16" x2="52" y2="16" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="12" y1="26" x2="52" y2="26" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="12" y1="36" x2="52" y2="36" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="12" y1="46" x2="52" y2="46" stroke="#F1F5F9" stroke-width="1.5"/>
      
      <!-- Graph curve -->
      <path d="M12 48 C 22 42, 34 26, 52 14" fill="none" stroke="#E11D48" stroke-width="4" stroke-linecap="round"/>
      <path d="M12 42 C 22 36, 34 22, 52 10" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="2 2"/>
    </svg>
  `,
  'paed-12': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Comb spine -->
      <rect x="8" y="16" width="48" height="10" rx="2" fill="#EC4899" stroke="#1E293B" stroke-width="3"/>
      <!-- Comb teeth -->
      <line x1="12" y1="26" x2="12" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="18" y1="26" x2="18" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="24" y1="26" x2="24" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="30" y1="26" x2="30" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="36" y1="26" x2="36" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="42" y1="26" x2="42" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="48" y1="26" x2="48" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <line x1="54" y1="26" x2="54" y2="46" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
  'paed-13': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Drawstring bag -->
      <path d="M18 24 C 18 16, 46 16, 46 24 C 46 48, 52 54, 32 56 C 12 54, 18 48, 18 24 Z" fill="#D97706" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Drawstrings -->
      <path d="M26 18 C 22 14, 20 18, 26 22" fill="none" stroke="#F1F5F9" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M38 18 C 42 14, 44 18, 38 22" fill="none" stroke="#F1F5F9" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Patch design (Smiling Star) -->
      <polygon points="32,30 33,33 37,33 34,35 35,39 32,37 29,39 30,35 27,33 31,33" fill="#FBBF24" stroke="#1E293B" stroke-width="1.5"/>
    </svg>
  `,
  'paed-14': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Drawing Book -->
      <rect x="8" y="12" width="48" height="40" rx="3" fill="#F1F5F9" stroke="#1E293B" stroke-width="3"/>
      <!-- Binding rings -->
      <circle cx="16" cy="12" r="3" fill="none" stroke="#1E293B" stroke-width="2"/>
      <circle cx="28" cy="12" r="3" fill="none" stroke="#1E293B" stroke-width="2"/>
      <circle cx="40" cy="12" r="3" fill="none" stroke="#1E293B" stroke-width="2"/>
      <circle cx="52" cy="12" r="3" fill="none" stroke="#1E293B" stroke-width="2"/>
      <!-- Front Drawing (Star) -->
      <polygon points="32,22 35,28 42,28 37,32 39,39 32,35 25,39 27,32 22,28 29,28" fill="#FBBF24" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
    </svg>
  `,
  'paed-15': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Ring -->
      <circle cx="20" cy="20" r="8" fill="none" stroke="#94A3B8" stroke-width="3"/>
      <!-- Key Tag plastic body -->
      <rect x="22" y="22" width="34" height="20" rx="3" transform="rotate(30 39 32)" fill="#10B981" stroke="#1E293B" stroke-width="3"/>
      <!-- Paper window inside -->
      <rect x="27" y="25" width="24" height="14" rx="1" transform="rotate(30 39 32)" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>
    </svg>
  `,
  'paed-16': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Tongue depressors stack -->
      <rect x="10" y="24" width="44" height="10" rx="5" transform="rotate(10 32 29)" fill="#D97706" opacity="0.6"/>
      <rect x="10" y="24" width="44" height="10" rx="5" transform="rotate(10 32 29)" fill="none" stroke="#1E293B" stroke-width="3"/>
      
      <rect x="10" y="28" width="44" height="10" rx="5" fill="#F59E0B" stroke="#1E293B" stroke-width="3"/>
      <!-- Wood grain highlights -->
      <line x1="18" y1="33" x2="38" y2="33" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // === COMPLIMENTARY PACK ===
  'comp-1': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Clip holder -->
      <rect x="26" y="8" width="12" height="14" rx="2" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
      <!-- Tag Plate -->
      <rect x="10" y="20" width="44" height="28" rx="4" fill="#3B82F6" stroke="#1E293B" stroke-width="3"/>
      <!-- Name Tag Text/Cross -->
      <rect x="14" y="26" width="36" height="16" rx="1" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>
      <text x="32" y="38" font-family="sans-serif" font-weight="900" font-size="10" text-anchor="middle" fill="#E11D48">★ MD ★</text>
    </svg>
  `,
  'comp-2': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Purse / Shoulder Bag -->
      <!-- Strap -->
      <path d="M12 36 C 12 12, 52 12, 52 36" fill="none" stroke="#1E293B" stroke-width="3.5"/>
      <!-- Bag body -->
      <rect x="10" y="30" width="44" height="26" rx="4" fill="#E11D48" stroke="#1E293B" stroke-width="3"/>
      <!-- Flap -->
      <path d="M10 30 L 10 40 L 32 48 L 54 40 L 54 30 Z" fill="#9F1239" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>
      <!-- Button lock -->
      <circle cx="32" cy="44" r="3.5" fill="#FBBF24" stroke="#1E293B" stroke-width="2"/>
    </svg>
  `,
  'comp-3': `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <!-- Flat Pocket Water Bottle -->
      <rect x="16" y="20" width="32" height="38" rx="6" fill="#38BDF8" stroke="#1E293B" stroke-width="3"/>
      <rect x="16" y="20" width="32" height="12" fill="#0284C7" opacity="0.6"/>
      <!-- Neck -->
      <rect x="27" y="12" width="10" height="8" fill="#F1F5F9" stroke="#1E293B" stroke-width="3"/>
      <!-- Cap -->
      <rect x="24" y="6" width="16" height="8" rx="1" fill="#E11D48" stroke="#1E293B" stroke-width="3"/>
      <!-- Capacity text -->
      <text x="32" y="44" font-family="sans-serif" font-weight="900" font-size="9" text-anchor="middle" fill="#FFFFFF">450 ml</text>
    </svg>
  `
};

export function getItemIcon(itemId: string): string {
  return ITEM_ICONS[itemId] || `
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <path d="M12 8v8M8 12h8"/>
    </svg>
  `;
}
