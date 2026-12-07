# CampusFlow AI (Role-Based)

All-in-one college platform with **Student**, **Faculty** and **Admin** roles.

## How to use

1. Open **login.html** first (recommended)
2. Choose a role:
   - **Student** → Academic dashboard, timetable, notes, placements, events, marketplace, community
   - **Faculty** → Attendance marking, grade entry, announcements, limited campus views
   - **Admin** → Full overview, user management, system announcements, access to all views
3. Navigation and available features change automatically based on the selected role.
4. Use **Logout** (sidebar or top bar) to switch roles.

## Pages
- `login.html` – Role selection (entry point)
- `dashboard.html` – Student academic dashboard
- `faculty-dashboard.html` – Faculty tools
- `admin-dashboard.html` – Admin control panel
- Plus timetable, notes, placements, events, groups, marketplace, community, profile

## Notes
- Pure static site (HTML/CSS/JS). No backend required.
- Role is stored in browser localStorage for the session.
- Open via a local server for best results:
  ```bash
  python3 -m http.server 8080
  ```
  Then visit http://localhost:8080/login.html
