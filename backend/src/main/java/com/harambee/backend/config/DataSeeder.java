package com.harambee.backend.config;

import com.harambee.backend.model.Project;
import com.harambee.backend.repository.ProjectRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProjectRepository projectRepository;

    public DataSeeder(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (projectRepository.count() == 0) {
            Project p1 = new Project();
            p1.setName("Community Water Tank");
            p1.setDescription("Building a large water tank for the village of Kijiji. This will supply water to over 500 families during the dry season.");
            p1.setTargetAmount(new BigDecimal("500000"));
            p1.setCurrentAmount(new BigDecimal("120000"));
            
            Project p2 = new Project();
            p2.setName("School Library Renovation");
            p2.setDescription("Renovating the old library at Harambee High School. Needs new books, shelves, and roof repairs.");
            p2.setTargetAmount(new BigDecimal("200000"));
            p2.setCurrentAmount(new BigDecimal("45000"));
            
            projectRepository.save(p1);
            projectRepository.save(p2);
        }
    }
}
