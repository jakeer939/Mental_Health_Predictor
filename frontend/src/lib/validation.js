import { HOUR_FIELDS } from './constants.js'

const REQUIRED_SELECTS = [
  'Gender',
  'Country',
  'Academic_Level',
  'Most_Used_Platform',
  'Purpose_Of_Use',
  'Stress_Level',
]

function isBlank(value) {
  return value === '' || value === null || value === undefined
}

export function getTotalHours(values) {
  return HOUR_FIELDS.reduce((total, key) => {
    const value = Number(values[key])
    return total + (Number.isFinite(value) ? value : 0)
  }, 0)
}

/**
 * Client-side mirror of the two cross-field rules in main.py, plus range checks
 * from the Pydantic model. This is usability only: the backend still validates
 * every request and remains the source of truth.
 */
export function validateForm(values) {
  const errors = {}

  const age = Number(values.Age)
  if (isBlank(values.Age) || !Number.isFinite(age)) {
    errors.Age = 'Enter your age.'
  } else if (!Number.isInteger(age) || age < 10 || age > 100) {
    errors.Age = 'Age must be a whole number between 10 and 100.'
  }

  REQUIRED_SELECTS.forEach((key) => {
    if (!values[key]) {
      errors[key] = 'Please choose an option.'
    }
  })

  HOUR_FIELDS.forEach((key) => {
    const value = Number(values[key])
    if (isBlank(values[key]) || !Number.isFinite(value)) {
      errors[key] = 'Enter a number of hours.'
    } else if (value < 0 || value > 24) {
      errors[key] = 'Hours must be between 0 and 24.'
    }
  })

  const unlocks = Number(values.Daily_Unlocks)
  if (isBlank(values.Daily_Unlocks) || !Number.isFinite(unlocks)) {
    errors.Daily_Unlocks = 'Enter your daily unlocks.'
  } else if (!Number.isInteger(unlocks) || unlocks < 0) {
    errors.Daily_Unlocks = 'Unlocks must be a whole number, 0 or more.'
  } else if (Number(values.Avg_Daily_Usage_Hours) > 0 && unlocks === 0) {
    errors.Daily_Unlocks =
      'With screen time above zero, daily unlocks must be at least 1.'
  }

  const total = getTotalHours(values)
  if (total > 24) {
    errors._form = `Your screen time, study, movement, and sleep add up to ${total.toFixed(
      1,
    )} hours. The four values must total 24 hours or less.`
  }

  return errors
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}

/** Converts form state into the exact JSON shape the backend expects. */
export function toPredictionPayload(values) {
  return {
    Age: Number(values.Age),
    Gender: values.Gender,
    Country: values.Country,
    Academic_Level: values.Academic_Level,
    Most_Used_Platform: values.Most_Used_Platform,
    Purpose_Of_Use: values.Purpose_Of_Use,
    Avg_Daily_Usage_Hours: Number(values.Avg_Daily_Usage_Hours),
    Daily_Unlocks: Number(values.Daily_Unlocks),
    Study_Hours: Number(values.Study_Hours),
    Physical_Activity_Hours: Number(values.Physical_Activity_Hours),
    Sleep_Hours_Per_Night: Number(values.Sleep_Hours_Per_Night),
    Stress_Level: values.Stress_Level,
  }
}
