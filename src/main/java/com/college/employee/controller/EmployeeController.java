package com.college.employee.controller;

import com.college.employee.dto.EmployeeDTO;
import com.college.employee.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<EmployeeDTO> add(@Valid @RequestBody EmployeeDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.add(dto));
    }

    @GetMapping
    public List<EmployeeDTO> getAll() { return service.getAll(); }

    @GetMapping("/{empNo}")
    public EmployeeDTO getById(@PathVariable Integer empNo) { return service.getById(empNo); }

    @PutMapping("/{empNo}")
    public EmployeeDTO update(@PathVariable Integer empNo, @Valid @RequestBody EmployeeDTO dto) {
        return service.update(empNo, dto);
    }

    @DeleteMapping("/{empNo}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer empNo) { service.delete(empNo); }

    @GetMapping("/reports/prefix")
    public List<EmployeeDTO> prefix(@RequestParam String letter) { return service.byPrefix(letter); }

    @GetMapping("/reports/experience")
    public List<EmployeeDTO> experience(@RequestParam int years) { return service.byExperience(years); }

    @GetMapping("/reports/salary")
    public List<EmployeeDTO> salary(@RequestParam BigDecimal minSalary) { return service.bySalary(minSalary); }
}