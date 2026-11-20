function eligibleVoter(age) {
  const votingRight = age > 18 ? "Eligible for vote" : "Not eligible for vote";
  return votingRight;
}

console.log(eligibleVoter(12));
