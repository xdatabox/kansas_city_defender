# Kansas City Live ICE Tracker - System Architecture

## System Overview

The system architecture consists of the following main components:
1. **Front-End Interface**
2. **Back-End Services (API and Database)**
3. **Real-Time Data & Map Integration**
4. **User Interaction & Data Flow**

---

+----------------------------------------------------+
|                   Client (Web Browser)             |
|                                                    |
|  +---------------------+    +--------------------+ |
|  |  Home Screen        |    |  ICE Activity      | |
|  |  Live ICE Map       |    |  Reporting Form    | |
|  |  - Interactive Map  |    |  - Submit Alerts   | |
|  |  - Push Notification|    |  - Upload Images   | |
|  |  - Filter by City   |    |  - Verification    | |
|  |    & Zip Code       |    |  - Upvote System   | |
|  |                     |    |                    | |
|  +---------------------+    +--------------------+ |
|                   ^                          ^     |
|                   |                          |     |
|                   +--------------------------+     |
|                          Real-Time Data            |
|                     (Mapbox Integration)           |
+--------------------^-------------------------------+
                     |
              +------|---------------------------+
              |      v                           |
    +-------------------------+        +----------------------------+
    |    Supabase (Backend)   |        |  Push Notification Service |
    |  +-------------------+  |        |  (Third-Party Service)     |
    |  |  Authentication   |  |        +----------------------------+
    |  |  Database-Postgres|  |
    |  |  - User Accounts  |  |        +----------------------------+
    |  |  - Reports        |  |        |     Mapbox API             |
    |  |  - Community Data |  |        |   (Map Integration)        |
    |  |  - Verification   |  |        |    +---------------------+ |
    |  +-------------------+  |        |    |  Map Data Request   | |
    |                         |        |    |  Location Filtering | |
    |                         |        |    |  Activity Overlay   | |
    |                     +---+        |    +---------------------+ |
    |                     |            +----------------------------+
    |        +----------------------------+       | 
    |        |    Legal Aid & Support     |       |
    |        |    - Legal Contacts (API)  |       |
    |        |    - Sanctuary Locations   |       |
    |        +----------------------------+       |
    +----------------------^----------------------+
                           |
                   +-------|-------------------+
                   |       v                   |
                   |   Encryption Service      |
                   |    - End-to-End Encryption|
                   |    - Data Privacy         |
                   +---------------------------+

📌 Client (Web Browser)
Home Screen: Interactive map with color-coded zones (Red, Orange, Green) showing ICE activity.
ICE Activity Reporting: Users can report ICE activity with options to upload photos/videos, and verify the data.
Push Notifications: Alerts are triggered for critical ICE activities.
Rapid Response Hub: Call buttons for legal aid, sanctuary spaces, and mutual aid networks.
📌 Supabase (Backend)
Authentication: User login and session management.
Database: Stores user data, reports, and community information (PostgreSQL).
Reporting System: Keeps track of submitted reports, their verification status, and community interactions.
📌 Mapbox API
Map Data: Used to display real-time ICE activities on a map.
Activity Overlay: Display different threat zones (Raid, Checkpoint, Presence).
Location Filtering: Filter reports and activity by location and time.
📌 Push Notification Service
Sends real-time alerts for urgent ICE activities.
📌 Legal Aid & Support
API integration for legal contacts, sanctuary locations, and additional resources.
📌 Encryption Service
Ensures end-to-end encryption for privacy and security of user data and communications.

✅ Security Considerations
Anonymous Mode: Users can report incidents without sharing their location.
Data Privacy: No persistent tracking of users, with only opt-in for GPS-based reporting.
End-to-End Encryption: All sensitive data, including reports and personal information, is encrypted. - TLS 1.2, AES-256