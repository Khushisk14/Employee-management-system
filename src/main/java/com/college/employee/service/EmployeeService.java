package com.college.employee.service;

import com.college.employee.dto.EmployeeDTO;
import java.math.BigDecimal;
import java.util.List;

public interface EmployeeService {
    EmployeeDTO add(EmployeeDTO dto);
    List<EmployeeDTO> getAll();
    EmployeeDTO getById(Integer empNo);
    EmployeeDTO update(Integer empNo, EmployeeDTO dto);
    void delete(Integer empNo);
    List<EmployeeDTO> byPrefix(String letter);
    List<EmployeeDTO> byExperience(int years);
    List<EmployeeDTO> bySalary(BigDecimal minSalary);
}