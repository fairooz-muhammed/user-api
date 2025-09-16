const { parseYYYYMMDD, calculateAgeFromDOB } = require("./ageUtils");

function formatUser(user) {
  return {
    id: user.id,
    fname: user.fname,
    lname: user.lname,
    dob: user.dob,
    age: calculateAgeFromDOB(user.dob),
    location: user.location,
    phoneNumber: user.phoneNumber,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function getStatisticsOnUsers(list) {
  if (!list.length)
    return { oldestUser: null, youngestUser: null, averageAgeUser: null };

  const withAge = list
    .map((u) => ({
      ...u,
      age: calculateAgeFromDOB(u.dob),
      dobDate: parseYYYYMMDD(u.dob),
    }))
    .filter((u) => u.dobDate);

  if (!withAge.length)
    return { oldestUser: null, youngestUser: null, averageAgeUser: null };

  withAge.sort((a, b) => a.dobDate - b.dobDate);
  const oldest = withAge[0];
  const youngest = withAge[withAge.length - 1];

  const avgAge = withAge.reduce((sum, u) => sum + u.age, 0) / withAge.length;

  let closest = withAge[0];
  let minDiff = Math.abs(closest.age - avgAge);
  for (let i = 1; i < withAge.length; i++) {
    const diff = Math.abs(withAge[i].age - avgAge);
    if (diff < minDiff) {
      minDiff = diff;
      closest = withAge[i];
    }
  }

  return {
    oldestUser: formatUser(oldest),
    youngestUser: formatUser(youngest),
    averageAgeUser: formatUser(closest),
  };
}

module.exports = { getStatisticsOnUsers, formatUser };
