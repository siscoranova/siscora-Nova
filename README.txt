SISCORA NOVA — PROFESSIONAL WEBSITE PACKAGE

FILES TO UPLOAD TO THE ROOT OF YOUR EXISTING GITHUB REPOSITORY
- index.html       Homepage
- article.html     Individual story page
- style.css        Website design and mobile layout
- script.js        Navigation, story search and category filters
- articles.js      Starter story data; edit this file to add/update stories
- article.js       Loads an individual story
- logo.png         Your supplied Siscora Nova logo

IMPORTANT
The articles included in articles.js are clearly marked as starter/demo content. They are not current news reports. Replace them with verified stories before treating the site as a live newsroom.

HOW TO ADD A STORY
1. Open articles.js.
2. Copy one complete story object (from its opening { to its closing }).
3. Paste it inside the stories array, adding a comma between story objects.
4. Change id to a unique short name using lowercase letters and hyphens.
5. Set category to: news, sports, entertainment, or technology.
6. Add categoryName, title, summary, date (YYYY-MM-DD), author, imageClass and body.
7. Set demo: false only after the story is real, checked and ready to publish.
8. Save and upload the changed articles.js file to GitHub, replacing the old one.
9. Link to the story using article.html?id=your-story-id

SOCIAL LINKS AND EMAIL
Already set to:
Facebook: https://www.facebook.com/share/1EX4MSk6v4/
YouTube: https://www.youtube.com/@SiscoraNova
TikTok: https://www.tiktok.com/@siscora.nova
Email: siscoranova@gmail.com

PUBLISHING ON GITHUB PAGES
1. Upload all seven website files to the top level (root) of the existing repository.
2. Keep the repository Pages source set to main branch and /(root).
3. Wait for GitHub Pages to deploy, then refresh the published website.
4. Do not set a custom domain until you own/register it and configure DNS.

LIMITATIONS OF THIS VERSION
This is a static GitHub Pages website. It does not yet have a private admin dashboard, user logins, comments, live scores, automatic news feeds, newsletter storage, or a database. Story updates are made by editing articles.js and uploading the changed file. A full editor dashboard would require a CMS or backend.
