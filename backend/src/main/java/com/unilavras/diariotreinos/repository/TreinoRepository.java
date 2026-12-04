package com.unilavras.diariotreinos.repository;

import com.unilavras.diariotreinos.model.Treino;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TreinoRepository extends JpaRepository<Treino, Long> {

    @EntityGraph(attributePaths = {"exercicios"})
    List<Treino> findByUsuarioIdOrderByDataTreinoDescIdDesc(Long usuarioId);

    @EntityGraph(attributePaths = {"exercicios"})
    Optional<Treino> findByIdAndUsuarioId(Long id, Long usuarioId);
}
