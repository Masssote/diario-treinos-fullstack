package com.unilavras.diariotreinos.dto.auth;

public record AuthResponse(
        String token,
        Long id,
        String nome,
        String email
) {
}
