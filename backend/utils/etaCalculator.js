function calculateETA(distance, orderLoad) {
  const avgSpeedFactor = 5   // minutes per km
  const loadFactor = 3       // extra delay

  return Math.round((distance * avgSpeedFactor) + (orderLoad * loadFactor))
}

module.exports = calculateETA