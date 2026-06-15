/**
 * Finger counting utility using hand landmarks from MediaPipe
 *
 * MediaPipe hand landmarks:
 * 0: Wrist
 * 1-4: Thumb (1=CMC, 2=MCP, 3=IP, 4=TIP)
 * 5-8: Index finger (5=MCP, 6=PIP, 7=DIP, 8=TIP)
 * 9-12: Middle finger (9=MCP, 10=PIP, 11=DIP, 12=TIP)
 * 13-16: Ring finger (13=MCP, 14=PIP, 15=DIP, 16=TIP)
 * 17-20: Pinky (17=MCP, 18=PIP, 19=DIP, 20=TIP)
 */

/**
 * Check if a finger is extended by comparing landmark positions
 * @param {Array} landmarks - Array of 21 hand landmarks
 * @param {number} fingerTip - Index of finger tip landmark
 * @param {number} fingerPip - Index of finger PIP landmark
 * @param {number} fingerMcp - Index of finger MCP landmark
 * @param {string} handedness - 'Left' or 'Right' hand
 * @returns {boolean} True if finger is extended
 */
function isFingerExtended(landmarks, fingerTip, fingerPip, fingerMcp, handedness) {
  const tip = landmarks[fingerTip]
  const pip = landmarks[fingerPip]
  const mcp = landmarks[fingerMcp]

  // A finger is considered extended if:
  // 1. The tip is higher (lower y value) than the PIP
  // 2. The PIP is higher than or close to the MCP
  // This works for most hand orientations

  const tipHigher = tip.y < pip.y
  const pipHigherOrLevel = pip.y <= mcp.y + 0.05

  return tipHigher && pipHigherOrLevel
}

/**
 * Check if thumb is extended
 * Thumb detection is different because it moves sideways
 * @param {Array} landmarks - Array of 21 hand landmarks
 * @param {string} handedness - 'Left' or 'Right' hand
 * @returns {boolean} True if thumb is extended
 */
function isThumbExtended(landmarks, handedness) {
  const thumbTip = landmarks[4]
  const thumbIp = landmarks[3]
  const thumbMcp = landmarks[2]
  const indexMcp = landmarks[5]

  // For thumb, we check if it's extended outward from the hand
  // The thumb tip should be further from the index MCP than the thumb IP
  // We use x-coordinate comparison based on handedness

  if (handedness === 'Right') {
    // Right hand: thumb extended means tip.x < mcp.x (to the left)
    const extendedOut = thumbTip.x < thumbMcp.x - 0.02
    const tipFurtherOut = thumbTip.x < thumbIp.x
    return extendedOut || tipFurtherOut
  } else {
    // Left hand: thumb extended means tip.x > mcp.x (to the right)
    const extendedOut = thumbTip.x > thumbMcp.x + 0.02
    const tipFurtherOut = thumbTip.x > thumbIp.x
    return extendedOut || tipFurtherOut
  }
}

/**
 * Count the number of extended fingers
 * @param {Array} landmarks - Array of 21 hand landmarks (normalized coordinates)
 * @param {string} handedness - 'Left' or 'Right' hand
 * @returns {number} Number of fingers extended (0-5)
 */
export function countFingers(landmarks, handedness = 'Right') {
  if (!landmarks || landmarks.length < 21) {
    return 0
  }

  let count = 0

  // Check thumb (special case)
  if (isThumbExtended(landmarks, handedness)) {
    count++
  }

  // Check index finger
  if (isFingerExtended(landmarks, 8, 6, 5, handedness)) {
    count++
  }

  // Check middle finger
  if (isFingerExtended(landmarks, 12, 10, 9, handedness)) {
    count++
  }

  // Check ring finger
  if (isFingerExtended(landmarks, 16, 14, 13, handedness)) {
    count++
  }

  // Check pinky
  if (isFingerExtended(landmarks, 20, 18, 17, handedness)) {
    count++
  }

  return count
}

/**
 * Determine hand orientation for better finger detection
 * @param {Array} landmarks - Array of 21 hand landmarks
 * @returns {string} 'up', 'down', 'left', 'right'
 */
export function getHandOrientation(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return 'up'
  }

  const wrist = landmarks[0]
  const middleMcp = landmarks[9]

  const deltaX = middleMcp.x - wrist.x
  const deltaY = middleMcp.y - wrist.y

  if (Math.abs(deltaY) > Math.abs(deltaX)) {
    return deltaY < 0 ? 'up' : 'down'
  } else {
    return deltaX < 0 ? 'left' : 'right'
  }
}

export default { countFingers, getHandOrientation }
