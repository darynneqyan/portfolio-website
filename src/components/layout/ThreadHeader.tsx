import { type PointerEvent } from "react"
import { Link } from "react-router-dom"
import { NavMenu } from "./NavMenu"
import { usePortalTransition } from "@/lib/portal-transition"
import logo from "@/assets/header/darynne-logo.svg"

const PORTAL_THREAD_BINARY = Array.from("10100101101", (value, index) => ({
  value,
  x: 1394 + index * 7.8,
  y: 200 + index * 3.4 + Math.sin(index * 0.85) * 3,
  rotate: 18 + index * 0.7,
  opacity: Math.max(0.28, 0.82 - index * 0.045),
  size: Math.max(11, 15 - index * 0.22),
}))

const PORTAL_THREAD_PATH =
  "M178 248 C210 246 224 226 258 219 C377 196 526 187 675 196 C748 200 822 212 898 228 C842 182 746 190 746 236 C746 286 842 294 898 228 C958 180 1058 188 1058 236 C1058 288 958 294 898 228 C982 224 1118 220 1208 232 C1264 243 1308 194 1364 202 C1376 204 1385 203 1391 201"

const PORTAL_THREAD_HIGHLIGHT =
  "M180 243 C212 241 226 222 260 215 C379 193 527 183 675 191 C750 195 823 207 898 223 C845 189 754 195 754 236 C754 278 844 285 898 223 C957 188 1050 194 1050 236 C1050 280 958 285 898 223 C982 219 1115 214 1204 227 C1264 238 1307 188 1368 196 C1379 198 1386 198 1391 196"

interface ThreadHeaderProps {
  to?: string
  label?: string
}

function GeneratedPortalThread() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1560 360"
      preserveAspectRatio="none"
      className="h-full w-full"
    >
      <defs>
        <filter id="threadSoftGlow" x="-8%" y="-25%" width="116%" height="150%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="0 0 0 0 0.72 0 0 0 0 0.84 0 0 0 0 0.87 0 0 0 0.78 0"
          />
          <feBlend in="SourceGraphic" mode="screen" />
        </filter>
        <filter id="threadShadow" x="-8%" y="-25%" width="116%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="4" floodColor="#91a9ae" floodOpacity="0.45" />
        </filter>
        <linearGradient id="threadShimmer" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="45%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.62" />
        </linearGradient>
      </defs>

      <g filter="url(#threadShadow)">
        <path
          d={PORTAL_THREAD_PATH}
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.32"
          strokeWidth="12"
          filter="url(#threadSoftGlow)"
        />
        <path
          d={PORTAL_THREAD_PATH}
          fill="none"
          stroke="#ffffff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.92"
          strokeWidth="3.2"
        />
        <path
          d={PORTAL_THREAD_HIGHLIGHT}
          fill="none"
          stroke="url(#threadShimmer)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.78"
          strokeWidth="1.25"
        />
      </g>

      <g filter="url(#threadSoftGlow)">
        {PORTAL_THREAD_BINARY.map((bit) => (
          <text
            key={`${bit.value}-${bit.x}`}
            x={bit.x}
            y={bit.y}
            fill="#ffffff"
            fillOpacity={bit.opacity}
            fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
            fontSize={bit.size}
            fontWeight="700"
            letterSpacing="0"
            transform={`rotate(${bit.rotate} ${bit.x} ${bit.y})`}
          >
            {bit.value}
          </text>
        ))}
      </g>
    </svg>
  )
}

export function ThreadHeader({
  to = "/",
  label = "Back to portals",
}: ThreadHeaderProps) {
  const { setOriginFromRect } = usePortalTransition()

  return (
    <header className="relative h-32 w-full overflow-visible sm:h-40 lg:h-48">
      <Link
        to={to}
        aria-label={label}
        onClick={(e: PointerEvent<HTMLAnchorElement>) =>
          setOriginFromRect(e.currentTarget.getBoundingClientRect())
        }
        className="absolute bottom-5 left-0 z-20 block w-[92px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)] sm:bottom-8 sm:w-[118px] lg:w-[148px]"
      >
        <img src={logo} alt="Darynne logo" className="h-auto w-full" draggable={false} />
      </Link>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-full overflow-hidden">
        <GeneratedPortalThread />
      </div>

      <NavMenu
        className="absolute bottom-4 right-0 z-30 sm:bottom-7"
        variant="portal"
      />
    </header>
  )
}
