import { listSchedulesByDay } from "../../services/list-schedules-by-day"

import { hoursLoad } from "../form/hours-load"
import { renderSchedules } from "./render-schedules"

const selectedDate = document.getElementById("date-schedule")

export async function scheduleDays() {
  const date = selectedDate.value

  const dailySchedules = await listSchedulesByDay({ date })

  renderSchedules({ dailySchedules })

  hoursLoad({ date, dailySchedules })
}