package com.harambee.backend.repository;

import com.harambee.backend.model.Donation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DonationRepository extends JpaRepository<Donation, Long> {
    List<Donation> findByProjectId(Long projectId);
    List<Donation> findTop10ByOrderByTimestampDesc();
}
