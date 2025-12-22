import dayjs from "dayjs"

import { openingHours } from "../../utils/opening-hours"

const hours = document.getElementById("hours")

export function hoursLoad({ date }) {
  hours.replaceChildren()
  
  const opening = openingHours.map(hour => {
    const [scheduleHour] = hour.split(":")

    const isHourPast = dayjs(date).add(scheduleHour, "hour").isBefore(dayjs())

    return {
      hour,
      available: !isHourPast
    }
  })

  opening.forEach(({ available, hour }) => {
    if (available) {
      const option = document.createElement("option")

      option.value = hour

      hours.append(option)
    }
  })
}