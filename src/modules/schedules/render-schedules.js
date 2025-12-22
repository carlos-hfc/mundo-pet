import dayjs from "dayjs"

const morning = document.getElementById("period-morning")
const afternoon = document.getElementById("period-afternoon")
const night = document.getElementById("period-night")

export async function renderSchedules({ dailySchedules }) {
  try {
    morning.replaceChildren()
    afternoon.replaceChildren()
    night.replaceChildren()

    dailySchedules.forEach(schedule => {
      const item = document.createElement("li")
      const time = document.createElement("span")
      const petName = document.createElement("strong")
      const guardianName = document.createElement("p")
      guardianName.classList.add("name")
      const service = document.createElement("p")
      service.classList.add("service")

      item.setAttribute("data-id", schedule.id)

      time.textContent = schedule.hour
      petName.textContent = schedule.petName
      guardianName.append(petName, `/ ${schedule.guardianName}`)
      service.textContent = schedule.service

      const cancelSchedule = document.createElement("p")
      cancelSchedule.classList.add("cancel-schedule")
      cancelSchedule.textContent = "Remover agendamento"

      item.append(time, guardianName, service, cancelSchedule)

      const [scheduleHour] = schedule.hour.split(":")
      const hour = dayjs(schedule.date).hour(Number(scheduleHour))

      if (hour.hour() <= 12) {
        morning.append(item)
      } else if (hour.hour() > 12 && hour.hour() <= 18) {
        afternoon.append(item)
      } else {
        night.append(item)
      }
    })
  } catch (error) {
    console.log("render schedules", error)
  }
}