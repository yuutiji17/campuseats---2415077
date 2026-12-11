// A pure function: same input, same output, no React. Easy to test.
export const MAHALLAHS = [
  'Ali',
  'Aminah',
  'Faruq',
  'Asiah',
  'Bilal',
  'Hafsa',
  'Uthman',
  'Zubair',
]

// Values in, errors object out. Empty object = valid.
export function validateCheckout(values) {
  const errors = {}
  if (values.name.trim().length < 3) {
    errors.name = 'Enter your name (at least 3 characters).'
  }
  if (!MAHALLAHS.includes(values.mahallah)) {
    errors.mahallah = 'Choose your mahallah.'
  }
  // HH:mm strings sort in time order when they have the correct format.
  if (
    !/^\d{2}:\d{2}$/.test(values.pickupTime) ||
    values.pickupTime < '07:00' ||
    values.pickupTime > '23:00' ||
    Number(values.pickupTime.slice(3)) > 59
  ) {
    errors.pickupTime = 'Choose a pickup time between 07:00 and 22:00.'
  }
  return errors
}