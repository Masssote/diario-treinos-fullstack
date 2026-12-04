package com.unilavras.diariotreinos.dto.exercicio;

import com.unilavras.diariotreinos.model.Exercicio;

public record ExercicioResponse(
        Long id,
        Long treinoId,
        String nome,
        Integer series,
        Integer repeticoes,
        Double cargaKg,
        Double volumeTotal,
        String observacoes
) {
    public static ExercicioResponse fromEntity(Exercicio exercicio) {
        return new ExercicioResponse(
                exercicio.getId(),
                exercicio.getTreino().getId(),
                exercicio.getNome(),
                exercicio.getSeries(),
                exercicio.getRepeticoes(),
                exercicio.getCargaKg(),
                exercicio.calcularVolumeTotal(),
                exercicio.getObservacoes()
        );
    }
}
