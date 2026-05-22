<template>
  <div class="meeting_list">
    <!-- <h3>Today</h3> -->
    <div class="meetings_container">
      <div v-if="!meetingsList.length">No Meetings</div>
      <div
        v-for="(meeting, index) in meetingsList"
        class="meeting"
        :key="meeting.id"
        @click="
          index === 0 && isCheckInTimerOn && meetingsStore.currentMeetingStatus !== 'occupied'
            ? checkInHandler(meeting.roomID, meeting.id)
            : null
        "
      >
        <span>
          <p class="meeting_name">{{ meeting.summary }}</p>
          <p class="meeting_duration">
            {{ formattedTime(meeting.start) + ' - ' + formattedTime(meeting.end) }}
          </p>
          <p
            v-if="index === 0 && isCheckInTimerOn"
            class="expireTime"
            :class="{ criticle: checkInCriticleTime }"
          >
            Expires in {{ meetingCheckInMins }}m
          </p>
        </span>
        <span v-if="index === 0 && showOnGoing" class="checkInButton"> Ongoing </span>
        <span v-else-if="index === 0 && isCheckInTimerOn" class="checkInButton">
          <!-- <div class="shimmer"></div> -->
          Tap to <br />Check-In
          <span class="material-symbols-outlined"> chevron_right </span>
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import { useMeetingsStore } from '@/stores/meetings'
import { useTimerStore } from '@/stores/timer'
import { formattedTime } from '@/utils/helpers'
import { storeToRefs } from 'pinia'

export default {
  setup() {
    const meetingsStore = useMeetingsStore()
    const timerStore = useTimerStore()
    const { meetingCheckInMins, isCheckInTimerOn } = storeToRefs(timerStore)
    const { currentMeetingStatus, meetingsList } = storeToRefs(meetingsStore)
    return {
      meetingsStore,
      meetingCheckInMins,
      isCheckInTimerOn,
      currentMeetingStatus,
      meetingsList,
    }
  },
  data() {
    return {
      checkInCriticleTime: false,
    }
  },
  mounted() {},
  computed: {
    // meetingsList() {
    //   return this.meetingsStore.meetingsList
    // },
    showOnGoing() {
      return !this.isCheckInTimerOn && this.currentMeetingStatus === 'occupied'
    },
  },
  watch: {
    meetingCheckInMins(val) {
      if (val < 4) {
        this.checkInCriticleTime = true
      }
    },
  },
  methods: {
    formattedTime,
    checkInHandler() {
      this.$router.push('check-in')
    },
  },
}
</script>

<style lang="scss" scoped>
.meeting_list {
  padding: 8px;
  height: 100%;
  overflow: hidden;
}

.meetings_container {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  // gap: 3px;
  height: 100%;
  overflow-y: scroll;
  padding: 20px;
  margin-top: 24px;
  // justify-content: center;
  align-items: center;
}

.meeting {
  padding: 16px 24px;
  border-left: 1px solid rgba(0, 0, 0, 0.2);
  border-right: 1px solid rgba(0, 0, 0, 0.2);
  border-top: 1px solid rgba(0, 0, 0, 0.2);
  // border-radius: 3px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  // border: 1px solid rgba(0, 0, 0, 0.1);
  //   box-shadow: 0px 2px 3px grey;
  &:first-child {
    background: #0a6cff;
    border-radius: 8px !important;
    cursor: pointer;
    // scale: 1.06;
    width: 108%;
    color: white;
    padding: 24px 24px;
    box-shadow: 0px 2px 3px 0px rgba(0, 0, 0, 0.2);
    border: none;
    // box-shadow: 0px 2px 3px grey;
    position: relative;

    &:hover {
      opacity: 0.9;
    }
    .meeting_name {
      font-weight: 600;
    }
  }
  &:nth-child(2) {
    margin-top: -1px;
  }

  &:last-child {
    border-bottom: 1px solid rgba(0, 0, 0, 0.2);
    // box-shadow: 0px 2px 3px 0px rgba(0, 0, 0, 0.2);
    border-radius: 0 0 8px 8px;
  }
}
.meeting a {
  text-decoration: none;
  color: inherit;
}

.checkInButton {
  display: flex;
  // align-items: center;
  text-align: left;
  font-size: 16px;
  font-weight: 600;
  position: relative;
  overflow: hidden;

  span {
    margin-top: -4px;
    margin-left: -16px;
    font-size: 32px;
  }
}

.shimmer {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 25%,
    rgba(255, 255, 255, 0.3) 50%,
    rgba(255, 255, 255, 0) 75%
  );
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

// @keyframes shimmer {
//   100% {
//     transform: translateX(100%);
//   }
// }
.meeting_name {
  font-weight: 500;
  font-size: 20px;
}

.meeting_duration {
  font-size: 16px;
  font-weight: 400;
  letter-spacing: 1px;
}

.expireTime {
  margin-top: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #d0ebdc;

  &.criticle {
    color: #fbd2ce;
  }
}

@keyframes expand {
  from {
    scale: 1;
  }
  to {
    scale: 1.075;
  }
}
</style>
