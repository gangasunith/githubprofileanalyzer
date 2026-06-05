const express = require("express");
const { param } = require("express-validator");

const {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile
} = require("../controllers/githubController");

const router = express.Router();
/**
 * @swagger
 * /api/github/analyze/{username}:
 *   get:
 *     summary: Analyze a GitHub profile
 *     tags:
 *       - GitHub Profiles
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         description: GitHub username
 *     responses:
 *       200:
 *         description: Profile analyzed successfully
 *       404:
 *         description: GitHub user not found
 */
router.get(
  "/analyze/:username",
  param("username")
    .isLength({ min: 1 })
    .withMessage("Username is required"),
  analyzeProfile
);
/**
 * @swagger
 * /api/github/profiles:
 *   get:
 *     summary: Get all analyzed profiles
 *     tags:
 *       - GitHub Profiles
 *     responses:
 *       200:
 *         description: List of stored profiles
 */
router.get("/profiles", getAllProfiles);
/**
 * @swagger
 * /api/github/profiles/{username}:
 *   get:
 *     summary: Get a single analyzed profile
 *     tags:
 *       - GitHub Profiles
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *         description: GitHub username
 *     responses:
 *       200:
 *         description: Profile found
 *       404:
 *         description: Profile not found
 */
router.get("/profiles/:username", getSingleProfile);

module.exports = router;