package com.unilavras.diariotreinos.dto.exercicio;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

public record ExercicioRequest(
        @Schema(example = "Supino Inclinado com Halter")
        @NotBlank(message = "O nome do exercício é obrigatório.")
        @Size(max = 120, message = "O nome do exercício deve ter no máximo 120 caracteres.")
        String nome,

        @Schema(example = "4")
        @NotNull(message = "O número de séries é obrigatório.")
        @Min(value = 1, message = "Informe ao menos 1 série.")
        @Max(value = 50, message = "Número máximo de 50 séries.")
        Integer series,

        @Schema(example = "10")
        @NotNull(message = "O número de repetições é obrigatório.")
        @Min(value = 1, message = "Informe ao menos 1 repetição.")
        @Max(value = 500, message = "Número máximo de 500 repetições.")
        Integer repeticoes,

        @Schema(example = "26.0")
        @NotNull(message = "A carga em kg é obrigatória.")
        @DecimalMin(value = "0.0", message = "A carga não pode ser negativa.")
        Double cargaKg,

        @Schema(example = "Execução controlada, última série até a falha.")
        @Size(max = 500, message = "As observações devem ter no máximo 500 caracteres.")
        String observacoes
) {
}
