// ProjectViewRepository.java
package com.portfolio.repository;

import com.portfolio.model.entity.ProjectView;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectViewRepository extends JpaRepository<ProjectView, Long> {
}