package com.college.employee.service;

import com.college.employee.dto.EmployeeDTO;
import com.college.employee.entity.Employee;
import com.college.employee.exception.ResourceNotFoundException;
import com.college.employee.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeServiceImpl(EmployeeRepository repo) { this.repo = repo; }

    private EmployeeDTO toDTO(Employee e) {
        return new EmployeeDTO(e.getEmpNo(), e.getEmpName(), e.getDoj(), e.getGender(), e.getBsalary());
    }

    private void copy(EmployeeDTO d, Employee e) {
        e.setEmpName(d.empName().trim());
        e.setDoj(d.doj());
        e.setGender(d.gender());
        e.setBsalary(d.bsalary());
    }

    private Employee find(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id " + id));
    }

    @Override
    public EmployeeDTO add(EmployeeDTO dto) {
        Employee e = new Employee();
        copy(dto, e);
        return toDTO(repo.save(e));
    }

    @Override
    public List<EmployeeDTO> getAll() {
        return repo.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    public EmployeeDTO getById(Integer empNo) { return toDTO(find(empNo)); }

    @Override
    public EmployeeDTO update(Integer empNo, EmployeeDTO dto) {
        Employee e = find(empNo);
        copy(dto, e);
        return toDTO(repo.save(e));
    }

    @Override
    public void delete(Integer empNo) { repo.delete(find(empNo)); }

    @Override
    public List<EmployeeDTO> byPrefix(String letter) {
        return repo.findByEmpNameStartingWithIgnoreCase(letter).stream().map(this::toDTO).toList();
    }

    @Override
    public List<EmployeeDTO> byExperience(int years) {
        if (years < 0) throw new IllegalArgumentException("Years must be 0 or more");
        LocalDate cutoffDate = LocalDate.now().minusYears(years);
        return repo.findByDojBefore(cutoffDate.plusDays(1)).stream().map(this::toDTO).toList();
    }

    @Override
    public List<EmployeeDTO> bySalary(BigDecimal minSalary) {
        return repo.findByBsalaryGreaterThanEqual(minSalary).stream().map(this::toDTO).toList();
    }
}