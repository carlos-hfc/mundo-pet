import { api } from "./api"

export async function listSchedulesByDay({ date }) {
  try {
    const response = await fetch(`${api.baseURL}/schedules?date=${date}`)

    const data = await response.json()

    return data
  } catch (error) {
    console.log("list schedules", error)
  }
}