# xdJobed — Spring Boot Backend: One File Per Layer

---

## 1. ENTITY — `User.java`

```java
// entity/User.java
package com.xdjobbed.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 255)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;

    // Relationships declared here but mappings live in the other entity
    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Profile profile;
}
```

**What's happening:**

- `@Entity` + `@Table` → links this class to the `users` table
- `@GeneratedValue(UUID)` → Hibernate lets PostgreSQL generate the UUID (matches your `gen_random_uuid()`)
- `@CreationTimestamp` / `@UpdateTimestamp` → Hibernate auto-sets these, no service code needed
- `@OneToOne(mappedBy)` → User knows about Profile but Profile owns the FK — so `mappedBy` goes here
- Lombok `@Builder` → lets you do `User.builder().email("x").build()` cleanly in services

---

## 2. REPOSITORY — `UserRepository.java`

```java
// repository/UserRepository.java
package com.xdjobbed.repository;

import com.xdjobbed.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    // Spring Data JPA auto-generates the SQL from the method name
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}
```

**What's happening:**

- `JpaRepository<User, UUID>` → gives you `save()`, `findById()`, `findAll()`, `delete()` for free
- `findByEmail()` → Spring reads the method name and writes `SELECT * FROM users WHERE email = ?` automatically
- `existsByEmail()` → generates `SELECT COUNT(*) > 0` — useful in AuthService to check duplicates before registering
- No `@Autowired` needed anywhere — Spring injects this wherever you declare it

---

## 3. SECURITY — `JwtUtil.java`

```java
// security/JwtUtil.java
package com.xdjobbed.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.UUID;

@Component
public class JwtUtil {

    private final SecretKey secretKey;
    private final long expirationMs;

    // Reads values from application.yml → jwt.secret and jwt.expiration
    public JwtUtil(
        @Value("${jwt.secret}") String secret,
        @Value("${jwt.expiration}") long expirationMs
    ) {
        this.secretKey = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    // Called in AuthService after login — embeds userId as the JWT subject
    public String generateToken(UUID userId) {
        return Jwts.builder()
                .subject(userId.toString())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + expirationMs))
                .signWith(secretKey)
                .compact();
    }

    // Called in JwtAuthFilter on every request — returns userId or throws
    public UUID extractUserId(String token) {
        String subject = Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
        return UUID.fromString(subject);
    }

    public boolean isTokenValid(String token) {
        try {
            extractUserId(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
```

**What's happening:**

- `@Value("${jwt.secret}")` → reads directly from your `application.yml` — no hardcoding
- `generateToken()` → creates a signed JWT with the userId baked in as `subject`
- `extractUserId()` → parses and verifies the token in one call; throws if tampered or expired
- `isTokenValid()` → wraps extract in try/catch so `JwtAuthFilter` gets a clean boolean

---

## 4. SECURITY — `JwtAuthFilter.java`

```java
// security/JwtAuthFilter.java
package com.xdjobbed.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final UserDetailsServiceImpl userDetailsService;

    @Override
    protected void doFilterInternal(
        HttpServletRequest request,
        HttpServletResponse response,
        FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        // No token → skip (SecurityConfig will block if route needs auth)
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7); // strip "Bearer "

        if (jwtUtil.isTokenValid(token)) {
            UUID userId = jwtUtil.extractUserId(token);
            UserDetails userDetails = userDetailsService.loadUserById(userId);

            // Tell Spring Security "this request is authenticated"
            UsernamePasswordAuthenticationToken auth =
                new UsernamePasswordAuthenticationToken(
                    userDetails, null, userDetails.getAuthorities()
                );
            auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
            SecurityContextHolder.getContext().setAuthentication(auth);
        }

        filterChain.doFilter(request, response); // always continue the chain
    }
}
```

**What's happening:**

- `OncePerRequestFilter` → Spring guarantees this runs exactly once per HTTP request
- Reads the `Authorization: Bearer <token>` header, strips the prefix
- If valid: loads user, stamps `SecurityContext` → downstream code can call `SecurityContextHolder.getContext().getAuthentication()`
- If invalid/missing: just moves on — `SecurityConfig` decides whether to block the route

---

## 5. DTO — `RegisterRequest.java` + `AuthResponse.java`

```java
// dto/request/RegisterRequest.java
package com.xdjobbed.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Must be a valid email")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;
}
```

```java
// dto/response/AuthResponse.java
package com.xdjobbed.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class AuthResponse {
    private String token;
    private String tokenType;   // always "Bearer"
    private UUID userId;
    private String email;
    private String fullName;
}
```

**What's happening:**

- `@NotBlank`, `@Email`, `@Size` → validation annotations; Spring runs these when controller has `@Valid` on the param
- If validation fails, Spring throws `MethodArgumentNotValidException` → your `GlobalExceptionHandler` catches it
- `RegisterRequest` is what comes IN from the frontend body
- `AuthResponse` is what goes OUT — notice no `passwordHash` field; entities never leave the service layer

---

## 6. SERVICE — `AuthService.java`

```java
// service/AuthService.java
package com.xdjobbed.service;

import com.xdjobbed.dto.request.LoginRequest;
import com.xdjobbed.dto.request.RegisterRequest;
import com.xdjobbed.dto.response.AuthResponse;
import com.xdjobbed.entity.Profile;
import com.xdjobbed.entity.User;
import com.xdjobbed.exception.DuplicateResourceException;
import com.xdjobbed.exception.UnauthorizedException;
import com.xdjobbed.repository.ProfileRepository;
import com.xdjobbed.repository.UserRepository;
import com.xdjobbed.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // 1. Guard: email must be unique
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already registered");
        }

        // 2. Create User
        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .build();
        user = userRepository.save(user);

        // 3. Auto-create empty Profile row (1:1 with user)
        Profile profile = Profile.builder()
                .user(user)
                .fullName(request.getFullName())
                .build();
        profileRepository.save(profile);

        // 4. Issue JWT
        String token = jwtUtil.generateToken(user.getId());

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .email(user.getEmail())
                .fullName(request.getFullName())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        // 1. Find user or 401
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid credentials"));

        // 2. Check password against stored hash
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid credentials");
        }

        // 3. Issue JWT
        String token = jwtUtil.generateToken(user.getId());
        String fullName = user.getProfile() != null ? user.getProfile().getFullName() : "";

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .email(user.getEmail())
                .fullName(fullName)
                .build();
    }
}
```

**What's happening:**

- `@Transactional` on register → if profile save fails, user save rolls back too — atomic
- Never compare passwords in plain text: `passwordEncoder.matches()` handles BCrypt comparison
- Both wrong-email and wrong-password throw the same `"Invalid credentials"` — never tell attackers which one was wrong
- Service only talks to repositories and other services — zero HTTP/request knowledge

---

## 7. MAPPER — `JobMapper.java`

```java
// mapper/JobMapper.java
package com.xdjobbed.mapper;

import com.xdjobbed.dto.response.JobResponse;
import com.xdjobbed.entity.Job;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface JobMapper {

    // Maps Job entity → JobResponse DTO
    // "source" = field path on Job, "target" = field name on JobResponse
    @Mapping(source = "company.name", target = "companyName")
    @Mapping(source = "company.logoUrl", target = "companyLogo")
    @Mapping(source = "company.industry", target = "industry")
    JobResponse toResponse(Job job);

    // MapStruct auto-applies toResponse() to each element
    List<JobResponse> toResponseList(List<Job> jobs);
}
```

**What's happening:**

- `componentModel = "spring"` → MapStruct generates an impl class and registers it as a Spring bean
- `@Mapping(source, target)` → handles field name mismatches between entity and DTO (e.g., `company.name` → `companyName`)
- MapStruct generates all the boilerplate `getX / setX` code at compile time — zero reflection, very fast
- You inject `JobMapper` in your service like any other bean: `private final JobMapper jobMapper;`

---

## 8. CONTROLLER — `AuthController.java`

```java
// controller/AuthController.java
package com.xdjobbed.controller;

import com.xdjobbed.dto.request.LoginRequest;
import com.xdjobbed.dto.request.RegisterRequest;
import com.xdjobbed.dto.response.AuthResponse;
import com.xdjobbed.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        // JWT is stateless — client just discards the token.
        // If you later add a token blacklist, call authService.logout() here.
        return ResponseEntity.noContent().build();
    }
}
```

**What's happening:**

- `@Valid` → triggers the validation annotations on the DTO before the method body runs
- Controller is intentionally thin: validate → delegate to service → wrap in `ResponseEntity` → done
- `ResponseEntity.status(CREATED)` → returns HTTP 201 for register, 200 for login — matters for your React frontend
- This route is whitelisted in `SecurityConfig` so no JWT needed to hit it

---

## 9. EXCEPTION HANDLER — `GlobalExceptionHandler.java`

```java
// exception/GlobalExceptionHandler.java
package com.xdjobbed.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // Catches @Valid failures → lists every field that failed + why
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new HashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            fieldErrors.put(error.getField(), error.getDefaultMessage());
        }
        return buildError(HttpStatus.BAD_REQUEST, "Validation failed", fieldErrors);
    }

    // Catches duplicate email, etc.
    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<Map<String, Object>> handleDuplicate(DuplicateResourceException ex) {
        return buildError(HttpStatus.CONFLICT, ex.getMessage(), null);
    }

    // Catches wrong credentials, expired token, etc.
    @ExceptionHandler(UnauthorizedException.class)
    public ResponseEntity<Map<String, Object>> handleUnauthorized(UnauthorizedException ex) {
        return buildError(HttpStatus.UNAUTHORIZED, ex.getMessage(), null);
    }

    // Catches job not found, profile not found, etc.
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(ResourceNotFoundException ex) {
        return buildError(HttpStatus.NOT_FOUND, ex.getMessage(), null);
    }

    // Safety net — any unhandled exception becomes a clean 500
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneric(Exception ex) {
        return buildError(HttpStatus.INTERNAL_SERVER_ERROR, "Something went wrong", null);
    }

    private ResponseEntity<Map<String, Object>> buildError(
        HttpStatus status, String message, Object details
    ) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", status.value());
        body.put("error", status.getReasonPhrase());
        body.put("message", message);
        body.put("timestamp", Instant.now().toString());
        if (details != null) body.put("details", details);
        return ResponseEntity.status(status).body(body);
    }
}
```

**What's happening:**

- `@RestControllerAdvice` → intercepts exceptions thrown from any controller across the whole app
- Without this, Spring returns its own ugly HTML/JSON stack trace to your React app
- `MethodArgumentNotValidException` → triggered by `@Valid`; this handler maps it to `{ "email": "Must be a valid email" }` which your frontend form can read field by field
- `buildError()` is a helper so every error response has the exact same JSON shape — your React `api.ts` only needs one error handler

---

## HOW IT ALL CONNECTS — One Request Flow

```
POST /api/auth/register  { email, password, fullName }
        │
        ▼
 JwtAuthFilter           → no token needed, skips auth, passes through
        │
        ▼
 AuthController          → @Valid checks RegisterRequest fields
        │
        ▼
 AuthService             → checks duplicate, hashes password, saves User + Profile
        │
        ▼
 UserRepository          → INSERT INTO users ...
 ProfileRepository       → INSERT INTO profiles ...
        │
        ▼
 JwtUtil.generateToken() → signs JWT with userId as subject
        │
        ▼
 AuthController          → ResponseEntity(201, AuthResponse)
        │
        ▼
 React frontend          → stores token in localStorage, redirects to dashboard
```
