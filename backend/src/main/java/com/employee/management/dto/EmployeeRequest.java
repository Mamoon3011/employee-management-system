package com.employee.management.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.time.LocalDate;

public record EmployeeRequest(
        @NotBlank(message = "First name is required") String firstName,
        @NotBlank(message = "Last name is required") String lastName,
        @NotBlank(message = "Email is required") @Email(message = "Enter a valid email address") String email,
        String phone,
        @NotBlank(message = "Department is required") String department,
        @NotBlank(message = "Job title is required") String jobTitle,
        @NotNull(message = "Salary is required") @DecimalMin(value = "0.0", message = "Salary cannot be negative") BigDecimal salary,
        @NotNull(message = "Joining date is required") LocalDate joiningDate,
        @NotBlank(message = "Status is required") @Pattern(regexp = "(?i)ACTIVE|INACTIVE", message = "Status must be ACTIVE or INACTIVE") String status
) {}
