import { scheduleDays } from "../schedules/load"

const selectedDate = document.getElementById("date-schedule")

selectedDate.onchange = () => {
  scheduleDays()
}