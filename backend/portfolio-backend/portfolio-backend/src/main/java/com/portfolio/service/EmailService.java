package com.portfolio.service;

// import org.springframework.mail.SimpleMailMessage;
// import org.springframework.mail.javamail.JavaMailSender;
// import org.springframework.stereotype.Service;

// @Service  // Comment out to disable email functionality temporarily
public class EmailService {

    // private final JavaMailSender mailSender;
    // public EmailService(JavaMailSender mailSender) { this.mailSender = mailSender; }

    public void sendContactNotification(com.portfolio.model.entity.Contact contact) {
        // No-op for now
        System.out.println("Email notification disabled. Would send email to: " + contact.getEmail());
    }
}