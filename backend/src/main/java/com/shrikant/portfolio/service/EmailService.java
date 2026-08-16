package com.shrikant.portfolio.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendOtpEmail(String toEmail, String otp) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(toEmail);
            helper.setSubject("Portfolio Admin — Login OTP");
            helper.setText(buildOtpHtml(otp), true);
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Failed to send OTP email", e);
        }
    }

    public void sendContactEmail(String visitorName, String visitorEmail, String contactMessage) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(adminEmail);
            helper.setReplyTo(visitorEmail);
            helper.setSubject("Portfolio Contact — Message from " + visitorName);
            helper.setText(buildContactHtml(visitorName, visitorEmail, contactMessage), true);
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Failed to send contact email", e);
        }
    }

    private String buildOtpHtml(String otp) {
        return "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"></head>" +
               "<body style=\"margin:0;padding:0;background:#0a0a0f;font-family:'Segoe UI',Arial,sans-serif;\">" +
               "<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:#0a0a0f;padding:40px 20px;\">" +
               "<tr><td align=\"center\">" +
               "<table width=\"480\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:#111118;border-radius:12px;border:1px solid #2a2a3a;overflow:hidden;\">" +
               "<tr><td style=\"background:#00d4aa;padding:24px 32px;\">" +
               "<p style=\"margin:0;color:#0a0a0f;font-family:'Courier New',monospace;font-size:13px;font-weight:700;letter-spacing:2px;\">SHRIKANT.DEV</p>" +
               "<h1 style=\"margin:8px 0 0;color:#0a0a0f;font-size:20px;font-weight:700;\">Admin Login Verification</h1>" +
               "</td></tr>" +
               "<tr><td style=\"padding:32px;\">" +
               "<p style=\"color:#8888a8;font-size:15px;margin:0 0 24px;\">Your one-time password for portfolio admin access:</p>" +
               "<div style=\"background:#0a0a0f;border:1px solid #2a2a3a;border-radius:8px;padding:24px;text-align:center;margin:0 0 24px;\">" +
               "<span style=\"font-family:'Courier New',monospace;font-size:36px;font-weight:700;letter-spacing:12px;color:#00d4aa;\">" + otp + "</span>" +
               "</div>" +
               "<p style=\"color:#8888a8;font-size:13px;margin:0;\">Valid for <strong style=\"color:#e8e8f0;\">5 minutes</strong>. If you did not attempt to log in, ignore this email.</p>" +
               "</td></tr>" +
               "<tr><td style=\"padding:16px 32px;border-top:1px solid #2a2a3a;\">" +
               "<p style=\"color:#555570;font-size:12px;margin:0;\">Sent by portfolio admin system &middot; Do not reply</p>" +
               "</td></tr>" +
               "</table></td></tr></table></body></html>";
    }

    private String buildContactHtml(String fromName, String fromEmail, String contactMessage) {
        return "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"></head>" +
               "<body style=\"margin:0;padding:0;background:#0a0a0f;font-family:'Segoe UI',Arial,sans-serif;\">" +
               "<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:#0a0a0f;padding:40px 20px;\">" +
               "<tr><td align=\"center\">" +
               "<table width=\"560\" cellpadding=\"0\" cellspacing=\"0\" style=\"background:#111118;border-radius:12px;border:1px solid #2a2a3a;overflow:hidden;\">" +
               "<tr><td style=\"background:#1a1a24;padding:24px 32px;border-bottom:1px solid #2a2a3a;\">" +
               "<p style=\"margin:0;color:#00d4aa;font-family:'Courier New',monospace;font-size:12px;letter-spacing:2px;text-transform:uppercase;\">Portfolio Contact Form</p>" +
               "<h1 style=\"margin:8px 0 0;color:#e8e8f0;font-size:20px;font-weight:600;\">New message from " + fromName + "</h1>" +
               "</td></tr>" +
               "<tr><td style=\"padding:32px;\">" +
               "<p style=\"margin:0 0 4px;color:#8888a8;font-size:12px;letter-spacing:1px;text-transform:uppercase;\">From</p>" +
               "<p style=\"margin:0 0 20px;color:#e8e8f0;font-size:15px;\">" + fromName + "</p>" +
               "<p style=\"margin:0 0 4px;color:#8888a8;font-size:12px;letter-spacing:1px;text-transform:uppercase;\">Email</p>" +
               "<p style=\"margin:0 0 20px;\"><a href=\"mailto:" + fromEmail + "\" style=\"color:#00d4aa;text-decoration:none;font-size:15px;\">" + fromEmail + "</a></p>" +
               "<p style=\"margin:16px 0 4px;padding-top:16px;border-top:1px solid #2a2a3a;color:#8888a8;font-size:12px;letter-spacing:1px;text-transform:uppercase;\">Message</p>" +
               "<p style=\"margin:0;color:#e8e8f0;font-size:15px;line-height:1.7;white-space:pre-wrap;\">" + contactMessage + "</p>" +
               "</td></tr>" +
               "<tr><td style=\"padding:16px 32px;background:#0a0a0f;\">" +
               "<p style=\"color:#555570;font-size:12px;margin:0;\">Hit Reply to respond directly to " + fromName + " at " + fromEmail + "</p>" +
               "</td></tr>" +
               "</table></td></tr></table></body></html>";
    }
}
