// PageViewRepository.java
package com.portfolio.repository;

import com.portfolio.model.entity.PageView;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PageViewRepository extends JpaRepository<PageView, Long> {
}