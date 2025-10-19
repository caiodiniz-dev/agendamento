import { schedulesDay } from "./load.js"
import { scheduleCancel } from "../../servises/schadules-cancel.js" 
const periodos = document.querySelectorAll(".period");

periodos.forEach((periodo) => {
    periodo.addEventListener("click", async (event) => {
        if (event.target.classList.contains("cancel-icon")) {
            const item = event.target.closest("li");
            const { id } = item.dataset;
            

            if (id) {
                const isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?");
                
                if (isConfirm) {
                    const isSuccess = await scheduleCancel({id}) 

                    if (isSuccess) {
                        schedulesDay() 
                    }
                }
            }
        }
    });
});