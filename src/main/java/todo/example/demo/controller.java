package todo.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
public class controller {

    @Autowired
    private services service;

    @PostMapping(consumes = "application/json")
    public ResponseEntity<model> createTodo(@RequestBody model todo) {

        if (todo.getTitle() == null || todo.getTitle().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        model saved = service.createTodo(todo);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public List<model> getTodos() {
        return service.getAllTodos();
    }

    @PutMapping("/{id}")
    public model updateTodo(@PathVariable Long id,
                           @RequestBody model todo) {
        return service.updateTodo(id, todo);
    }

    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id) {
        service.deleteTodo(id);
    }
}
