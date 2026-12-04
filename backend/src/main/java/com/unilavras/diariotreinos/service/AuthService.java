package com.unilavras.diariotreinos.service;

import com.unilavras.diariotreinos.dto.auth.AuthResponse;
import com.unilavras.diariotreinos.dto.auth.LoginRequest;
import com.unilavras.diariotreinos.dto.auth.RegisterRequest;
import com.unilavras.diariotreinos.exception.BusinessException;
import com.unilavras.diariotreinos.model.Usuario;
import com.unilavras.diariotreinos.repository.UsuarioRepository;
import com.unilavras.diariotreinos.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();

        if (usuarioRepository.existsByEmail(normalizedEmail)) {
            throw new BusinessException("Já existe um usuário cadastrado com este e-mail.");
        }

        Usuario novoUsuario = new Usuario(
                request.nome().trim(),
                normalizedEmail,
                passwordEncoder.encode(request.senha())
        );

        Usuario salvo = usuarioRepository.save(novoUsuario);
        String token = jwtService.generateToken(salvo.getEmail(), salvo.getId(), salvo.getNome());

        return new AuthResponse(token, salvo.getId(), salvo.getNome(), salvo.getEmail());
    }

    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, request.senha())
        );

        Usuario usuario = usuarioRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new BusinessException("Usuário não encontrado."));

        String token = jwtService.generateToken(usuario.getEmail(), usuario.getId(), usuario.getNome());
        return new AuthResponse(token, usuario.getId(), usuario.getNome(), usuario.getEmail());
    }

    public Usuario getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new BusinessException("Usuário autenticado não encontrado."));
    }
}
