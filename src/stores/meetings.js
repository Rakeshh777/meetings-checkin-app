import { defineStore } from 'pinia'
import { getAllMeetings, removeMeeting, updateMeetingStatus } from '@/utils/apis'
import { useRoomsStore } from './rooms'
// import { useTimerStore } from './timer'

export const useMeetingsStore = defineStore('meetings', {
  state: () => ({
    currentMeetingRoomName: localStorage.getItem('meetingRoom') || '',
    meetingsList: [],
    currentMeetingStatus: '',
    removeMeetingInProgress: false,
  }),
  getters: {
    currentRoomId: ({ currentMeetingRoomName }) => {
      const { allRooms } = useRoomsStore()
      return allRooms.find((room) => room.name === currentMeetingRoomName)?.id
    },
    currentMeetingEventId: ({ meetingsList }) => {
      return meetingsList && meetingsList[0]?.id
    },
  },
  actions: {
    setCurrentRoomName(roomName) {
      this.currentMeetingRoomName = roomName
    },
    async fetchMeetings(roomId) {
      try {
        this.meetingsList = await getAllMeetings(roomId)
        this.currentMeetingStatus = this.meetingsList[0]?.checkInStatus || 'open'
      } catch (error) {
        throw new Error(error)
      }
    },
    async setMeetingStatus(roomId, eventId) {
      try {
        const { status } = await updateMeetingStatus(roomId, eventId)
        this.currentMeetingStatus = status
      } catch (error) {
        throw new Error(error)
      }
    },
    async removeMeeting(roomID, eventId) {
      this.removeMeetingInProgress = true
      try {
        await removeMeeting(roomID, eventId)
        this.meetingsList.shift()
        // setTimeout(() => {
        //   this.fetchMeetings(this.currentRoomId)
        // }, 500)
      } catch (error) {
        throw new Error(error)
      }
      this.removeMeetingInProgress = false
    },
  },
})
