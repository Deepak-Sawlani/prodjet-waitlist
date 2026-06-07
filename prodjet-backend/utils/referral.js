const prefixes = {
  student: "STD",
  brand: "BRD",
  college: "CLG",
};

function generateReferralCode(userType, waitlistNumber) {
  const prefix = prefixes[userType] || "USR";
  return `${prefix}${waitlistNumber}`;
}

module.exports = { generateReferralCode };