const waitlist = [];

function addToWaitlist(entry) {
  waitlist.push(entry);
  return entry;
}

function findByEmail(email) {
  return waitlist.find((e) => e.email === email);
}

function getCount() {
  return waitlist.length;
}

module.exports = { addToWaitlist, findByEmail, getCount };