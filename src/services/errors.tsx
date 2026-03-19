import { HTTPError } from "ky";

export async function getApiErrorMessage(error: unknown): Promise<string> {
  if (error instanceof HTTPError) {
    try {
      const data = await error.response.clone().json<{
        detail?: string;
        non_field_errors?: string[];
        [key: string]: unknown;
      }>();

      if (typeof data.detail === "string") return data.detail;

      if (Array.isArray(data.non_field_errors) && data.non_field_errors.length > 0) {
        return data.non_field_errors[0];
      }

      const firstKey = Object.keys(data).find((key) => Array.isArray((data as Record<string, unknown>)[key]));
      if (firstKey) {
        const value = (data as Record<string, unknown>)[firstKey];
        if (Array.isArray(value) && value.length > 0) {
          return String(value[0]);
        }
      }
    } catch {
      return "Erro ao processar a resposta da API.";
    }

    return `Erro HTTP ${error.response.status}`;
  }

  return "Ocorreu um erro inesperado.";
}

export default getApiErrorMessage;