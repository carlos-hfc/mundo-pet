import { api } from "./api"

export async function createSchedule({ id, guardianName, petName, phone, service, date, hour }) {
  try {
    await fetch(`${api.baseURL}/schedules`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id, guardianName, petName, phone, service, date, hour })
    })
  } catch (error) {
    console.log("create-schedule", error)
  }
}