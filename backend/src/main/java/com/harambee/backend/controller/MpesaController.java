package com.harambee.backend.controller;

import com.harambee.backend.model.Project;
import com.harambee.backend.model.Transaction;
import com.harambee.backend.repository.ProjectRepository;
import com.harambee.backend.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.Data;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

@RestController
@RequestMapping("/api/mpesa")
@RequiredArgsConstructor
public class MpesaController {

    private final TransactionRepository transactionRepository;
    private final ProjectRepository projectRepository;

    @Data
    static class MpesaRequest {
        private String phoneNumber;
        private BigDecimal amount;
        private String purpose;
        private Long projectId;
    }

    @PostMapping("/initiate")
    public ResponseEntity<?> initiatePayment(@RequestBody MpesaRequest request) {
        // 1. Validate
        if (request.amount.compareTo(BigDecimal.ZERO) <= 0) {
            return ResponseEntity.badRequest().body("Amount must be positive");
        }

        // 2. Create Pending Transaction
        Transaction tx = new Transaction();
        tx.setPhoneNumber(request.phoneNumber);
        tx.setAmount(request.amount);
        tx.setPurpose(request.purpose);
        tx.setStatus("PENDING");
        
        if (request.projectId != null) {
            projectRepository.findById(request.projectId).ifPresent(tx::setProject);
        }
        
        Transaction savedTx = transactionRepository.save(tx);

        // 3. Simulate Async Callback (STK Push)
        // In a real app, Safaricom calls us back. Here we mock it after 2 seconds.
        Executors.newSingleThreadScheduledExecutor().schedule(() -> {
            simulateCallback(savedTx.getId());
        }, 2, TimeUnit.SECONDS);

        return ResponseEntity.ok(Map.of(
            "message", "STK Push initiated successfully. Check your phone.",
            "transactionId", savedTx.getId(),
            "status", "PENDING"
        ));
    }

    // This is usually called by Safaricom, but we simulate it internally or expose it for testing
    @PostMapping("/callback")
    public ResponseEntity<?> callback(@RequestBody Map<String, Object> payload) {
        // Logic to handle real callback would go here
        return ResponseEntity.ok("Callback received");
    }

    private void simulateCallback(Long transactionId) {
        transactionRepository.findById(transactionId).ifPresent(tx -> {
            // Mock Success Logic
            tx.setStatus("SUCCESS");
            tx.setMpesaReceiptNumber("MPS" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            transactionRepository.save(tx);
            
            // Update Project if linked
            if (tx.getProject() != null) {
                Project p = tx.getProject();
                p.setCurrentAmount(p.getCurrentAmount().add(tx.getAmount()));
                projectRepository.save(p);
            }
        });
    }

    @GetMapping("/recent")
    public java.util.List<Transaction> getRecentTransactions() {
        return transactionRepository.findTop10ByOrderByTimestampDesc();
    }
}
