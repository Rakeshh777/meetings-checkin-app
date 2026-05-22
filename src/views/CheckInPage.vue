<template>
  <div class="checkIn-container">
    <header class="checkIn-header">
      <span class="material-symbols-outlined back-arrow" @click="routeToHomeHandler">
        arrow_back
      </span>
    </header>
    <div class="checkIn-body">
      <p class="meetingRoom">{{ latestMeeting.summary }}</p>
      <p class="reserved">{{ 'Reserve Meeting' }}</p>
      <p class="duration">{{ meetingDuration }}</p>
      <button class="checkIn_button" @click="checkIn">Check-In</button>
      <!-- <p class="remaining_time">room releases in {{ '10:23...' }}</p> -->
      <button class="cancel_button" @click="removeMeetingHandler">Cancel Event</button>
    </div>
  </div>
</template>

<script>
import { useMeetingsStore } from '@/stores/meetings'
import { formattedTime } from '@/utils/helpers'
import { useTimerStore } from '@/stores/timer'

export default {
  setup() {
    const meetingStore = useMeetingsStore()
    const timerStore = useTimerStore()

    return { meetingStore, timerStore }
  },
  computed: {
    latestMeeting() {
      return this.meetingStore.meetingsList[0]
    },
    meetingDuration() {
      return formattedTime(this.latestMeeting.start) + ' - ' + formattedTime(this.latestMeeting.end)
    },
  },
  methods: {
    routeToHomeHandler() {
      this.$router.push('/')
    },
    async checkIn() {
      const { roomID, id } = this.latestMeeting
      await this.meetingStore.setMeetingStatus(roomID, id)
      this.timerStore.updateCheckingTimer()
      this.$router.push('/')
    },
    removeMeetingHandler() {
      this.timerStore.stopTimer()
      this.timerStore.resetTimer()
      this.meetingStore.removeMeeting(this.latestMeeting.roomID, this.latestMeeting.id)
      this.$router.push('/')
    },
  },
}
</script>

<style lang="scss" scoped>
.checkIn-container {
  background-color: rgb(0, 0, 0);
  color: white;
  height: 100vh;
}
.checkIn-header {
  display: flex;
  align-items: center;
  padding: 24px;
  // background-color: #304e9d;

  span {
    cursor: pointer;
  }
}

.back-arrow {
  font-size: 56px;
}
.checkIn-body {
  margin: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  font-weight: bold;
  gap: 8px;
  height: calc(100vh - 180px);

  .meetingRoom,
  .duration {
    font-size: 24px;
  }

  .reserved {
    font-size: 64px;
  }

  .checkIn_button {
    margin-top: 32px;
    height: 140px;
    width: 500px;
    font-size: 48px;
    font-weight: 500;
    background-color: #0a6cff;
    color: white;
    border-radius: 16px;
    cursor: pointer;
    border: none;
  }

  .checkIn_button:hover {
    background-color: #002eff;
    opacity: 0.9;
  }

  .remaining_time {
    color: #3379c1;
    font-size: 20px;
  }

  .cancel_button {
    margin-top: 32px;
    border: 2px solid white;
    border-radius: 5px;
    color: white;
    font-size: 20px;
    font-weight: bold;
    padding: 16px 24px;
    // height: 48px;
    // width: 125px;
    background-color: inherit;
    cursor: pointer;
  }

  .cancel_button:hover {
    opacity: 0.8;
  }
}
</style>
