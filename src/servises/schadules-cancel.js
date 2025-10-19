
import { apiConfig } from "./api-config.js";

export async function scheduleCancel({ id }) {
    try {
        const response = await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error(`Falha na API: ${response.status} ${response.statusText}`);
        }
        
        alert("Agendamento cancelado com sucesso!");
        return true; 
    } catch (error) {
        console.error("Erro ao cancelar agendamento:", error);
        alert("Erro ao tentar cancelar o agendamento. Verifique o console para detalhes.");
        return false; 
    }
}