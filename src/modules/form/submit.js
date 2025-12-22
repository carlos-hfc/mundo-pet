import dayjs from "dayjs"

import { scheduleDays } from "../schedules/load"
import { createSchedule } from "../../services/create-schedule"
import { listSchedulesByDay } from "../../services/list-schedules-by-day"
import { formatPhone } from "../../utils/format-phone"
import { hoursLoad } from "./hours-load"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date-schedule")

const guardianName = document.getElementById("guardian-name")
const petName = document.getElementById("pet-name")
const phone = document.getElementById("phone")
const service = document.getElementById("service")
const date = document.getElementById("date")
const hour = document.getElementById("hour")

const today = dayjs(new Date()).format("YYYY-MM-DD")

selectedDate.value = today
selectedDate.min = today

date.value = today

phone.oninput = () => {
  let value = phone.value.replace(/\D+/g, "")

  phone.maxLength = 15

  phone.value = formatPhone(value)
}

date.oninput = async () => {
  const dailySchedules = await listSchedulesByDay({ date: date.value })

  hoursLoad({ date: date.value, dailySchedules })
}

form.onsubmit = async event => {
  event.preventDefault()

  try {
    const payload = {
      id: new Date().getTime().toString(),
      guardianName: guardianName.value.trim(),
      petName: petName.value.trim(),
      phone: phone.value.trim(),
      service: service.value.trim(),
      date: date.value,
      hour: hour.value
    }

    if (Object.values(payload).some(item => !item)) {
      return alert("Preencha todos os campos.")
    }

    await createSchedule(payload)

    await scheduleDays()

    guardianName.value = ""
    petName.value = ""
    phone.value = ""
    service.value = ""
    date.value = ""
    hour.value = ""

    date.value = today
  } catch (error) {
    console.log("submit", error)
  }
}
