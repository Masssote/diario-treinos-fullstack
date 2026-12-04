package com.unilavras.diariotreinos.repository;

import com.unilavras.diariotreinos.model.Exercicio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ExercicioRepository extends JpaRepository<Exercicio, Long> {

    List<Exercicio> findByTreinoIdOrderByIdAsc(Long treinoId);

    Optional<Exercicio> findByIdAndTreinoUsuarioId(Long id, Long usuarioId);

    @Query("""
            SELECT DISTINCT e.nome FROM Exercicio e
            WHERE e.treino.usuario.id = :usuarioId
            ORDER BY e.nome ASC
            """)
    List<String> findDistinctNomesByUsuarioId(@Param("usuarioId") Long usuarioId);

    @Query("""
            SELECT e FROM Exercicio e
            JOIN FETCH e.treino t
            WHERE t.usuario.id = :usuarioId
              AND LOWER(e.nome) = LOWER(:nome)
            ORDER BY t.dataTreino ASC, e.id ASC
            """)
    List<Exercicio> findEvolucaoByUsuarioAndNome(@Param("usuarioId") Long usuarioId, @Param("nome") String nome);
}
