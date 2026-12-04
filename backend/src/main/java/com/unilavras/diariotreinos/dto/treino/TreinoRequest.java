package com.unilavras.diariotreinos.dto.treino;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record TreinoRequest(
        @Schema(example = "Treino A - Peito e Tríceps")
        @NotBlank(message = "O título do treino é obrigatório.")
        @Size(max = 120, message = "O título deve ter no máximo 120 caracteres.")
        String titulo,

        @Schema(example = "2026-11-30")
        @NotNull(message = "A data do treino é obrigatória.")
        LocalDate dataTreino,

        @Schema(example = "Peito e Tríceps")
        @NotBlank(message = "O grupo muscular é obrigatório.")
        @Size(max = 80, message = "O grupo muscular deve ter no máximo 80 caracteres.")
        String grupoMuscular,

        @Schema(example = "Foco em progressão de carga com 90s de descanso.")
        @Size(max = 500, message = "As observações devem ter no máximo 500 caracteres.")
        String observacoes
) {
}
