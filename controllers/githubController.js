const {
  fetchGithubData
} = require("../services/githubService");

const {
  saveProfile,
  getProfiles,
  getProfileByUsername
} = require("../models/profileModel");

exports.analyzeProfile = async (req, res) => {

  try {

    const { username } = req.params;

    const { user, repos } =
      await fetchGithubData(username);

    let totalStars = 0;

    const languages = {};

    repos.forEach(repo => {

      totalStars += repo.stargazers_count;

      if (repo.language) {

        languages[repo.language] =
          (languages[repo.language] || 0) + 1;
      }
    });

    let mostUsedLanguage = "Unknown";

    if (Object.keys(languages).length > 0) {

      mostUsedLanguage =
        Object.keys(languages).reduce((a, b) =>
          languages[a] > languages[b] ? a : b
        );
    }

    const accountAgeDays = Math.floor(
      (Date.now() - new Date(user.created_at))
      / (1000 * 60 * 60 * 24)
    );

    const profileScore =
      user.followers * 2 +
      user.public_repos * 3 +
      totalStars * 5;

    const profile = {

      username: user.login,
      name: user.name,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      totalStars,
      mostUsedLanguage,
      accountAgeDays,
      profileScore,
      profileUrl: user.html_url
    };

    await saveProfile(profile);

    res.status(200).json(profile);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.getAllProfiles = async (req, res) => {

  try {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    const profiles =
      await getProfiles(limit, offset);

    res.json({
      page,
      limit,
      profiles
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};

exports.getSingleProfile = async (req, res) => {

  try {

    const profile =
      await getProfileByUsername(
        req.params.username
      );
      if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    res.status(200).json(profile);

  } catch (error) {
      if (error.response?.status === 404) {
          return res.status(404).json({
            message: "GitHub user not found"
          });
        }

        res.status(500).json({
          message: error.message
        });
        }
};