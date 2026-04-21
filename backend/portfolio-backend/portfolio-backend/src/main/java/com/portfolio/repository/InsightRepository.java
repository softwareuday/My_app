package com.portfolio.repository;

import com.portfolio.model.entity.Insight;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface InsightRepository extends JpaRepository<Insight, Long> {
    Optional<Insight> findBySlug(String slug);

    @Query("SELECT i FROM Insight i WHERE i.isPublished = true AND " +
            "(:tag IS NULL OR EXISTS (SELECT t FROM i.tags t WHERE t.name = :tag))")
    Page<Insight> findPublishedWithFilters(@Param("tag") String tag, Pageable pageable);
}