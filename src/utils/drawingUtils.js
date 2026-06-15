/**
 * Drawing utilities for rendering hand landmarks on a canvas
 */

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17]
]

const LANDMARK_RADIUS = 5
const CONNECTION_WIDTH = 2
const LANDMARK_COLOR = '#00ff88'
const CONNECTION_COLOR = 'rgba(0, 255, 136, 0.6)'

/**
 * Draw hand landmarks and connections on a canvas
 * @param {CanvasRenderingContext2D} ctx
 * @param {Array} landmarks - Array of 21 normalized landmarks
 * @param {number} width - Canvas width
 * @param {number} height - Canvas height
 */
export function drawHand(ctx, landmarks, width, height) {
  if (!ctx || !landmarks || landmarks.length < 21) return

  ctx.clearRect(0, 0, width, height)

  // Draw connections (lines between landmarks)
  ctx.strokeStyle = CONNECTION_COLOR
  ctx.lineWidth = CONNECTION_WIDTH

  for (const [i, j] of HAND_CONNECTIONS) {
    const p1 = landmarks[i]
    const p2 = landmarks[j]
    if (!p1 || !p2) continue

    ctx.beginPath()
    ctx.moveTo(p1.x * width, p1.y * height)
    ctx.lineTo(p2.x * width, p2.y * height)
    ctx.stroke()
  }

  // Draw landmarks (circles)
  ctx.fillStyle = LANDMARK_COLOR

  for (const lm of landmarks) {
    if (!lm) continue

    ctx.beginPath()
    ctx.arc(lm.x * width, lm.y * height, LANDMARK_RADIUS, 0, 2 * Math.PI)
    ctx.fill()
  }
}

/**
 * Clear the entire canvas
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} width
 * @param {number} height
 */
export function clearCanvas(ctx, width, height) {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)
}

export default { drawHand, clearCanvas }
