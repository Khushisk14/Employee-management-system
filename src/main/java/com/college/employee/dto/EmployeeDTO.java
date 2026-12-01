package com.college.employee.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record EmployeeDTO(
        Integer empNo,

        @NotBlank(message = "Name is required")
        @Pattern(regexp = "^[A-Za-z][A-Za-z .'-]{1,99}$",
                 message = "Name must contain only letters (min 2 characters)")
        String empName,

        @NotNull(message = "Date of joining is required")
        @PastOrPresent(message = "Date of joining cannot be in the future")
        LocalDate doj,

        @NotBlank(message = "Gender is required")
        String gender,

        @NotNull(message = "Salary is required")
        @DecimalMin(value = "0.01", message = "Salary must be greater than 0")
        @Digits(integer = 8, fraction = 2, message = "Salary must be a valid number (max 8 digits, 2 decimals)")
        BigDecimal bsalary
) {}