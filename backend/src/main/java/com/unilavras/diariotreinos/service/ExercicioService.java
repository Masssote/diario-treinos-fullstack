package com.unilavras.diariotreinos.service;

import com.unilavras.diariotreinos.dto.exercicio.EvolucaoCargaResponse;
import com.unilavras.diariotreinos.dto.exercicio.ExercicioRequest;
import com.unilavras.diariotreinos.dto.exercicio.ExercicioResponse;
import com.unilavras.diariotreinos.exception.ResourceNotFoundException;
import com.unilavras.diariotreinos.model.Exercicio;
import com.unilavras.diariotreinos.model.Treino;
import com.unilavras.diariotreinos.model.Usuario;
import com.unilavras.diariotreinos.repository.ExercicioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ExercicioService {

    private final ExercicioRepository exercicioRepository;
    private final TreinoService treinoService;
    private final AuthService authService;

    public ExercicioService(
            ExercicioRepository exercicioRepository,
            TreinoService treinoService,
            AuthService authService
    ) {
        this.exercicioRepository = exercicioRepository;
        this.treinoService = treinoService;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public List<ExercicioResponse> listarPorTreino(Long treinoId) {
        treinoService.buscarEntidadeDoUsuario(treinoId);
        return exercicioRepository.findByTreinoIdOrderByIdAsc(treinoId)
                .stream()
                .map(ExercicioResponse::fromEntity)
                .toList();
    }

    @Transactional
    public ExercicioResponse criar(Long treinoId, ExercicioRequest request) {
        Treino treino = treinoService.buscarEntidadeDoUsuario(treinoId);
        Exercicio exercicio = new Exercicio(
                request.nome().trim(),
                request.series(),
                request.repeticoes(),
                request.cargaKg(),
                request.observacoes() != null ? request.observacoes().trim() : null,
                treino
        );
        Exercicio salvo = exercicioRepository.save(exercicio);
        return ExercicioResponse.fromEntity(salvo);
    }

    @Transactional
    public ExercicioResponse atualizar(Long id, ExercicioRequest request) {
        Usuario usuario = authService.getAuthenticatedUser();
        Exercicio exercicio = exercicioRepository.findByIdAndTreinoUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Exercício não encontrado com ID: " + id));

        exercicio.setNome(request.nome().trim());
        exercicio.setSeries(request.series());
        exercicio.setRepeticoes(request.repeticoes());
        exercicio.setCargaKg(request.cargaKg());
        exercicio.setObservacoes(request.observacoes() != null ? request.observacoes().trim() : null);

        Exercicio atualizado = exercicioRepository.save(exercicio);
        return ExercicioResponse.fromEntity(atualizado);
    }

    @Transactional
    public void deletar(Long id) {
        Usuario usuario = authService.getAuthenticatedUser();
        Exercicio exercicio = exercicioRepository.findByIdAndTreinoUsuarioId(id, usuario.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Exercício não encontrado com ID: " + id));
        exercicioRepository.delete(exercicio);
    }

    @Transactional(readOnly = true)
    public List<String> listarNomesExercicios() {
        Usuario usuario = authService.getAuthenticatedUser();
        return exercicioRepository.findDistinctNomesByUsuarioId(usuario.getId());
    }

    @Transactional(readOnly = true)
    public List<EvolucaoCargaResponse> buscarEvolucaoCarga(String nome) {
        Usuario usuario = authService.getAuthenticatedUser();
        return exercicioRepository.findEvolucaoByUsuarioAndNome(usuario.getId(), nome.trim())
                .stream()
                .map(EvolucaoCargaResponse::fromEntity)
                .toList();
    }
}
