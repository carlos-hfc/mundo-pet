import { scheduleDays } from "./load"
import { cancelSchedule } from "../../services/cancel-schedule"

const periods = document.querySelectorAll(".period")

periods.forEach(period => {
  period.addEventListener("click", async event => {
    if (event.target.classList.contains("cancel-schedule")) {
      const item = event.target.closest("li")
      const { id } = item.dataset

      if (id) {
        const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")

        if (isConfirm) {
          await cancelSchedule({ id })
          await scheduleDays()
        }
      }
    }
  })
})