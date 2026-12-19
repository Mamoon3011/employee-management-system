
package com.employee.management.repository;

import com.employee.management.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    Optional<Attendance> findByEmployeeIdAndAttendanceDate(
            Long employeeId,
            LocalDate attendanceDate
    );

    List<Attendance> findAllByEmployeeIdOrderByAttendanceDateDesc(
            Long employeeId
    );

    List<Attendance> findAllByOrderByAttendanceDateDesc();
}
