import { defineStore } from 'pinia'
import { useMeetingsStore } from './meetings'

export const useTimerStore = defineStore('timer', {
  state: () => ({
    meetingCheckInMins: 10, /// 0.167 * 60 ---- ideially 10 , for 10 sec its 0.167
    isCheckInTimerOn: false,
    interval: null,
  }),

  actions: {
    startTimer(roomId, eventId) {
      this.isCheckInTimerOn = true
      this.interval = setInterval(() => {
        this.meetingCheckInMins--
        if (this.meetingCheckInMins <= 0) {
          const meetingStore = useMeetingsStore()
          this.stopTimer()
          if (roomId && eventId && meetingStore.currentMeetingStatus !== 'occupied')
            meetingStore.removeMeeting(roomId, eventId)
          this.resetTimer()
        }
      }, 60 * 1000) // here it should be 60 * 1000
    },

    stopTimer() {
      if (this.interval) {
        clearInterval(this.interval)
        this.interval = null
      }
      this.isCheckInTimerOn = false
    },

    updateCheckingTimer() {
      this.isCheckInTimerOn = false
    },

    resetTimer() {
      this.meetingCheckInMins = 10
    },

    updateMeetingCheckInMins(timeDiffInMins) {
      this.meetingCheckInMins = timeDiffInMins
    },
  },
})
