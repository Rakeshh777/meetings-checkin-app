import { ref, onBeforeUnmount } from 'vue'

export const useCurrentTime = () => {
  const currentTime = ref(new Date())
  let updateTimeInterval = null

  const updateCurrentTime = () => {
    currentTime.value = new Date()
  }

  updateTimeInterval = setInterval(updateCurrentTime, 1000)

  const stopClockTimeInterval = () => {
    if (updateTimeInterval) {
      clearInterval(updateTimeInterval)
      updateTimeInterval = null
    }
  }

  onBeforeUnmount(() => {
    stopClockTimeInterval()
  })

  return {
    currentTime,
    stopClockTimeInterval,
  }
}
