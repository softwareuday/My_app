package com.portfolio.controller;

import com.portfolio.model.dto.request.ContactRequest;
import com.portfolio.model.dto.response.ContactResponse;
import com.portfolio.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping
    public ContactResponse submitContact(@Valid @RequestBody ContactRequest request,
                                         HttpServletRequest httpRequest) {
        String ipAddress = httpRequest.getRemoteAddr();
        return contactService.saveContact(request, ipAddress);
    }
}