-- Skills
INSERT INTO skills (name, category, display_order) VALUES
('Java', 'LANGUAGE', 1),
('Spring Boot', 'FRAMEWORK', 2),
('Spring Security', 'FRAMEWORK', 3),
('JWT', 'FRAMEWORK', 4),
('JPA/Hibernate', 'FRAMEWORK', 5),
('WebSocket/STOMP', 'FRAMEWORK', 6),
('PostgreSQL', 'DATABASE', 7),
('Docker', 'TOOL', 8),
('Git', 'TOOL', 9);

-- Projects
INSERT INTO projects (title, description, tech_stack, live_url, github_url, key_challenge, display_order) VALUES
('TelePatient Care System', 
 'Full-stack telemedicine backend system deployed live on Render. Modules: User Management, Appointments, Medical Records, WebSocket Chat, Launchpad, Social Feed.', 
 'Spring Boot,Spring Security,JWT,PostgreSQL,WebSocket/STOMP,Docker', 
 'https://telepatient.onrender.com', 
 'https://github.com/shrikantmhaske/telepatient', 
 'Implementing real-time bidirectional WebSocket chat with STOMP protocol while maintaining Spring Security JWT authentication across WebSocket handshakes.', 
 1),
('Student Management System', 
 'REST API system with role-based access control. Manages student records with granular permission levels for admin, faculty, and student roles.', 
 'Spring Boot,JWT,RBAC,PostgreSQL', 
 NULL, 
 'https://github.com/shrikantmhaske/student-management', 
 'Designing a clean RBAC model with Spring Security method-level security annotations.', 
 2);

-- Experience
INSERT INTO experiences (company, role, period, descriptions, display_order) VALUES
('Infosys Springboard', 'Java Developer Intern', 'Oct 2025 - Dec 2025', 
 'Built production-grade REST APIs using Spring Boot and Spring MVC
Migrated legacy JDBC data access layer to Spring Data JPA/Hibernate, improving maintainability
Developed an Automated Task Reminder application using JavaMailSender and Spring scheduled polling
Practiced test-driven development and participated in code reviews', 1);

-- Leadership
INSERT INTO leaderships (organization, role, period, description, display_order) VALUES
('ASSCET', 'Technical Lead', '2024 - 2025', 'Led 2 technical events end-to-end - planned agenda, coordinated speakers, and managed on-ground execution. Both events completed successfully.', 1),
('GirlScript Club', 'Technical Member', '2024 - 2025', 'Contributed as a technical member, supporting workshop organization and mentoring participants on coding fundamentals.', 2);
