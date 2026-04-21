package com.portfolio.repository;

import com.portfolio.model.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    Optional<Project> findBySlug(String slug);

    @Query("SELECT p FROM Project p WHERE " +
            "(:tag IS NULL OR EXISTS (SELECT t FROM p.tags t WHERE t.name = :tag)) AND " +
            "(:search IS NULL OR LOWER(p.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Project> findAllWithFilters(@Param("tag") String tag,
                                     @Param("search") String search,
                                     Pageable pageable);
}