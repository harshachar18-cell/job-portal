import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorOutlineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // We only want the custom cursor on devices with a mouse (non-touch)
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e

      // Instantly move the small dot
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      }

      // Smoothly move the outline with a slight delay using requestAnimationFrame
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.animate(
          {
            transform: `translate3d(${clientX}px, ${clientY}px, 0)`,
          },
          { duration: 500, fill: 'forwards', easing: 'ease-out' }
        )
      }
    }

    const onMouseDown = () => {
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform += ' scale(0.8)'
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform += ' scale(1.5)'
      }
    }

    const onMouseUp = () => {
      if (cursorOutlineRef.current) {
        cursorOutlineRef.current.style.transform = cursorOutlineRef.current.style.transform.replace(' scale(0.8)', '')
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = cursorDotRef.current.style.transform.replace(' scale(1.5)', '')
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorDotRef}
        className="pointer-events-none fixed top-0 left-0 z-[100] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] mix-blend-screen hidden md:block"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={cursorOutlineRef}
        className="pointer-events-none fixed top-0 left-0 z-[99] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-500/50 bg-violet-500/10 backdrop-blur-[2px] transition-transform duration-150 ease-out hidden md:block"
        style={{ willChange: 'transform' }}
      />
    </>
  )
}
