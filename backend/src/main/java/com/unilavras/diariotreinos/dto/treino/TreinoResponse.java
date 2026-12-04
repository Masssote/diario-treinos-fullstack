package com.unilavras.diariotreinos.dto.treino;

import com.unilavras.diariotreinos.dto.exercicio.ExercicioResponse;
import com.unilavras.diariotreinos.model.Treino;
import java.time.LocalDate;
import java.util.List;

public record TreinoResponse(
        Long id,
        String titulo,
        LocalDate dataTreino,
        String grupoMuscular,
        String observacoes,
        Integer totalExercicios,
        Double volumeTotal,
        List<ExercicioResponse> exercicios
) {
    public static TreinoResponse fromEntity(Treino treino, boolean incluirExercicios) {
        List<ExercicioResponse> listaExercicios = incluirExercicios
                ? treino.getExercicios().stream().map(ExercicioResponse::fromEntity).toList()
                : List.of();

        double volume = treino.getExercicios().stream()
                .mapToDouble(e -> e.calcularVolumeTotal())
                .sum();

        return new TreinoResponse(
                treino.getId(),
                treino.getTitulo(),
                treino.getDataTreino(),
                treino.getGrupoMuscular(),
                treino.getObservacoes(),
                treino.getExercicios().size(),
                volume,
                listaExercicios
        );
    }
}
