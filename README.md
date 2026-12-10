# EUROPE JOBS HUB App

A responsive installable web app (PWA) for Android and iPhone.

## Publish with GitHub Pages
1. Upload all files and folders in this ZIP to the root of your GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose **main** and **/(root)**, then Save.
5. Wait for GitHub Pages to publish. The URL will look like `https://YOUR-USERNAME.github.io/europe-jobs-hub-app/`.

## Install
- Android: open the published URL in Chrome → menu (⋮) → Install app / Add to Home screen.
- iPhone: open the URL in Safari → Share → Add to Home Screen.

## Job data
The app reads the published CSV job database. It uses the column headings:
Job ID, Job Title, Category, Country, Salary, Job Type, Job Details Link, Apply Now Link, Job Status.

The app only displays rows with Active or Open status (or blank status). If the sheet cannot be reached, sample vacancy cards remain visible.

## Important
This is a starter PWA. Test the published app and confirm the Google Sheet CSV connection before sharing it with applicants. Do not put applicant personal information or passport data in the public job database.
