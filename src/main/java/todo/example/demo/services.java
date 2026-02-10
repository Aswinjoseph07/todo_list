package todo.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class services {

    @Autowired
    private repository repository;

    public List<model> getAllTodos() {
        return repository.findAll();
    }

    public model addTodo(model todo) {
        return repository.save(todo);
    }

    public model updateTodo(Long id, model todo) {
        model existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        existing.setTitle(todo.getTitle());
        existing.setCompleted(todo.isCompleted());

        return repository.save(existing);
    }

    public void deleteTodo(Long id) {
        repository.deleteById(id);
    }


    public model createTodo(model todo) {
        return repository.save(todo);
    }
}

