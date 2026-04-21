-- Page views
CREATE TABLE IF NOT EXISTS page_views (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    page_url VARCHAR(500) NOT NULL,
    visitor_id VARCHAR(100),
    user_id BIGINT NULL,
    referrer VARCHAR(500),
    user_agent TEXT,
    ip_address VARCHAR(45),
    session_id VARCHAR(100),
    time_spent_seconds INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_page_url (page_url),
    INDEX idx_created (created_at)
);

-- Project views
CREATE TABLE IF NOT EXISTS project_views (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    project_id BIGINT NOT NULL,
    visitor_id VARCHAR(100),
    user_id BIGINT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    INDEX idx_project (project_id)
);

-- User likes for insights
CREATE TABLE IF NOT EXISTS user_likes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    insight_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_insight (user_id, insight_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (insight_id) REFERENCES insights(id) ON DELETE CASCADE
);

-- User bookmarks
CREATE TABLE IF NOT EXISTS user_bookmarks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    insight_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_insight_bookmark (user_id, insight_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (insight_id) REFERENCES insights(id) ON DELETE CASCADE
);

-- Insert some default tags
INSERT INTO tags (name, slug, type) VALUES
('React', 'react', 'BOTH'),
('Spring Boot', 'spring-boot', 'BOTH'),
('Java', 'java', 'BOTH'),
('Docker', 'docker', 'BOTH'),
('AWS', 'aws', 'BOTH'),
('System Design', 'system-design', 'INSIGHT'),
('DSA', 'dsa', 'INSIGHT');