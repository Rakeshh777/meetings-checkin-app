export const formattedTime = (dateTimeString) => {
  const date = new Date(dateTimeString)
  let hours = date.getHours()
  let mins = date.getMinutes()

  const isMorning = hours < 12

  hours = String(hours % 12 || 12).padStart(2, '0')
  mins = String(mins).padStart(2, '0')

  return `${hours}:${mins} ${isMorning ? 'AM' : 'PM'}`
}

export const getTimeString = (dateTimestring) => {
  return dateTimestring.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}
export const getDateString = (dateTimeString) => {
  return dateTimeString.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}
