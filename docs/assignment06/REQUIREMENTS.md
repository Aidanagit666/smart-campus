# Assignment 06 — Baseline and Requirements

## Application
Smart Campus Room Availability Checker

## Feature Description

The Smart Campus Room Availability Checker is designed for students and university staff who need to find an available room for meetings, study sessions, or academic activities. Manually checking room schedules can take time and may lead to scheduling conflicts.

The selected feature allows users to choose a room, enter a requested start time and end time, and check whether the room is available. The application validates the requested interval, checks the current time, identifies blocked rooms, and detects conflicts with existing bookings. The maximum permitted duration is 120 minutes.

The feature is implemented using two approaches: a code-based React and TypeScript application and a low-code Appsmith application. Both implementations must use the same fictional room data, validation rules, inputs, and expected outputs.

The application only checks availability. It does not create, update, or delete bookings. Authentication, real student records, payments, and production databases are outside the scope of this assignment.

The objective is to compare correctness, development effort, maintainability, security, and usability through shared acceptance tests, agentic code review, and security assessment. All AI-generated suggestions must be independently reviewed and verified before being accepted.

## Acceptance Criteria

- AC1: A valid free interval returns Available.
- AC2: Invalid, empty, or malformed time inputs are rejected.
- AC3: The start time must be strictly after the current time, and duration must not exceed 120 minutes.
- AC4: Blocked rooms and overlapping bookings return Unavailable.
- AC5: Adjacent intervals are allowed, and rejected requests provide clear error feedback.
- AC6: Repeated checks produce consistent results without modifying booking data.

## Inputs

- Room ID
- Current time
- Start time
- End time

## Outputs

- Availability status
- Rejection reasons
- User-friendly feedback

## Sample Data

Room 101:
- Available room
- Existing bookings: 10:00–11:00 and 14:00–15:00

Room 103:
- Blocked for maintenance

Example current time: 08:00
Example requested interval: 12:00–13:00
Expected result for Room 101: Available

## Baseline Environment

- Date: November 29, 2026
- Branch: assignment06
- Baseline commit: c62350e
- IDE: Visual Studio Code
- OS: macOS
- Node.js: v24.13.1
- npm: 11.8.0
- Framework: React, TypeScript, Vite
- Test framework: Vitest 2.1.9
- Baseline tests: 71 passed, 0 failed
- Baseline test duration: 1.67 seconds
- Low-code platform: Appsmith
- AI assistant used: ChatGPT
