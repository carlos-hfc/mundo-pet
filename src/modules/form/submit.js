import dayjs from "dayjs"

import { createSchedule } from "../../services/create-schedule"

import { formatPhone } from "../../utils/format-phone"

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
  } catch (error) {
    console.log("submit", error)
  }
}
