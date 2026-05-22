<template>
  <div class="sections_container">
    <!-- Left sectin -->
    <div class="leftSection" :class="{ occupied: currentMeetingStatus === 'occupied' }">
      <span class="meeting_room_name">{{ meetingRoomName }}</span>
      <span class="meeting_room_status">{{ meetingRoomStatus }}</span>
      <img class="truecaller-logo" src="@/assets/truecaller-logo.png" />
    </div>
    <!-- Right section -->
    <div class="rightSection">
      <span
        v-if="showSettingsIcon"
        class="material-symbols-outlined settings-icon"
        @click="() => (showModal = true)"
      >
        settings
      </span>
      <config-modal
        v-if="showModal"
        :close-modal="closeModalHandler"
        :hide-settings-icon="hideSettingsIconHandler"
      />
      <!-- clock div -->
      <digital-clock :current-time="currentTime" :stop-interval="stopClockTimeInterval" />
      <!-- List of meeting today-tomorrow etc  -->
      <meetings-list ref="meetings" />
    </div>
  </div>
</template>

<script>
import DigitalClock from '@/components/DigitalClock.vue'
import { useRoomsStore } from '@/stores/rooms'
import { useMeetingsStore } from '@/stores/meetings'
import { storeToRefs } from 'pinia'
import ConfigModal from '@/components/configModal.vue'
import MeetingsList from '@/components/meetingsList.vue'
import { useCurrentTime } from '@/utils/useCurrentTime'
import { useTimerStore } from '@/stores/timer'

export default {
  setup() {
    const roomsStore = useRoomsStore()
    const meetingsStore = useMeetingsStore()
    const { currentRoomId, currentMeetingStatus, removeMeetingInProgress } =
      storeToRefs(meetingsStore)
    const { currentTime, stopClockTimeInterval } = useCurrentTime()
    const timerStore = useTimerStore()
    const { isCheckInTimerOn } = storeToRefs(timerStore)
    return {
      roomsStore,
      meetingsStore,
      currentRoomId,
      currentTime,
      stopClockTimeInterval,
      startTimer: timerStore.startTimer,
      isCheckInTimerOn,
      updateMeetingCheckInMins: timerStore.updateMeetingCheckInMins,
      currentMeetingStatus,
      removeMeetingInProgress,
    }
  },
  data() {
    return {
      hideSettingsIcon: false,
      showModal: false,
    }
  },
  components: { DigitalClock, ConfigModal, MeetingsList },
  async mounted() {
    await this.roomsStore.fetchAllRooms()
    //This is to fetch the meetings list in every 5 min
    setInterval(
      async () => {
        this.currentRoomId && (await this.meetingsStore.fetchMeetings(this.currentRoomId))
      },
      5 * 60 * 1000,
    )
  },
  watch: {
    async currentRoomId() {
      this.currentRoomId && (await this.meetingsStore.fetchMeetings(this.currentRoomId))
    },
    async currentTime() {
      const currentTime = this.currentTime.getTime()
      if (currentTime >= this.latestMeetingEndTime) {
        await this.meetingsStore.fetchMeetings(this.currentRoomId)
      } else if (currentTime >= this.latestMeetingStartTime) {
        this.currentMeetingStatus !== 'occupied' &&
          !this.isCheckInTimerOn &&
          !this.removeMeetingInProgress &&
          this.startTimer(this.latestMeeting.roomID, this.latestMeeting.id)
      }
    },
    // isCheckInTimerOn(val) {
    //   if (val) {
    //     const currentTime = this.currentTime.getTime()
    //     const latestMeetingStartTime = new Date(this.latestMeeting.start).getTime()
    //     this.updateMeetingCheckInMins(
    //       Math.ceil((currentTime - latestMeetingStartTime) / (1000 * 60)),
    //     )
    //   }
    // },
  },
  computed: {
    meetingRoomName() {
      return this.meetingsStore.currentMeetingRoomName
    },
    showSettingsIcon() {
      const meetingRoomAlreadyConfigured = localStorage.getItem('meetingRoom')
      if (this.hideSettingsIcon || meetingRoomAlreadyConfigured) return false
      return true
    },
    meetingRoomStatus() {
      return this.meetingsStore.currentMeetingStatus || 'open'
    },
    latestMeeting() {
      return this.meetingsStore.meetingsList[0] || {}
    },
    latestMeetingEndTime() {
      return new Date(this.latestMeeting?.end).getTime()
    },
    latestMeetingStartTime() {
      return new Date(this.latestMeeting?.start).getTime()
    },
  },
  methods: {
    closeModalHandler() {
      this.showModal = false
    },
    hideSettingsIconHandler() {
      this.hideSettingsIcon = true
    },
    updateMeetingStatusHandler(roomId, eventId) {
      this.meetingsStore.setMeetingStatus(roomId, eventId)
    },
  },
}
</script>

<style scoped>
.sections_container {
  display: flex;
  width: 100vw;
  height: 100vh;
}
.leftSection {
  color: white;
  width: 60%;
  height: 100%;
  padding: 40px;
  background-color: lightskyblue;
  /* background-image: url('@/assets/tc-cover-img.avif'); */
  /* background-image: url('@/assets/cover-5.jpg'); */
  background-image: url('@/assets/Open.png');
  background-size: cover;
  /* background-size: contain; */
  background-repeat: no-repeat;
  background-position: center;
  display: flex;
  flex-direction: column;
  position: relative;
}

.leftSection.occupied {
  background-image: url('@/assets/Occupied.png');
}

.truecaller-logo {
  width: 200px;
}

.meeting_room_name {
  font-size: 48px;
  align-self: flex-start;
}
.meeting_room_status {
  font-size: 136px;
  text-transform: capitalize;
  font-weight: 200;
  /* text-shadow: 3px 2px 5px grey; */
  margin: auto;
}

.logoref {
  position: absolute;
  background-color: orangered;
  width: 200px;
  height: 75px;
}

.rightSection {
  background-color: rgba(white, 0.4);
  display: flex;
  flex-direction: column;
  width: 40%;
  height: 100%;
  padding: 40px;
}

.settings-icon {
  text-align: right;
  cursor: pointer;
}

.heading_text {
  font-size: 25px;
  /* margin-top: 50px;
    margin-bottom: 10px; */
}
</style>
