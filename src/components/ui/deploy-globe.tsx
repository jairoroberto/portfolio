"use client"

import { useCallback, useMemo, useState } from "react"
import { cn } from "@/lib/utils"

export type DeployStatus = "deploying" | "deployed" | "error"
export type TrajectoryStep = [number, number]
export type BuiltInNodeIcon =
  | "triangle" | "server" | "database" | "globe"
  | "shield" | "zap" | "cloud" | "hexagon"
export type CustomNodeIcon = { d: string; viewBox?: string }
export type NodeIcon = BuiltInNodeIcon | CustomNodeIcon
export type DeployNode = { id: string; trajectory: TrajectoryStep[]; icon?: NodeIcon }
export type DeployNodeData = DeployNode & {
  pathD: string
  waypoints: { x: number; y: number }[]
  endPt: { x: number; y: number }
}
export type DeployGlobeProps = {
  status?: DeployStatus
  nodes?: DeployNode[]
  accentColor?: string
  duration?: number
  className?: string
  onReplay?: () => void
}

const MERIDIANS = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
const ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

const ICON_PATHS: Record<BuiltInNodeIcon, string> = {
  triangle: "M8 1L15 14H1L8 1Z",
  server: "M2 3a1 1 0 011-1h10a1 1 0 011 1v2a1 1 0 01-1 1H3a1 1 0 01-1-1V3zm0 6a1 1 0 011-1h10a1 1 0 011 1v2a1 1 0 01-1 1H3a1 1 0 01-1-1V9zm9-5.5a.75.75 0 100-1.5.75.75 0 000 1.5zM11 10.5a.75.75 0 100-1.5.75.75 0 000 1.5z",
  database: "M8 1C4.13 1 1 2.34 1 4v8c0 1.66 3.13 3 7 3s7-1.34 7-3V4c0-1.66-3.13-3-7-3zm0 2c3.31 0 5 .9 5 1s-1.69 1-5 1-5-.9-5-1 1.69-1 5-1zm5 9c0 .1-1.69 1-5 1s-5-.9-5-1V9.47C4.55 10.06 6.15 10.5 8 10.5s3.45-.44 5-1.03V12zm0-4c0 .1-1.69 1-5 1s-5-.9-5-1V5.47C4.55 6.06 6.15 6.5 8 6.5s3.45-.44 5-1.03V8z",
  globe: "M8 1a7 7 0 100 14A7 7 0 008 1zM6.53 2.66A5.5 5.5 0 002.6 7H5.1c.1-1.62.4-3.07.86-4.13a5.52 5.52 0 01.57-.21zm2.94 0c.2.06.39.13.57.21.46 1.06.76 2.51.87 4.13h2.49a5.5 5.5 0 00-3.93-4.34zM6.6 7c.1-1.46.38-2.73.77-3.6.26-.58.52-.9.63-.9.11 0 .37.32.63.9.39.87.67 2.14.77 3.6H6.6zm-4 2a5.5 5.5 0 003.93 4.34 5.43 5.43 0 01-.57-.21C5.5 12.07 5.2 10.62 5.1 9H2.6zm6.87 4.34A5.5 5.5 0 0013.4 9h-2.49c-.1 1.62-.41 3.07-.87 4.13.18-.06.37-.13.57-.21h-.24zM6.6 9c.1 1.46.38 2.73.77 3.6.26.58.52.9.63.9.11 0 .37-.32.63-.9.39-.87.67-2.14.77-3.6H6.6z",
  shield: "M8 1L2 4v4c0 3.33 2.56 6.44 6 7.15C11.44 14.44 14 11.33 14 8V4L8 1zm0 2.18L12 5.4v2.6c0 2.52-1.77 4.86-4 5.55-2.23-.69-4-3.03-4-5.55V5.4L8 3.18z",
  zap: "M8.94 1.5L3 9h4.5l-.44 5.5L13 7H8.5l.44-5.5z",
  cloud: "M12.5 6.5A4.5 4.5 0 004 7.08 3.5 3.5 0 003.5 14h9a3 3 0 000-6 4.47 4.47 0 000-1.5zM8 4a3 3 0 00-2.83 2.02l-.23.67-.7.1A2 2 0 005.5 12.5h7a1.5 1.5 0 000-3h-.73l-.12-.72A3 3 0 008 4z",
  hexagon: "M8 1.5L14 5v6l-6 3.5L2 11V5l6-3.5zm0 1.73L3.5 6.04v4.92L8 13.77l4.5-2.81V6.04L8 3.23z",
}

const DEFAULT_NODES: DeployNode[] = [
  { id: "n1", trajectory: [[3,0],[3,1],[3,2],[3,3]] },
  { id: "n2", trajectory: [[-3,0],[-3,1],[-3,2],[-3,3],[-3,4]] },
  { id: "n3", trajectory: [[1,0],[1,1],[1,2]] },
  { id: "n4", trajectory: [[-1,0],[-1,1],[-2,1]] },
  { id: "n5", trajectory: [[0,0],[0,1],[0,2],[0,3],[-1,3]] },
  { id: "n6", trajectory: [[2,0],[2,1]] },
]

export const TRIANGLE_NODES: DeployNode[] = [
  { id: "n1", trajectory: [[3,0],[3,1],[3,2],[3,3]],     icon: "triangle" },
  { id: "n2", trajectory: [[-3,0],[-3,1],[-3,2],[-3,3],[-3,4]], icon: "triangle" },
  { id: "n3", trajectory: [[1,0],[1,1],[1,2]],            icon: "triangle" },
  { id: "n4", trajectory: [[-1,0],[-1,1],[-2,1]],         icon: "triangle" },
  { id: "n5", trajectory: [[0,0],[0,1],[0,2],[0,3],[-1,3]], icon: "triangle" },
  { id: "n6", trajectory: [[2,0],[2,1]],                  icon: "triangle" },
]

function meridianA(index: number, radius: number) {
  return radius * Math.sin((Math.abs(index) / 4) * (Math.PI / 2)) * Math.sign(index)
}
function rowY(row: number, cy: number, radius: number) {
  return cy - radius + row * ((2 * radius) / 10)
}
function pointOnMeridian(mIdx: number, row: number, cx: number, cy: number, radius: number) {
  const a = meridianA(mIdx, radius)
  const y = rowY(row, cy, radius)
  const t = (y - cy) / radius
  const xOff = Math.abs(a) * Math.sqrt(Math.max(0, 1 - t * t))
  return { x: cx + (a >= 0 ? xOff : -xOff), y }
}
function horizontalSpan(row: number, cx: number, cy: number, radius: number) {
  const y = rowY(row, cy, radius)
  const t = (y - cy) / radius
  const half = radius * Math.sqrt(Math.max(0, 1 - t * t))
  return { x1: cx - half, x2: cx + half, y }
}
function buildPathData(trajectory: TrajectoryStep[], cx: number, cy: number, radius: number) {
  const northPole = { x: cx, y: cy - radius }
  const points = trajectory.map(([m, row]) => pointOnMeridian(m, row, cx, cy, radius))
  const allPoints = [northPole, ...points]
  const parts = [`M ${northPole.x.toFixed(2)} ${northPole.y.toFixed(2)}`]
  for (let i = 1; i < allPoints.length; i++) {
    const point = allPoints[i]
    if (i === 1) {
      const m = trajectory[0][0]
      const a = Math.abs(meridianA(m, radius))
      const sweep = m >= 0 ? 1 : 0
      if (a < 0.5) parts.push(`L ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
      else parts.push(`A ${a.toFixed(2)} ${radius} 0 0 ${sweep} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    } else {
      const [prevM, prevRow] = trajectory[i - 2]
      const [currentM, currentRow] = trajectory[i - 1]
      if (currentM === prevM) {
        const a = Math.abs(meridianA(currentM, radius))
        const sweep = currentM >= 0 ? (currentRow > prevRow ? 1 : 0) : (currentRow > prevRow ? 0 : 1)
        if (a < 0.5) parts.push(`L ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
        else parts.push(`A ${a.toFixed(2)} ${radius} 0 0 ${sweep} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
      } else {
        parts.push(`L ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
      }
    }
  }
  return { d: parts.join(" "), waypoints: allPoints }
}

function GlobeWireframe({ cx, cy, radius, wireColor }: { cx: number; cy: number; radius: number; wireColor: string }) {
  return (
    <g opacity="0.75">
      <circle cx={cx} cy={cy} fill="none" r={radius} stroke={wireColor} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      {MERIDIANS.map((m) => {
        const a = Math.abs(meridianA(m, radius))
        const dir = m >= 0 ? 1 : 0
        return <path d={`M ${cx} ${cy + radius} A ${a.toFixed(3)} ${radius} 0 0 ${dir} ${cx} ${cy - radius}`} fill="none" key={`m${m}`} stroke={wireColor} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      })}
      {ROWS.map((row) => {
        const { x1, x2, y } = horizontalSpan(row, cx, cy, radius)
        return <line key={`r${row}`} stroke={wireColor} strokeWidth="1" vectorEffect="non-scaling-stroke" x1={x1.toFixed(2)} x2={x2.toFixed(2)} y1={y.toFixed(2)} y2={y.toFixed(2)} />
      })}
    </g>
  )
}

function DeployPath({ pathD, waypoints, accent, duration, id }: { pathD: string; waypoints: { x: number; y: number }[]; accent: string; duration: number; id: string }) {
  const wc = waypoints.length
  const totalPhases = wc + 3
  const keyTimes = Array.from({ length: totalPhases + 1 }, (_, i) => (i / totalPhases).toFixed(4)).join(";")
  const cx: string[] = [], cy: string[] = [], rv: string[] = [], ov: string[] = []
  const first = waypoints[0], last = waypoints[wc - 1]
  for (let i = 0; i <= totalPhases; i++) {
    if (i === 0) { cx.push(first.x.toFixed(1)); cy.push(first.y.toFixed(1)); rv.push("0"); ov.push("0") }
    else if (i <= wc) { const p = waypoints[i - 1]; cx.push(p.x.toFixed(1)); cy.push(p.y.toFixed(1)); rv.push("140"); ov.push("1") }
    else if (i === wc + 1) { cx.push(last.x.toFixed(1)); cy.push(last.y.toFixed(1)); rv.push("140"); ov.push("1") }
    else if (i === wc + 2) { cx.push(last.x.toFixed(1)); cy.push(last.y.toFixed(1)); rv.push("0"); ov.push("0") }
    else { cx.push(first.x.toFixed(1)); cy.push(first.y.toFixed(1)); rv.push("0"); ov.push("0") }
  }
  const gid = `dg-${id}`
  return (
    <g>
      <path d={pathD} fill="none" stroke={`url(#${gid})`} strokeLinecap="round" strokeWidth="2" vectorEffect="non-scaling-stroke">
        <animate attributeName="opacity" dur={`${duration}s`} keyTimes={keyTimes} repeatCount="indefinite" values={ov.join(";")} />
      </path>
      <defs>
        <radialGradient cx={first.x} cy={first.y} gradientUnits="userSpaceOnUse" id={gid} r="0">
          <stop offset="0" stopColor={accent} />
          <stop offset="0.4" stopColor={accent} />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
          <animate attributeName="cx" dur={`${duration}s`} keyTimes={keyTimes} repeatCount="indefinite" values={cx.join(";")} />
          <animate attributeName="cy" dur={`${duration}s`} keyTimes={keyTimes} repeatCount="indefinite" values={cy.join(";")} />
          <animate attributeName="r" dur={`${duration}s`} keyTimes={keyTimes} repeatCount="indefinite" values={rv.join(";")} />
        </radialGradient>
      </defs>
    </g>
  )
}

function NodeMarker({ x, y, accent, wireColor, duration, waypointCount, icon }: { x: number; y: number; accent: string; wireColor: string; duration: number; waypointCount: number; icon?: NodeIcon }) {
  const totalPhases = waypointCount + 3
  const p1 = waypointCount / totalPhases
  const p2 = Math.min(p1 + 0.06, 0.97)
  const p3 = Math.min(p1 + 0.12, 0.98)
  const p4 = Math.min(p1 + 0.2, 0.99)
  const keyTimes = `0;${p1.toFixed(4)};${p2.toFixed(4)};${p3.toFixed(4)};${p4.toFixed(4)};1`
  let iconPath: string | null = null
  let iconViewBox = "0 0 16 16"
  if (icon != null) {
    if (typeof icon === "string") iconPath = ICON_PATHS[icon]
    else { iconPath = icon.d; iconViewBox = icon.viewBox || iconViewBox }
  }
  const [, , vbW, vbH] = iconViewBox.split(" ").map(Number)
  const scale = 16 / Math.max(vbW || 16, vbH || 16)
  const [vbX, vbY] = iconViewBox.split(" ").map(Number)
  const offsetX = x - ((vbW || 16) * scale) / 2 - vbX * scale
  const offsetY = y - ((vbH || 16) * scale) / 2 - vbY * scale
  return (
    <g>
      <circle cx={x} cy={y} fill="none" opacity="0" r="0" stroke={accent} strokeWidth="2">
        <animate attributeName="r" dur={`${duration}s`} keyTimes={keyTimes} repeatCount="indefinite" values="0;0;14;22;28;0" />
        <animate attributeName="opacity" dur={`${duration}s`} keyTimes={keyTimes} repeatCount="indefinite" values="0;0;0.9;0.5;0;0" />
      </circle>
      <circle cx={x} cy={y} fill="var(--globe-bg, #09090b)" r="16" stroke={wireColor} strokeWidth="1" vectorEffect="non-scaling-stroke" />
      {iconPath ? (
        <path clipRule="evenodd" d={iconPath} fill="var(--globe-dot, #a1a1aa)" fillRule="evenodd" transform={`translate(${offsetX.toFixed(2)}, ${offsetY.toFixed(2)}) scale(${scale.toFixed(4)})`} />
      ) : (
        <circle cx={x} cy={y} fill="var(--globe-dot, #a1a1aa)" r="8" />
      )}
    </g>
  )
}

export function DeployGlobe({ status = "deployed", nodes = DEFAULT_NODES, accentColor, duration = 4.5, className = "", onReplay }: DeployGlobeProps) {
  const [animationKey, setAnimationKey] = useState(0)
  const width = 800, height = 400, cx = width / 2, cy = height, radius = height
  const accent = status === "error" ? "var(--globe-error, #EF4444)" : accentColor || "#8b5cf6"
  const wireColor = "var(--globe-wire, #3f3f46)"
  const replay = useCallback(() => { setAnimationKey((k) => k + 1); onReplay?.() }, [onReplay])
  const nodeData = useMemo<DeployNodeData[]>(
    () => nodes.map((node) => { const { d, waypoints } = buildPathData(node.trajectory, cx, cy, radius); return { ...node, pathD: d, waypoints, endPt: waypoints[waypoints.length - 1] } }),
    [nodes, cx, cy, radius]
  )
  const statusLabel = status === "error" ? "failed" : status === "deploying" ? "deploying…" : "deployed"

  return (
    <div
      className={cn("relative flex w-full flex-col items-center justify-center", className)}
      style={{ "--globe-bg": "#09090b", "--globe-dot": "#a1a1aa", "--globe-wire": "#3f3f46", "--globe-error": "#EF4444" } as React.CSSProperties}
    >
      <svg aria-hidden="true" className="h-auto w-full" key={animationKey} style={{ overflow: "visible" }} viewBox={`-1 -1 ${width + 2} ${height + 2}`}>
        <GlobeWireframe cx={cx} cy={cy} radius={radius} wireColor={wireColor} />
        {status !== "error" && nodeData.map((node) => (
          <DeployPath accent={accent} duration={duration} id={`${node.id}-${animationKey}`} key={`p-${node.id}-${animationKey}`} pathD={node.pathD} waypoints={node.waypoints} />
        ))}
        {nodeData.map((node) => (
          <NodeMarker accent={accent} duration={duration} icon={node.icon} key={`nd-${node.id}`} waypointCount={node.waypoints.length} wireColor={wireColor} x={node.endPt.x} y={node.endPt.y} />
        ))}
      </svg>

      {/* Status badge */}
      <div
        className="absolute flex select-none items-center overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900"
        style={{ bottom: "6%", left: "50%", transform: "translateX(-50%)" }}
      >
        <div className="px-4 py-2">
          <span className="font-mono text-xs text-zinc-400 tracking-wide">{statusLabel}</span>
        </div>
        <button
          aria-label="Replay globe animation"
          onClick={replay}
          className="flex items-center border-l border-zinc-700 px-3 py-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer"
          type="button"
        >
          <svg aria-hidden="true" fill="currentColor" height="14" viewBox="0 0 16 16" width="14">
            <path clipRule="evenodd" d="M2.5 8C2.5 4.966 4.974 2.5 8.035 2.5c2.537 0 4.671 1.694 5.328 4H10.75V8h4.5a.75.75 0 0 0 .75-.75v-4.5H14.5v2.483C13.422 2.742 10.932 1 8.035 1 4.154 1 1 4.13 1 8s3.154 7 7.035 7c2.34 0 4.416-1.138 5.694-2.888l.443-.606-1.211-.885-.443.606A5.543 5.543 0 0 1 8.035 13.5C4.974 13.5 2.5 11.034 2.5 8Z" fillRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default DeployGlobe
