package com.unilavras.diariotreinos.controller;

import com.unilavras.diariotreinos.config.OpenApiConfig;
import com.unilavras.diariotreinos.dto.treino.TreinoRequest;
import com.unilavras.diariotreinos.dto.treino.TreinoResponse;
import com.unilavras.diariotreinos.service.TreinoService;
import io.swagger.v3.oas.annotations.Operation;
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
@RequestMapping("/api/treinos")
@Tag(name = "Treinos", description = "Criar, listar, editar e excluir os treinos do usuário logado")
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
public class TreinoController {

    private final TreinoService treinoService;

    public TreinoController(TreinoService treinoService) {
        this.treinoService = treinoService;
    }

    @GetMapping
    @Operation(summary = "Listar treinos", description = "Retorna os treinos do usuário logado, do mais recente para o mais antigo.")
    @ApiResponse(responseCode = "200", description = "Lista de treinos retornada com sucesso")
    public ResponseEntity<List<TreinoResponse>> listar() {
        return ResponseEntity.ok(treinoService.listarMeusTreinos());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar treino por ID", description = "Retorna o treino com todos os exercícios dele.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Treino encontrado"),
            @ApiResponse(responseCode = "404", description = "Treino não encontrado")
    })
    public ResponseEntity<TreinoResponse> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(treinoService.buscarPorId(id));
    }

    @PostMapping
    @Operation(summary = "Criar treino", description = "Cadastra um novo treino vinculado ao usuário autenticado.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Treino criado com sucesso"),
            @ApiResponse(responseCode = "400", description = "Dados de entrada inválidos")
    })
    public ResponseEntity<TreinoResponse> criar(@Valid @RequestBody TreinoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(treinoService.criar(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar treino", description = "Atualiza os dados de um treino existente do usuário autenticado.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Treino atualizado com sucesso"),
            @ApiResponse(responseCode = "404", description = "Treino não encontrado")
    })
    public ResponseEntity<TreinoResponse> atualizar(@PathVariable Long id, @Valid @RequestBody TreinoRequest request) {
        return ResponseEntity.ok(treinoService.atualizar(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Excluir treino", description = "Remove um treino e todos os exercícios associados a ele.")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Treino removido com sucesso"),
            @ApiResponse(responseCode = "404", description = "Treino não encontrado")
    })
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        treinoService.deletar(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/demo")
    @Operation(summary = "Gerar treinos de demonstração", description = "Cria 4 treinos de exemplo em semanas consecutivas para testar rapidamente o gráfico de evolução de carga.")
    @ApiResponse(responseCode = "201", description = "Dados de demonstração criados com sucesso")
    public ResponseEntity<List<TreinoResponse>> gerarDemonstracao() {
        return ResponseEntity.status(HttpStatus.CREATED).body(treinoService.gerarDadosDemonstracao());
    }
}
