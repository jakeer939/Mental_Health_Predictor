export const GENDERS = ['Female', 'Male']

export const COUNTRIES = [
  'India',
  'USA',
  'UK',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Mexico',
  'Turkey',
  'Other',
]

export const ACADEMIC_LEVELS = ['High School', 'Undergraduate', 'Graduate']

export const PLATFORMS = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Facebook',
  'Snapchat',
  'Twitter',
  'LinkedIn',
  'WhatsApp',
  'WeChat',
  'LINE',
  'KakaoTalk',
  'VKontakte',
]

export const PURPOSES = ['Entertainment', 'Networking', 'Education', 'News']

export const STRESS_LEVELS = ['Low', 'Medium', 'High', 'Very High']

// A complete sample profile so the form is ready to try immediately.
export const INITIAL_FORM = {
  Age: 21,
  Gender: 'Female',
  Country: 'India',
  Academic_Level: 'Undergraduate',
  Most_Used_Platform: 'Instagram',
  Purpose_Of_Use: 'Entertainment',
  Avg_Daily_Usage_Hours: 3.5,
  Daily_Unlocks: 90,
  Study_Hours: 4,
  Physical_Activity_Hours: 1.5,
  Sleep_Hours_Per_Night: 7,
  Stress_Level: 'Medium',
}

export const HOUR_FIELDS = [
  'Avg_Daily_Usage_Hours',
  'Study_Hours',
  'Physical_Activity_Hours',
  'Sleep_Hours_Per_Night',
]

export const HOUR_META = {
  Avg_Daily_Usage_Hours: { label: 'Screen time', color: '#0E7C6B' },
  Study_Hours: { label: 'Study', color: '#C98A2E' },
  Physical_Activity_Hours: { label: 'Movement', color: '#2F8F68' },
  Sleep_Hours_Per_Night: { label: 'Sleep', color: '#7FA8A0' },
}

export const FIELD_IDS = {
  Age: 'age',
  Gender: 'gender',
  Country: 'country',
  Academic_Level: 'academic-level',
  Most_Used_Platform: 'platform',
  Purpose_Of_Use: 'purpose',
  Avg_Daily_Usage_Hours: 'usage-hours',
  Daily_Unlocks: 'daily-unlocks',
  Study_Hours: 'study-hours',
  Physical_Activity_Hours: 'activity-hours',
  Sleep_Hours_Per_Night: 'sleep-hours',
  Stress_Level: 'stress-level',
}
