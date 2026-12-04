package com.unilavras.diariotreinos.controller;

import com.unilavras.diariotreinos.config.OpenApiConfig;
import com.unilavras.diariotreinos.dto.exercicio.EvolucaoCargaResponse;
import com.unilavras.diariotreinos.dto.exercicio.ExercicioRequest;
import com.unilavras.diariotreinos.dto.exercicio.ExercicioResponse;
import com.unilavras.diariotreinos.service.ExercicioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Exercícios e Evolução", description = "Exercícios de cada treino e histórico de carga usado no gráfico de evolução")
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
public class ExercicioController {

    private final ExercicioService exercicioService;

    public ExercicioController(ExercicioService exercicioService) {
        this.exercicioService = exercicioService;
    }

    @GetMapping("/api/treinos/{treinoId}/exercicios")
    @Operation(summary = "Listar exercícios de um treino", description = "Retorna todos os exercícios registrados em um treino específico.")
    @ApiResponse(responseCode = "200", description = "Exercícios listados com sucesso")
    public ResponseEntity<List<ExercicioResponse>> listarPorTreino(@PathVariable Long treinoId) {
        return ResponseEntity.ok(exercicioService.listarPorTreino(treinoId));
    }

    @PostMapping("/api/treinos/{treinoId}/exercicios")
    @Operation(summary = "Adicionar exercício ao treino", description = "Cadastra um novo exercício vinculado ao treino informado.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Exercício adicionado com sucesso"),
            @ApiResponse(responseCode = "400", description = "Dados inválidos"),
            @ApiResponse(responseCode = "404", description = "Treino não encontrado")
    })
    public ResponseEntity<ExercicioResponse> criar(
            @PathVariable Long treinoId,
            @Valid @RequestBody ExercicioRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(exercicioService.criar(treinoId, request));
    }

    @PutMapping("/api/exercicios/{id}")
    @Operation(summary = "Atualizar exercício", description = "Atualiza nome, séries, repetições, carga ou observações de um exercício.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Exercício atualizado com sucesso"),
            @ApiResponse(responseCode = "404", description = "Exercício não encontrado")
    })
    public ResponseEntity<ExercicioResponse> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody ExercicioRequest request
    ) {
        return ResponseEntity.ok(exercicioService.atualizar(id, request));
    }

    @DeleteMapping("/api/exercicios/{id}")
    @Operation(summary = "Excluir exercício", description = "Remove um exercício do treino.")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Exercício removido com sucesso"),
            @ApiResponse(responseCode = "404", description = "Exercício não encontrado")
    })
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        exercicioService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/api/exercicios/nomes")
    @Operation(summary = "Listar nomes distintos de exercícios", description = "Retorna os nomes de exercícios que o usuário já registrou, sem repetição.")
    @ApiResponse(responseCode = "200", description = "Lista de nomes retornada com sucesso")
    public ResponseEntity<List<String>> listarNomes() {
        return ResponseEntity.ok(exercicioService.listarNomesExercicios());
    }

    @GetMapping("/api/exercicios/evolucao")
    @Operation(summary = "Consultar evolução de carga", description = "Retorna, em ordem de data, a carga (kg) e o volume de cada vez que o exercício foi feito.")
    @ApiResponse(responseCode = "200", description = "Histórico de evolução retornado com sucesso")
    public ResponseEntity<List<EvolucaoCargaResponse>> evolucaoCarga(
            @Parameter(description = "Nome do exercício para acompanhar evolução", example = "Supino Inclinado com Halter")
            @RequestParam String nome
    ) {
        return ResponseEntity.ok(exercicioService.buscarEvolucaoCarga(nome));
    }
}
