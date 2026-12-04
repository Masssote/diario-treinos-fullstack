package com.unilavras.diariotreinos.service;

import com.unilavras.diariotreinos.dto.treino.TreinoRequest;
import com.unilavras.diariotreinos.dto.treino.TreinoResponse;
import com.unilavras.diariotreinos.exception.ResourceNotFoundException;
import com.unilavras.diariotreinos.model.Exercicio;
import com.unilavras.diariotreinos.model.Treino;
import com.unilavras.diariotreinos.model.Usuario;
import com.unilavras.diariotreinos.repository.TreinoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class TreinoService {

    private final TreinoRepository treinoRepository;
    private final AuthService authService;

    public TreinoService(TreinoRepository treinoRepository, AuthService authService) {
        this.treinoRepository = treinoRepository;
        this.authService = authService;
    }

    @Transactional(readOnly = true)
    public List<TreinoResponse> listarMeusTreinos() {
        Usuario usuario = authService.getAuthenticatedUser();
        return treinoRepository.findByUsuarioIdOrderByDataTreinoDescIdDesc(usuario.getId())
                .stream()
                .map(treino -> TreinoResponse.fromEntity(treino, false))
                .toList();
    }

    @Transactional(readOnly = true)
    public TreinoResponse buscarPorId(Long id) {
        Treino treino = buscarEntidadeDoUsuario(id);
        return TreinoResponse.fromEntity(treino, true);
    }

    @Transactional
    public TreinoResponse criar(TreinoRequest request) {
        Usuario usuario = authService.getAuthenticatedUser();
        Treino treino = new Treino(
                request.titulo().trim(),
                request.dataTreino(),
                request.grupoMuscular().trim(),
                request.observacoes() != null ? request.observacoes().trim() : null,
                usuario
        );
        Treino salvo = treinoRepository.save(treino);
        return TreinoResponse.fromEntity(salvo, true);
    }

    @Transactional
    public TreinoResponse atualizar(Long id, TreinoRequest request) {
        Treino treino = buscarEntidadeDoUsuario(id);
        treino.setTitulo(request.titulo().trim());
        treino.setDataTreino(request.dataTreino());
        treino.setGrupoMuscular(request.grupoMuscular().trim());
        treino.setObservacoes(request.observacoes() != null ? request.observacoes().trim() : null);

        Treino atualizado = treinoRepository.save(treino);
        return TreinoResponse.fromEntity(atualizado, true);
    }

    @Transactional
    public void deletar(Long id) {
        Treino treino = buscarEntidadeDoUsuario(id);
        treinoRepository.delete(treino);
    }

    @Transactional
    public List<TreinoResponse> gerarDadosDemonstracao() {
        Usuario usuario = authService.getAuthenticatedUser();
        LocalDate hoje = LocalDate.now();

        Treino t1 = new Treino("Treino A - Semana 1", hoje.minusDays(21), "Peito e Tríceps", "Início do ciclo de progressão.", usuario);
        t1.getExercicios().add(new Exercicio("Supino Inclinado com Halter", 4, 10, 20.0, "Boa amplitude", t1));
        t1.getExercicios().add(new Exercicio("Tríceps Corda", 3, 12, 25.0, "Foco na contração", t1));

        Treino t2 = new Treino("Treino A - Semana 2", hoje.minusDays(14), "Peito e Tríceps", "Aumento de carga no supino.", usuario);
        t2.getExercicios().add(new Exercicio("Supino Inclinado com Halter", 4, 10, 22.0, "Estável nas 4 séries", t2));
        t2.getExercicios().add(new Exercicio("Tríceps Corda", 3, 12, 27.5, "Cadência controlada", t2));

        Treino t3 = new Treino("Treino A - Semana 3", hoje.minusDays(7), "Peito e Tríceps", "Treino intenso, descanso de 2 min.", usuario);
        t3.getExercicios().add(new Exercicio("Supino Inclinado com Halter", 4, 9, 24.0, "Quase na falha na última", t3));
        t3.getExercicios().add(new Exercicio("Tríceps Corda", 4, 12, 30.0, "Série extra no final", t3));

        Treino t4 = new Treino("Treino A - Semana 4", hoje, "Peito e Tríceps", "Novo recorde pessoal!", usuario);
        t4.getExercicios().add(new Exercicio("Supino Inclinado com Halter", 4, 10, 26.0, "PR batido com boa técnica", t4));
        t4.getExercicios().add(new Exercicio("Tríceps Corda", 4, 12, 32.5, "Ótima evolução", t4));

        List<Treino> salvos = treinoRepository.saveAll(List.of(t1, t2, t3, t4));
        return salvos.stream().map(t -> TreinoResponse.fromEntity(t, true)).toList();
    }

    public Treino buscarEntidadeDoUsuario(Long treinoId) {
        Usuario usuario = authService.getAuthenticatedUser();
        return treinoRepository.findByIdAndUsuarioId(treinoId, usuario.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Treino não encontrado com ID: " + treinoId));
    }
}
