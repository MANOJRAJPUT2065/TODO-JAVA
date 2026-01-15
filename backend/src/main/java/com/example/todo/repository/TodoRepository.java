package com.example.todo.repository;

import com.example.todo.model.Todo;
import org.springframework.stereotype.Repository;

import java.util.*;

@Repository
public class TodoRepository {
    private final Map<Long, Todo> todos = new HashMap<>();
    private Long idCounter = 1L;

    // Get all todos
    public List<Todo> findAll() {
        return new ArrayList<>(todos.values());
    }

    // Get todo by id
    public Optional<Todo> findById(Long id) {
        return Optional.ofNullable(todos.get(id));
    }

    // Save (create or update) todo
    public Todo save(Todo todo) {
        if (todo.getId() == null) {
            todo.setId(idCounter++);
        }
        todos.put(todo.getId(), todo);
        return todo;
    }

    // Delete todo by id
    public void deleteById(Long id) {
        todos.remove(id);
    }

    // Check if todo exists
    public boolean existsById(Long id) {
        return todos.containsKey(id);
    }

    // Delete all todos
    public void deleteAll() {
        todos.clear();
    }
}
