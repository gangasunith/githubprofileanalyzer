# GitHub Profile Analyzer API

## Features

- Analyze GitHub Profiles
- Calculate insights
- Store results in MySQL
- Retrieve analyzed profiles
- Swagger API documentation

The GitHub Profile Analyzer API fetches public GitHub user information using the GitHub REST API and generates meaningful insights from the user's profile and repositories. The application analyzes metrics such as public repository count, followers, following, total stars received across repositories, most frequently used programming language, account age, and a custom profile score. These insights are stored in a MySQL database for future access. The API also provides endpoints to retrieve all analyzed profiles as well as detailed information for a specific profile, while automatically updating existing records when a profile is analyzed again.

## Tech Stack

- Node.js
- Express.js
- MySQL
- GitHub REST API

## Installation
npm install

## Run
npm run dev

## API Endpoints
GET /api/github/analyze/:username
GET /api/github/profiles
GET /api/github/profiles/:username