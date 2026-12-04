package com.unilavras.diariotreinos.dto.exercicio;

import com.unilavras.diariotreinos.model.Exercicio;
import java.time.LocalDate;

public record EvolucaoCargaResponse(
        Long exercicioId,
        Long treinoId,
        String treinoTitulo,
        LocalDate dataTreino,
        String nomeExercicio,
        Double cargaKg,
        Integer series,
        Integer repeticoes,
        Double volumeTotal
) {
    public static EvolucaoCargaResponse fromEntity(Exercicio exercicio) {
        return new EvolucaoCargaResponse(
                exercicio.getId(),
                exercicio.getTreino().getId(),
                exercicio.getTreino().getTitulo(),
                exercicio.getTreino().getDataTreino(),
                exercicio.getNome(),
                exercicio.getCargaKg(),
                exercicio.getSeries(),
                exercicio.getRepeticoes(),
                exercicio.calcularVolumeTotal()
        );
    }
}
