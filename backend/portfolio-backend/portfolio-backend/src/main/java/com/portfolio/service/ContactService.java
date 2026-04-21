package com.portfolio.service;

import com.portfolio.model.dto.request.ContactRequest;
import com.portfolio.model.dto.response.ContactResponse;
import com.portfolio.model.entity.Contact;
import com.portfolio.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRepository contactRepository;
    private final EmailService emailService;

    public ContactResponse saveContact(ContactRequest request, String ipAddress) {
        Contact contact = new Contact();
        contact.setName(request.getName());
        contact.setEmail(request.getEmail());
        contact.setSubject(request.getSubject());
        contact.setMessage(request.getMessage());
        contact.setIpAddress(ipAddress);
        contact = contactRepository.save(contact);

        // Send email notification to admin
        // emailService.sendContactNotification(contact); // disabled temporarily
        System.out.println("Contact saved: " + contact.getName() + " - " + contact.getMessage());

        return toResponse(contact);
    }

    private ContactResponse toResponse(Contact contact) {
        return ContactResponse.builder()
                .id(contact.getId())
                .name(contact.getName())
                .email(contact.getEmail())
                .subject(contact.getSubject())
                .message(contact.getMessage())
                .isRead(contact.getIsRead())
                .createdAt(contact.getCreatedAt())
                .build();
    }
}