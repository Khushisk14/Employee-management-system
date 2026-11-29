package com.college.employee.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record EmployeeDTO(
        Integer empNo,
        @NotBlank(message = "Name is required") @Size(max = 100) String empName,
        @NotNull(message = "Date of joining is required")
        @PastOrPresent(message = "Date of joining cannot be in the future") LocalDate doj,
        @NotBlank(message = "Gender is required") String gender,
        @NotNull(message = "Salary is required")
        @DecimalMin(value = "0.01", message = "Salary must be greater than 0") BigDecimal bsalary
) {}