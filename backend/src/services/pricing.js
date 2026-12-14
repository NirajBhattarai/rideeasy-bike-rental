const HOUR_MS = 60 * 60 * 1000;

// Decision D-05: charge per started hour, but never more than the daily rate for any 24h block.
function calculatePrice(start, end, hourlyRate, dailyRate) {
  const hours = Math.ceil((new Date(end) - new Date(start)) / HOUR_MS);
  const fullDays = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  const total = fullDays * dailyRate + Math.min(remainingHours * hourlyRate, dailyRate);
  return Math.round(total * 100) / 100;
}

module.exports = { calculatePrice };
