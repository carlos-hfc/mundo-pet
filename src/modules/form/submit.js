import dayjs from "dayjs"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date-schedule")

const today = dayjs(new Date()).format("YYYY-MM-DD")

selectedDate.value = today
selectedDate.min = today

form.onsubmit = event => {
  event.preventDefault()
}
