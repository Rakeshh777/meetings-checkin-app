<template>
  <div class="clock_container">
    <div class="clock_time">{{ time }}</div>
    <div class="clock_date">{{ date }}</div>
  </div>
</template>

<script>
import { getTimeString, getDateString } from '@/utils/helpers'
export default {
  props: {
    currentTime: {
      type: Object,
      default: () => {},
    },
    stopInterval: {
      type: Function,
      default: () => {},
    },
  },
  beforeUnmount() {
    this.stopInterval()
  },
  computed: {
    time() {
      return getTimeString(this.currentTime)
    },
    date() {
      return getDateString(this.currentTime)
    },
  },
}
</script>

<style scoped>
.clock_container {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* min-height: 30%; */
}

.clock_time {
  font-size: 96px;
  line-height: 96px;
}

.clock_date {
  font-size: 24px;
  line-height: 48px;
  font-weight: 500;
}
</style>
