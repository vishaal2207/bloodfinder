package com.bloodfinder.bloodfinder.service;

import com.bloodfinder.bloodfinder.dto.LoginRequest;
import com.bloodfinder.bloodfinder.dto.RegisterRequest;
import com.bloodfinder.bloodfinder.entity.Role;
import com.bloodfinder.bloodfinder.entity.User;
import com.bloodfinder.bloodfinder.repository.UserRepository;
import com.bloodfinder.bloodfinder.security.JwtService;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public String register(RegisterRequest request) {

        if(userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already exists";
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(Role.USER);

        userRepository.save(user);

        return "User Registered Successfully";
    }

    public String login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail()).orElse(null);

        if (user == null) {
            return "User not found";
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return "Invalid Credentials";
        }

        return jwtService.generateToken(user.getEmail());
    }
}
