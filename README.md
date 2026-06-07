# PRODJET Waitlist

A waitlist registration app where users sign up as a Student, Brand, or College. Built as part of a full stack assignment.

---

## What it does

- User picks their type (Student / Brand / College)
- A form loads with fields specific to that type
- On submit, the backend assigns a waitlist number and generates a referral code
- Success screen shows both, with a copyable referral link

---

## Tech used

- **Frontend** — React 18, plain CSS
- **Backend** — Node.js + Express
- **Fonts** — Syne + DM Sans from Google Fonts

---

## Running locally

You need two terminals.

**Terminal 1 — Backend**
```bash
cd prodjet-backend
npm install
npm start
```
Runs on `http://localhost:5000`

**Terminal 2 — Frontend**
```bash
cd prodjet
npm install
npm start
```
Opens at `http://localhost:3000`

---

## Folder structure

```
prodjet/
  src/
    components/       → UI screens (UserTypeSelection, RegistrationForm, SuccessScreen)
    hooks/            → useWaitlistForm (all form state lives here)
    utils/            → formConfig, validation, api call

prodjet-backend/
  routes/             → POST /waitlist/register
  middleware/         → request validation
  utils/              → in-memory store, referral code generator
```

---

## API

### POST `/waitlist/register`

**Student**
```json
{
  "userType": "student",
  "fullName": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "collegeName": "IIT Delhi",
  "course": "B.Tech CSE"
}
```

**Brand**
```json
{
  "userType": "brand",
  "fullName": "Priya Mehta",
  "email": "priya@urbanwear.com",
  "phone": "9876543210",
  "brandName": "UrbanWear",
  "industry": "Fashion",
  "companySize": "11-50",
  "website": "https://urbanwear.com",
  "contactPerson": "Priya Mehta"
}
```

**College**
```json
{
  "userType": "college",
  "fullName": "Dr. Anita Verma",
  "email": "placement@du.edu",
  "phone": "9876543210",
  "collegeName": "Delhi University",
  "city": "New Delhi",
  "studentCount": "5000+"
}
```

**Response (201)**
```json
{
  "waitlistNumber": 1,
  "referralCode": "BRD1",
  "message": "You have been added to the PRODJET waitlist!"
}
```

Errors return 400 for missing/invalid fields, 409 if the email is already registered.

---

## Bonus things I added

- Validation on both frontend and backend (not just one side)
- Duplicate email check with a proper error message
- Loading spinner on submit so you can't double-click
- Inline error messages per field
- Copy referral link button with "Copied!" feedback
- Referral codes are prefixed by type — STD, BRD, CLG
- Animations on the success screen
- Mobile responsive

---

## Screenshots

_(add screenshots folder here)_
