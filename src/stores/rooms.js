import { defineStore } from 'pinia'
import { getAllRooms } from '@/utils/apis'

export const useRoomsStore = defineStore('rooms', {
  state: () => ({
    allRooms: [],
  }),
  getters: {},
  actions: {
    async fetchAllRooms() {
      try {
        this.allRooms = await getAllRooms()
      } catch (error) {
        throw new Error(error)
      }
    },
  },
})
