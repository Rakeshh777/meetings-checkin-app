<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <span class="material-symbols-outlined close-modal-btn" @click="closeModal"> close </span>
      <div class="step-1" v-if="step === 1">
        <h1>Login</h1>
        <input type="text" placeholder="Username" v-model="userName" />
        <input
          type="password"
          placeholder="Password"
          v-model="password"
          @keydown.enter="loginHandler"
        />
        <button @click="loginHandler">Submit</button>
      </div>
      <div class="step-2" v-if="step === 2">
        <h1>Select Meeting Room</h1>
        <div class="meeting-room-list">
          <span
            v-for="room in allMeetingRooms"
            :key="room.name"
            @click="setMeetingRoomHandler(room.name)"
          >
            {{ room.name }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useMeetingsStore } from '@/stores/meetings'
import { useRoomsStore } from '@/stores/rooms'

export default {
  props: {
    closeModal: {
      type: Function,
      default: () => {},
    },
    hideSettingsIcon: {
      type: Function,
      default: () => {},
    },
  },
  setup() {
    const roomsStore = useRoomsStore()
    const meetingStore = useMeetingsStore()
    return { allMeetingRooms: roomsStore.allRooms, meetingStore }
  },
  data() {
    return {
      userName: '',
      password: '',
      step: 1,
      validUsername: import.meta.env.VITE_ADMIN_USERNAME,
      validUserPass: import.meta.env.VITE_ADMIN_PASS,
    }
  },
  computed: {},
  methods: {
    loginHandler() {
      if (this.userName === this.validUsername && this.password === this.validUserPass) {
        this.step = 2
        return true
      } else return false
    },
    setMeetingRoomHandler(roomName) {
      this.meetingStore.setCurrentRoomName(roomName)
      localStorage.setItem('meetingRoom', roomName)
      this.closeModal()
      this.hideSettingsIcon()
    },
  },
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  width: 80%;
  max-width: 550px;
  max-height: 450px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  position: relative;
}

.close-modal-btn {
  text-align: right;
  cursor: pointer;
}
.close-modal-btn:hover {
  color: red;
}

.step-1,
.step-2 {
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
}

.step-1 > input {
  height: 40px;
  width: 300px;
  border-radius: 10px;
  border: 1px solid black;
  padding: 10px;
}

.step-1 > input:focus-visible {
  outline: none;
}

.step-1 > button {
  width: 150px;
  height: 35px;
  background-color: #0a6cff;
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 16px;
  color: white;
  cursor: pointer;
  letter-spacing: 1px;
}

.meeting-room-list {
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  width: 55%;
  max-height: 265px;
}

.meeting-room-list > span {
  padding: 5px;
  cursor: pointer;
  letter-spacing: 0.5px;
  text-align: center;
  font-size: 17.5px;
}

.meeting-room-list > span:hover {
  background-color: #0a6cff;
  color: white;
  font-weight: 500;
  border-radius: 5px;
}
</style>
