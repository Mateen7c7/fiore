import { useEffect, useRef } from 'react'

interface Petal {
  x: number
  y: number
  size: number
  opacity: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
  color: string
}

export default function PetalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const petalsRef = useRef<Petal[]>([])
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create petals
    const colors = [
      'rgba(200, 184, 155, ',
      'rgba(235, 221, 209, ',
      'rgba(168, 144, 112, ',
      'rgba(200, 184, 155, ',
      'rgba(249, 246, 242, ',
    ]

    const petalCount = Math.min(40, Math.floor(window.innerWidth / 40))
    petalsRef.current = []

    for (let i = 0; i < petalCount; i++) {
      petalsRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 50 + 20,
        opacity: Math.random() * 0.3 + 0.1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.2 - 0.1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.005,
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    let time = 0
    const animate = () => {
      time += 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      petalsRef.current.forEach((petal) => {
        // Flow field / wind
        const windX = Math.sin(time * 0.001 + petal.y * 0.01) * 0.05
        const windY = Math.cos(time * 0.001 + petal.x * 0.01) * 0.05

        petal.speedX += windX
        petal.speedY += windY

        // Mouse repulsion
        const dx = petal.x - mouseRef.current.x
        const dy = petal.y - mouseRef.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 200 && dist > 0) {
          const force = (200 - dist) / 200 * 0.3
          petal.speedX += (dx / dist) * force
          petal.speedY += (dy / dist) * force
        }

        // Damping
        petal.speedX *= 0.99
        petal.speedY *= 0.99

        // Update position
        petal.x += petal.speedX
        petal.y += petal.speedY
        petal.rotation += petal.rotationSpeed

        // Wrap around
        if (petal.x < -petal.size) petal.x = canvas.width + petal.size
        if (petal.x > canvas.width + petal.size) petal.x = -petal.size
        if (petal.y < -petal.size) petal.y = canvas.height + petal.size
        if (petal.y > canvas.height + petal.size) petal.y = -petal.size

        // Draw petal as soft ellipse
        ctx.save()
        ctx.translate(petal.x, petal.y)
        ctx.rotate(petal.rotation)
        ctx.beginPath()
        ctx.ellipse(0, 0, petal.size, petal.size * 0.6, 0, 0, Math.PI * 2)
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, petal.size)
        gradient.addColorStop(0, petal.color + petal.opacity + ')')
        gradient.addColorStop(1, petal.color + '0)')
        ctx.fillStyle = gradient
        ctx.fill()
        ctx.restore()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0, mixBlendMode: 'screen' }}
    />
  )
}
