
package com.employee.management.controller;

import com.employee.management.dto.EmployeeRequest;
import com.employee.management.entity.Employee;
import com.employee.management.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Logged-in user can view their own employee profile
    @GetMapping("/me")
    public Employee getMyProfile(@AuthenticationPrincipal Jwt jwt) {
        return employeeService.getMyProfile(jwt.getSubject());
    }

    @GetMapping
    public List<Employee> getAllEmployees(
            @RequestParam(required = false) String search
    ) {
        return employeeService.getAllEmployees(search);
    }

    @GetMapping("/stats")
    public Map<String, Long> getStatistics() {
        return employeeService.getStatistics();
    }

    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    @PostMapping
    public ResponseEntity<Employee> createEmployee(
            @Valid @RequestBody EmployeeRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(employeeService.createEmployee(request));
    }

    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable Long id,
            @Valid @RequestBody EmployeeRequest request
    ) {
        return employeeService.updateEmployee(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.noContent().build();
    }
}
