package com.example.demo.adapter.in.web;

import com.example.demo.application.usecases.CreateClaimUseCase;
import com.example.demo.application.usecases.GetClaimUseCase;
import com.example.demo.application.usecases.ListClaimsQuery;
import com.example.demo.application.usecases.ListClaimsUseCase;
import com.example.demo.config.SecurityConfig;
import io.micrometer.tracing.Tracer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ClaimController.class)
@Import({SecurityConfig.class, ClaimExceptionHandler.class, ErrorTypeConstants.class})
class ClaimControllerWebMvcTest {

    private static final UUID USER_ID = UUID.fromString("550e8400-e29b-41d4-a716-446655440000");

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private CreateClaimUseCase createClaimUseCase;

    @MockitoBean
    private GetClaimUseCase getClaimUseCase;

    @MockitoBean
    private ListClaimsUseCase listClaimsUseCase;

    @MockitoBean
    private ClaimWebMapper claimWebMapper;

    @MockitoBean
    private Tracer tracer;

    @Test
    void rejectsUnauthenticatedClaimsRequest() throws Exception {
        mockMvc.perform(get("/api/claims"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void listsClaimsForAuthenticatedJwtSubject() throws Exception {
        when(listClaimsUseCase.execute(any(ListClaimsQuery.class))).thenReturn(List.of());

        mockMvc.perform(get("/api/claims")
                        .with(jwt().jwt(token -> token.subject(USER_ID.toString()))))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));

        verify(listClaimsUseCase).execute(new ListClaimsQuery(USER_ID));
    }
}
