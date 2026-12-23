# AreaSkyPlans Quiz

Quiz for AreaSkyPlans. Players pick one of ten categories, answer seven questions, then a five-question Big Quiz. Regular questions are 1 point. Big Quiz questions are 2 points. The best score is saved in the browser.

Questions live in the site database. Answers are checked on the server, so the correct choice is not sent until the player submits. If the database is unavailable, the built-in question list is used. An admin page at `/admin` shows the bank, can hide a question, and can generate a small new batch when a category is under 100 questions.

This is separate from the weather site in [AreaSkyPlans](https://github.com/Dimasweather/AreaSkyPlans). That Cloudflare Worker was left as-is.

```bash
npm install
npm run dev
```

Open the quiz at `/` and the question bank at `/admin`.
