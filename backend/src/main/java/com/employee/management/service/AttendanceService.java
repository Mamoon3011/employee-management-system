
package com.employee.management.service;

import com.employee.management.dto.AttendanceResponse;
import com.employee.management.entity.Attendance;
import com.employee.management.entity.AttendanceStatus;
import com.employee.management.entity.Employee;
import com.employee.management.exception.ResourceNotFoundException;
import com.employee.management.repository.AttendanceRepository;
import com.employee.management.repository.EmployeeRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            EmployeeRepository employeeRepository) {

        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    @Transactional
    public AttendanceResponse checkIn(String email) {

        Employee employee = employeeRepository
                .findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee profile not found."
                ));

        LocalDate today = LocalDate.now();

        if (attendanceRepository
                .findByEmployeeIdAndAttendanceDate(
                        employee.getId(), today
                ).isPresent()) {

            throw new IllegalStateException(
                    "You have already checked in today."
            );
        }

        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setAttendanceDate(today);
        attendance.setCheckIn(LocalDateTime.now());
        attendance.setStatus(AttendanceStatus.PRESENT);

        Attendance saved = attendanceRepository.save(attendance);

        return convertToResponse(saved);
    }

    @Transactional
    public AttendanceResponse checkOut(String email) {

        Employee employee = employeeRepository
                .findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee profile not found."
                ));

        LocalDate today = LocalDate.now();

        Attendance attendance = attendanceRepository
                .findByEmployeeIdAndAttendanceDate(
                        employee.getId(), today
                )
                .orElseThrow(() -> new IllegalStateException(
                        "Please check in before checking out."
                ));

        if (attendance.getCheckOut() != null) {
            throw new IllegalStateException(
                    "You have already checked out today."
            );
        }

        attendance.setCheckOut(LocalDateTime.now());

        Attendance saved = attendanceRepository.save(attendance);

        return convertToResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<AttendanceResponse> getMyAttendance(String email) {

        Employee employee = employeeRepository
                .findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee profile not found."
                ));

        return attendanceRepository
                .findAllByEmployeeIdOrderByAttendanceDateDesc(
                        employee.getId()
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    private AttendanceResponse convertToResponse(
            Attendance attendance) {

        Employee employee = attendance.getEmployee();

        String employeeName =
                employee.getFirstName() + " " + employee.getLastName();

        return new AttendanceResponse(
                attendance.getId(),
                employee.getId(),
                employeeName,
                attendance.getAttendanceDate(),
                attendance.getCheckIn(),
                attendance.getCheckOut(),
                attendance.getStatus()
        );
    }
}
