
package com.employee.management.repository;

import com.employee.management.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    boolean existsByEmailIgnoreCase(String email);

    Optional<Employee> findByEmailIgnoreCase(String email);

    @Query("""
        SELECT e FROM Employee e
        WHERE LOWER(e.firstName) LIKE LOWER(CONCAT('%', :search, '%'))
           OR LOWER(e.lastName) LIKE LOWER(CONCAT('%', :search, '%'))
           OR LOWER(e.email) LIKE LOWER(CONCAT('%', :search, '%'))
           OR LOWER(e.department) LIKE LOWER(CONCAT('%', :search, '%'))
           OR LOWER(e.jobTitle) LIKE LOWER(CONCAT('%', :search, '%'))
        ORDER BY e.id DESC
        """)
    List<Employee> searchEmployees(@Param("search") String search);

    List<Employee> findAllByOrderByIdDesc();

    long countByStatusIgnoreCase(String status);

    long countByDepartmentIgnoreCase(String department);
}
