
package com.employee.management.service;

import com.employee.management.dto.EmployeeRequest;
import com.employee.management.entity.Employee;
import com.employee.management.exception.DuplicateResourceException;
import com.employee.management.exception.ResourceNotFoundException;
import com.employee.management.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Transactional(readOnly = true)
    public List<Employee> getAllEmployees(String search) {
        if (search == null || search.isBlank()) {
            return employeeRepository.findAllByOrderByIdDesc();
        }
        return employeeRepository.searchEmployees(search.trim());
    }

    @Transactional(readOnly = true)
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with id: " + id
                        )
                );
    }

    // Employee can view only the profile matching their login email
    @Transactional(readOnly = true)
    public Employee getMyProfile(String email) {
        return employeeRepository.findByEmailIgnoreCase(email.trim())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "No employee profile is linked to this account. Please contact your administrator."
                        )
                );
    }

    public Employee createEmployee(EmployeeRequest request) {
        String email = request.email().trim().toLowerCase();

        if (employeeRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateResourceException(
                    "An employee with this email already exists."
            );
        }

        Employee employee = new Employee();
        applyRequest(employee, request);

        return employeeRepository.save(employee);
    }

    public Employee updateEmployee(Long id, EmployeeRequest request) {
        Employee employee = getEmployeeById(id);

        employeeRepository.findAll().stream()
                .filter(existing ->
                        existing.getEmail().equalsIgnoreCase(
                                request.email().trim()
                        )
                )
                .filter(existing -> !existing.getId().equals(id))
                .findFirst()
                .ifPresent(existing -> {
                    throw new DuplicateResourceException(
                            "Another employee is already registered with this email."
                    );
                });

        applyRequest(employee, request);

        return employeeRepository.save(employee);
    }

    public void deleteEmployee(Long id) {
        employeeRepository.delete(getEmployeeById(id));
    }

    @Transactional(readOnly = true)
    public Map<String, Long> getStatistics() {
        long total = employeeRepository.count();
        long active = employeeRepository.countByStatusIgnoreCase("ACTIVE");
        long inactive = employeeRepository.countByStatusIgnoreCase("INACTIVE");

        long departments = employeeRepository.findAll().stream()
                .map(Employee::getDepartment)
                .filter(value -> value != null && !value.isBlank())
                .map(String::toLowerCase)
                .distinct()
                .count();

        return Map.of(
                "totalEmployees", total,
                "activeEmployees", active,
                "inactiveEmployees", inactive,
                "departments", departments
        );
    }

    private void applyRequest(Employee employee, EmployeeRequest request) {
        employee.setFirstName(request.firstName().trim());
        employee.setLastName(request.lastName().trim());
        employee.setEmail(request.email().trim().toLowerCase());
        employee.setPhone(
                request.phone() == null ? null : request.phone().trim()
        );
        employee.setDepartment(request.department().trim());
        employee.setJobTitle(request.jobTitle().trim());
        employee.setSalary(request.salary());
        employee.setJoiningDate(request.joiningDate());
        employee.setStatus(request.status().trim().toUpperCase());
    }
}
