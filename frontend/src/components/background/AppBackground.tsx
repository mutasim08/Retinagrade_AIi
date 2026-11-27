/** Static mint canvas and soft corner bubbles behind the app content. */
export function AppBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(135deg,#f9fcfb_0%,#e7f4f1_100%)]"
    >
      <div className="absolute -top-24 -right-20 size-[22rem] rounded-full bg-teal-700/10" />
      <div className="absolute -bottom-16 -left-20 size-56 rounded-full bg-orange-400/15 lg:left-[17rem]" />
      <div className="absolute -right-8 -bottom-10 size-36 rounded-full bg-cyan-600/15" />
    </div>
  )
}