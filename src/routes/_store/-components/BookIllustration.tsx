/**
 * Hình minh họa bên cạnh form đăng nhập / đăng ký: kệ sách, chồng sách, cốc cà phê và cuốn sách mở có vệt dạ quang.
 * Vẽ bằng token màu của theme nên tự đổi theo chế độ tối. Chỉ để trang trí, ẩn trên màn hình nhỏ để form lên trước.
 */
export function BookIllustration() {
  return (
    <div className="hidden lg:block" aria-hidden="true">
      <svg viewBox="0 0 480 380" className="h-auto w-full max-w-xl" role="presentation">
        <rect width="480" height="380" rx="24" className="fill-surface-muted" />

        {/* Quầng đèn và lấp lánh */}
        <circle cx="360" cy="104" r="72" className="fill-accent" opacity="0.22" />
        <circle cx="360" cy="104" r="40" className="fill-accent" opacity="0.28" />
        <path d="M90 66 L94 80 L108 84 L94 88 L90 102 L86 88 L72 84 L86 80 Z" className="fill-accent" />
        <path d="M206 92 L208 99 L215 101 L208 103 L206 110 L204 103 L197 101 L204 99 Z" className="fill-star" opacity="0.8" />
        <path d="M430 196 L432 203 L439 205 L432 207 L430 214 L428 207 L421 205 L428 203 Z" className="fill-primary" opacity="0.5" />

        {/* Kệ */}
        <rect x="40" y="268" width="400" height="10" rx="3" className="fill-muted-foreground" opacity="0.35" />

        {/* Sách dựng đứng */}
        <rect x="250" y="148" width="26" height="120" rx="3" className="fill-primary" />
        <rect x="250" y="166" width="26" height="4" className="fill-surface" opacity="0.6" />
        <rect x="250" y="244" width="26" height="4" className="fill-surface" opacity="0.6" />
        <rect x="278" y="170" width="20" height="98" rx="3" className="fill-accent" />
        <rect x="300" y="138" width="30" height="130" rx="3" className="fill-foreground" opacity="0.85" />
        <rect x="306" y="156" width="18" height="24" rx="2" className="fill-surface" opacity="0.5" />
        <rect x="332" y="158" width="22" height="110" rx="3" className="fill-star" />
        <rect x="332" y="176" width="22" height="3" className="fill-surface" opacity="0.6" />
        <rect x="380" y="150" width="24" height="118" rx="3" className="fill-primary" opacity="0.6" transform="rotate(-13 380 268)" />

        {/* Chồng sách nằm */}
        <rect x="70" y="246" width="150" height="22" rx="3" className="fill-primary" />
        <rect x="208" y="249" width="8" height="16" rx="1" className="fill-surface" />
        <rect x="80" y="226" width="130" height="20" rx="3" className="fill-accent" />
        <rect x="198" y="229" width="8" height="14" rx="1" className="fill-surface" />
        <rect x="74" y="208" width="140" height="18" rx="3" className="fill-muted-foreground" />
        <rect x="202" y="211" width="8" height="12" rx="1" className="fill-surface" />
        <rect x="90" y="192" width="110" height="16" rx="3" className="fill-star" />

        {/* Cốc cà phê */}
        <path d="M154 166 a12 12 0 0 1 0 22" className="fill-none stroke-muted-foreground" strokeWidth="4" />
        <rect x="120" y="158" width="36" height="34" rx="7" className="fill-surface stroke-border" strokeWidth="2" />
        <rect x="120" y="166" width="36" height="6" className="fill-primary" opacity="0.7" />
        <path d="M130 148 c-6 -8 6 -12 0 -20 M144 148 c-6 -8 6 -12 0 -20" className="fill-none stroke-muted-foreground"
          strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />

        {/* Sách mở */}
        <path d="M122 306 L122 360 C164 349 204 349 240 360 C276 349 316 349 358 360 L358 306 Z" className="fill-primary" />
        <path d="M240 304 C205 292 160 294 130 304 L130 352 C160 342 205 340 240 352 Z" className="fill-surface stroke-border" strokeWidth="2" />
        <path d="M240 304 C275 292 320 294 350 304 L350 352 C320 342 275 340 240 352 Z" className="fill-surface stroke-border" strokeWidth="2" />
        <rect x="256" y="316" width="64" height="9" rx="2" className="fill-accent" opacity="0.75" />
        <g className="stroke-muted-foreground" strokeWidth="2" strokeLinecap="round" opacity="0.55">
          <path d="M148 314 H224 M148 323 H218 M148 332 H224 M148 341 H200" />
          <path d="M258 312 H332 M258 321 H318 M258 330 H332 M258 339 H310" />
        </g>
      </svg>
    </div>
  )
}
