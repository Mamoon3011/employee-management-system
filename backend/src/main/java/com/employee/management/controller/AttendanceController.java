
package com.employee.management.controller;

import com.employee.management.dto.AttendanceResponse;
import com.employee.management.service.AttendanceService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(
            AttendanceService attendanceService) {

        this.attendanceService = attendanceService;
    }

    @PostMapping("/check-in")
    public ResponseEntity<AttendanceResponse> checkIn(
            @AuthenticationPrincipal Jwt jwt) {

        return ResponseEntity.ok(
                attendanceService.checkIn(jwt.getSubject())
        );
    }

    @PostMapping("/check-out")
    public ResponseEntity<AttendanceResponse> checkOut(
            @AuthenticationPrincipal Jwt jwt) {

        return ResponseEntity.ok(
                attendanceService.checkOut(jwt.getSubject())
        );
    }

    @GetMapping("/my")
    public ResponseEntity<List<AttendanceResponse>> getMyAttendance(
            @AuthenticationPrincipal Jwt jwt) {

        return ResponseEntity.ok(
                attendanceService.getMyAttendance(jwt.getSubject())
        );
    }
}
