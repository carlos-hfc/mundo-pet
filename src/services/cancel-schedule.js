import { api } from "./api"

export async function cancelSchedule({ id }) {
  try {
    await fetch(`${api.baseURL}/schedules/${id}`, {
      method: "DELETE"
    })

    alert("Agendamento cancelado com sucesso!")
  } catch (error) {
    console.log("cancel-schedule", error)
  }
}