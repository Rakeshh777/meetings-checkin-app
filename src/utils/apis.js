const apiEndpoint = import.meta.env.VITE_API_URL

export const getAllRooms = async () => {
  try {
    const response = await fetch(`${apiEndpoint}/get-all-rooms`, {
      method: 'GET',
    })
    return await response.json()
  } catch (error) {
    throw new Error(error)
  }
}

export const getAllMeetings = async (roomId) => {
  try {
    const response = await fetch(`${apiEndpoint}/get-room-events?roomID=${roomId}`, {
      method: 'GET',
    })
    return await response.json()
  } catch (error) {
    throw new Error(error)
  }
}

export const updateMeetingStatus = async (roomId, eventId) => {
  try {
    const response = await fetch(`${apiEndpoint}/check-in`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        roomId,
        eventId,
      }),
    })
    return await response.json()
  } catch (error) {
    throw new Error(error)
  }
}

export const removeMeeting = async (roomId, eventId) => {
  try {
    const response = await fetch(`${apiEndpoint}/remove-room`, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        roomId,
        eventId,
      }),
    })
    return await response.json()
  } catch (error) {
    throw new Error(error)
  }
}
