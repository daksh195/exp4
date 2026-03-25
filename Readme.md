# Concurrent Ticket Booking System

##  Aim

To implement a concurrent ticket booking system using Redis to prevent double booking.

---

##  Objective

* Handle multiple booking requests at the same time
* Prevent race conditions using Redis locking
* Ensure only one user can book a seat at a time

---

##  Technologies Used

* Node.js
* Express.js
* Redis Cloud

---

##  Project Structure

```
24BCY70020_FSD_EXP_4/
│── app.js
│── package.json
│── package-lock.json
│── node_modules/
```

---

##  Setup Instructions

### 1. Install Dependencies

```
npm install
```

---

##  Redis Configuration

Update Redis URL in `app.js`:

```
redis://default:YOUR_PASSWORD@your-host:port
```

---

##  Run the Server

```
node app.js
```

Expected Output:

```
Redis Connected
Server running on port 3000
```

---

##  API Endpoints

### 1. Home Route

```
GET /
```

Response:

```
Server running
```

---

### 2. Book Ticket

```
POST /api/book
```

### Sample Response:

```
{
  "success": true,
  "bookingId": 1718369248709,
  "remaining": 99
}
```

---

## Working Principle

* Redis is used to **lock a seat**
* `SET NX` ensures only one request gets the lock
* If lock exists → booking fails
* If lock acquired → booking succeeds
* Lock is removed after processing

 This prevents multiple users from booking the same seat

---

##  Result

* System successfully prevents double booking
* Only one request succeeds at a time
* Other concurrent requests fail

---


---

## 🧾 Conclusion

A concurrent ticket booking system was implemented successfully using Redis locking.
The system ensures data consistency and prevents race conditions.

---

