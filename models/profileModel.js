const pool = require("../config/db");

const saveProfile = async (profile) => {

  const query = `
  INSERT INTO profiles(
    username,
    name,
    followers,
    following,
    public_repos,
    total_stars,
    most_used_language,
    account_age_days,
    profile_score,
    profile_url
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    followers=VALUES(followers),
    following=VALUES(following),
    public_repos=VALUES(public_repos),
    total_stars=VALUES(total_stars),
    most_used_language=VALUES(most_used_language),
    account_age_days=VALUES(account_age_days),
    profile_score=VALUES(profile_score)
  `;

  await pool.execute(query, [
    profile.username,
    profile.name,
    profile.followers,
    profile.following,
    profile.publicRepos,
    profile.totalStars,
    profile.mostUsedLanguage,
    profile.accountAgeDays,
    profile.profileScore,
    profile.profileUrl
  ]);
};

const getProfiles = async (limit, offset) => {

  const [rows] = await pool.query(
    "SELECT * FROM profiles LIMIT ? OFFSET ?",
    [limit, offset]
  );

  return rows;
};

const getProfileByUsername = async (username) => {
  const [rows] = await pool.query(
    "SELECT * FROM profiles WHERE username=?",
    [username]
  );

  return rows[0];
};

module.exports = {
  saveProfile,
  getProfiles,
  getProfileByUsername
};