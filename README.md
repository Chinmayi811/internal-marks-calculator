MCP – Master Control Plan
This is your execution roadmap from start to finish.
[ User Browser ]
│
▼
[ Frontend – HTML, CSS, JavaScript ]
│ (HTTP / REST API using fetch)
▼
[ Backend – Python Flask (Local Server) ]
│
▼
[ Database – Supabase (PostgreSQL) ]
Phase 1 — Planning
Duration: 1 Day
Tasks:
● Decide calculation formula
● Define database tables
● Design UI sketch

Deliverable:
✔ System design ready
Phase 2 — Backend Development
Duration: 2–3 Days
Tasks:
1. Setup Flask
2. Create APIs:
○ Calculate marks
○ Save marks
○ Get student marks
3. Connect Supabase
   
Deliverable:
✔ Backend working locally
Phase 3 — Frontend Development
Duration: 2 Days
Tasks:
1. Create input forms
2. Connect fetch() to API
3. Display results
Deliverable:
✔ UI working with backend
Phase 4 — Integration Testing
Duration: 1 Day
Tasks:
● Test full workflow
● Handle errors
● Validate inputs
Deliverable:
✔ End-to-end working system
Phase 5 — Documentation
Duration: 1 Day
Tasks:
● Architecture diagram
● Screenshots
● API documentation
Deliverable:
✔ Final project report ready
Component Roles
1. Frontend (Client Side)
Runs in the browser.
Responsibilities
● Display forms to enter marks
● Send data to backend using API calls
● Show calculated results
2. Backend (Flask – Local Server)
Runs locally on:
http://127.0.0.1:5000
Responsibilities
● Receive data from frontend
● Validate inputs
● Calculate internal marks
● Store and retrieve records from the database
● Return results as JSON
3. Database
Using Supabase
Responsibilities
● Store student details
● Store marks and totals
● Provide secure database access
