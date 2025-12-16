package com.harambee.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Data
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String phoneNumber;
    private BigDecimal amount;
    private String purpose; // e.g., "Donation for Water Tank"
    private String status; // PENDING, SUCCESS, FAILED
    private String mpesaReceiptNumber;
    
    private LocalDateTime timestamp = LocalDateTime.now();
    
    @ManyToOne
    @JoinColumn(name = "project_id") // Optional link to project
    private Project project;
}
