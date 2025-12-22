import dayjs from "dayjs"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date-schedule")

const date = document.getElementById("date")

const today = dayjs(new Date()).format("YYYY-MM-DD")

selectedDate.value = today
selectedDate.min = today

date.value = today

form.onsubmit = event => {
  event.preventDefault()
}
