package com.harambee.backend.controller;

import com.harambee.backend.model.Donation;
import com.harambee.backend.model.Project;
import com.harambee.backend.repository.DonationRepository;
import com.harambee.backend.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/donate")
@RequiredArgsConstructor
public class DonationController {

    private final DonationRepository donationRepository;
    private final ProjectRepository projectRepository;

    @PostMapping
    public ResponseEntity<?> donate(@RequestBody Donation donation) {
        // Simulate M-Pesa processing
        if (donation.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            return ResponseEntity.badRequest().body("Amount must be positive");
        }
        
        // Find project and update amount
        Project project = projectRepository.findById(donation.getProject().getId())
                .orElseThrow(() -> new RuntimeException("Project not found"));
        
        project.setCurrentAmount(project.getCurrentAmount().add(donation.getAmount()));
        projectRepository.save(project);
        
        donation.setProject(project);
        donation.setTimestamp(java.time.LocalDateTime.now());
        Donation savedDonation = donationRepository.save(donation);

        return ResponseEntity.ok(Map.of(
            "message", "Donation successful! M-Pesa transaction confirmed.",
            "donation", savedDonation
        ));
    }
    
    @GetMapping("/recent")
    public List<Donation> getRecentDonations() {
        return donationRepository.findTop10ByOrderByTimestampDesc();
    }
}
