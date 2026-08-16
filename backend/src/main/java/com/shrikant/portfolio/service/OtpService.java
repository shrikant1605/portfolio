package com.shrikant.portfolio.service;

import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class OtpService {

    private final Map<String, OtpEntry> store = new ConcurrentHashMap<>();
    private final SecureRandom secureRandom = new SecureRandom();

    public String generateAndStore(String email) {
        String otp = String.format("%06d", secureRandom.nextInt(1_000_000));
        store.put(email, new OtpEntry(otp, LocalDateTime.now().plusMinutes(5)));
        return otp;
    }

    public boolean validate(String otp) {
        if (otp == null || otp.isBlank()) return false;
        LocalDateTime now = LocalDateTime.now();
        for (Map.Entry<String, OtpEntry> entry : store.entrySet()) {
            OtpEntry otpEntry = entry.getValue();
            if (otpEntry.otp().equals(otp) && otpEntry.expiresAt().isAfter(now)) {
                return true;
            }
        }
        return false;
    }

    public void invalidate() {
        store.clear();
    }

    private record OtpEntry(String otp, LocalDateTime expiresAt) {}
}
