const express = require("express");
const router = express.Router();
const { validateRegistration } = require("../middleware/validateRegistration");
const { addToWaitlist, findByEmail, getCount } = require("../utils/store");
const { generateReferralCode } = require("../utils/referral");


router.post("/register", validateRegistration, (req, res) => {
  const { userType, ...formData } = req.body;
  const email = formData.email.trim().toLowerCase();


  if (findByEmail(email)) {
    return res.status(409).json({
      message: "This email is already on the waitlist.",
    });
  }

  const waitlistNumber = getCount() + 1;
  const referralCode = generateReferralCode(userType, waitlistNumber);

  const entry = {
    id: waitlistNumber,
    userType,
    email,
    ...formData,
    referralCode,
    registeredAt: new Date().toISOString(),
  };

  addToWaitlist(entry);

  return res.status(201).json({
    waitlistNumber,
    referralCode,
    message: "You have been added to the PRODJET waitlist!",
  });
});

module.exports = router;