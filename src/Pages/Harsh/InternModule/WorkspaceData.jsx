import { useState, useEffect } from "react";

export const modules = [
  {
    title: "Intern Dashboard",
    icon: "speedometer2",
    path: "dashboard",
    description: "View internship activities, progress and important updates.",
  },
  {
    title: "My Profile",
    icon: "person-circle",
    path: "profile",
    description: "View personal information, internship role and assigned batch.",
  },
  {
    title: "Attendance",
    icon: "calendar-check",
    path: "attendance",
    description: "Track attendance, present days, leaves and absence records.",
  },
  {
    title: "My Tasks",
    icon: "list-task",
    path: "tasks",
    description: "View assigned tasks, deadlines and submission status.",
  },
  {
    title: "Daily Logbook",
    icon: "journal-text",
    path: "logbook",
    description: "Record daily work, completed activities and learning progress.",
  },
  {
    title: "Project Team",
    icon: "people",
    path: "project-team",
    description: "View project information, team members and assigned mentors.",
  },
  {
    title: "Performance",
    icon: "bar-chart-line",
    path: "performance",
    description: "Understand task evaluations, feedback and internship progress.",
  },
  {
    title: "Certificates",
    icon: "award",
    path: "certificates",
    description: "View internship completion certificate and letter status.",
  },
];

export const initialProfile = {
  name: "Techstrota",
  email: "intern@techstrota.example",
  mobile: "0000000000",
  college: "Techstrota College",
  course: "BCA",
  domain: "React JS Development",
  batch: "Techstrota-B01",
  internId: "Techstrota-INTERN-001",
};

export const initialTasks = [
  {
    id: 1,
    title: "Create Responsive Navbar",
    deadline: "2026-12-10",
    priority: "High",
    status: "Completed",
  },
  {
    id: 2,
    title: "Design Login Page",
    deadline: "2026-12-12",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Develop Dashboard",
    deadline: "2026-12-15",
    priority: "High",
    status: "Pending",
  },
  {
    id: 4,
    title: "Project Documentation",
    deadline: "2026-12-20",
    priority: "Low",
    status: "Pending",
  },
];

export const attendanceRecords = [
  { date: "2026-12-01", checkIn: "09:00 AM", checkOut: "05:00 PM", status: "Present" },
  { date: "2026-12-02", checkIn: "09:05 AM", checkOut: "05:00 PM", status: "Present" },
  { date: "2026-12-03", checkIn: "-", checkOut: "-", status: "Absent" },
  { date: "2026-12-04", checkIn: "09:00 AM", checkOut: "05:00 PM", status: "Present" },
];

export function useDemoStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn("Unable to save Techstrota data", error);
    }
  }, [key, value]);

  return [value, setValue];
}