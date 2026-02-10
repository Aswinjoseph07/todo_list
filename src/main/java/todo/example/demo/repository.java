package todo.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;

public interface repository extends JpaRepository<model, Long> {
}

