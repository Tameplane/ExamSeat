# ExamSeatManager

Automated Exam Timetabling & Seating Planner developed by **Team DataForge**.

## About the Project
ExamSeatManager helps colleges plan exam hall seating, avoid same-branch students sitting adjacently, assign invigilators evenly across rooms, and export seating sheets.

## Current Status
- **Frontend (`src/`):** Working React (Vite) prototype with CSV upload/parsing, live seating matrix, conflict checking, student seat lookup, invigilation assignment, and CSV/print export.
- **Backend (`backend/`):** Placeholder folder structure only (implementation not added yet).
- **Sample CSVs (`sample_data/`):** Ready-to-use test files for students, rooms, and invigilators.

## Folder Structure
```text
ExamSeat/
├── src/                # React frontend prototype
├── sample_data/        # Test CSV files
└── backend/            # Planned backend structure (empty placeholders)
    ├── controllers/
    ├── models/
    ├── routes/
    ├── services/
    └── uploads/
```

## Run Locally
```bash
npm install
npm run dev
```

---
Designed and Developed by **Team DataForge**
