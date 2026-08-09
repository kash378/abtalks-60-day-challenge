\# AI Usage Log



\## Project



ABTalks 60-day coding challenge mobile-first redesign.



\## AI tools used



\- Claude Code

\- OpenAI Codex



\## Prompt 1 — Understanding the assignment
Important assignment constraints:
- Build only these three routes:
  /
  /dashboard
  /day/12
- No authentication.
- No production database.
- No real GitHub API integration.
- No real LinkedIn API integration.
- Use local mocked data or a simple JSON file.
- All buttons should work visually using local state where practical.
- Do not copy HackerRank or ABTalks branding.
- Make the design original.
- Optimize for a 390px-wide mobile viewport.
- Desktop support is secondary.
- Avoid excessive gradients, generic SaaS visuals, and dense desktop dashboards






\## Prompt 3 — Building the interface


Screen 1: Landing page at /

Purpose:
Convince a student who has never heard of ABTalks to commit to the challenge.

Include:
- ABTalks brand/header
- Clear headline explaining the 60-day challenge
- Short explanation of daily proof of work
- Strong CTA such as “Start your 60-day journey”
- Trust indicators, for example:
  “Build in public”
  “Show up daily”
  “Get noticed by recruiters”
- Explain the daily loop:
  Pick a task → Build → Submit proof
- Explain that students can choose a track
- A visual 60-day progress preview
- A concise FAQ or reassurance section
- Footer

Screen 2: Student dashboard at /dashboard

Use a believable mocked student:
- Name: Aarav Sharma
- Track: Full-stack development
- Current day: 12 of 60
- Current streak: 11 days
- Longest streak: 11 days
- Overall completion: 18%
- Standing: Top 18% this week
- Today's task: Build a responsive pricing page

Include:
- Greeting and current track
- Current streak card
- Today’s task card with deadline/status
- Primary CTA: “Continue Day 12”
- Overall progress toward Day 60
- A 60-day progress grid or timeline
- Achievement such as “First 10-day streak”
- Recent activity
- A small “Need a reset?” or missed-day recovery message

Also support these edge cases in the UI:
- First day with a zero-day streak
- A missed day
- Empty profile name or missing track

Screen 3: Challenge day at /day/12

Include:
- Back navigation
- Day 12 of 60
- Task title: “Build a responsive pricing page”
- Short motivating intro
- What to build
- Requirements checklist
- Suggested technologies
- Definition of done
- Estimated time
- GitHub proof section:
  repository URL input
  commit URL input
- LinkedIn proof section:
  LinkedIn post URL input
- Submission button
- Submission state before submission
- Submitted/success state after submission
- Validation messages for empty or invalid-looking URLs
- A reassuring note that proof is used to celebrate progress, not punish students

Thoughtful product idea:
Add a “Momentum note” component that appears if the student has not
submitted yet. It should say something like:
“Your goal tonight is not perfection. Leave one visible proof that you showed up.”
Allow the student to choose a smaller fallback action:
“Submit a 15-minute progress update instead.”
Make this feel supportive, not like a loophole.

Interaction requirements:
- The landing CTA should navigate to /dashboard.
- The dashboard CTA should navigate to /day/12.
- The back button should return to /dashboard.
- Form inputs should have labels and accessible error states.
- The submission button should change to a success state after valid-looking URLs are entered.
- Use mock data only.
- Do not claim that a real GitHub or LinkedIn submission occurred
Paste the actual prompt used to build the landing page, dashboard, and challenge page.



\## Prompt 4 — Colour and theme



Paste the actual colour improvement prompt.

Design direction:
- Warm, confident, student-focused visual identity
- High contrast and accessible text
- Strong but not childish motivation
- Compact cards suitable for a phone
- Clear primary actions
- Generous spacing and readable typography
- Use a distinctive accent color for progress and calls to action
- Include subtle visual feedback for completed work



\## Prompt 5 — Mobile testing

- All buttons should work visually using local state where practical.
- Do not copy HackerRank or ABTalks branding.
- Make the design original.
- Optimize for a 390px-wide mobile viewport.
- Desktop support is secondary.
- Avoid excessive gradients, generic SaaS visuals, and dense desktop dashboards.


Paste the actual prompt used to test the 390px layout.



\## Prompt 6 — Final fixes



Paste the actual prompt used for final debugging and testing.

You are a senior product designer and frontend engineer.

Build a polished mobile-first redesign for ABTalks, a 60-day coding challenge
for Indian college students.

The app helps students build one thing every day and maintain a public learning
streak by submitting:
1. A GitHub commit
2. A LinkedIn post

The product should feel motivating, trustworthy, focused, and realistic for a
student using it on a phone late at night after college.

Important assignment constraints:
- Build only these three routes:
  /
  /dashboard
  /day/12
- No authentication.
- No production database.
- No real GitHub API integration.
- No real LinkedIn API integration.
- Use local mocked data or a simple JSON file.
- All buttons should work visually using local state where practical.
- Do not copy HackerRank or ABTalks branding.
- Make the design original.
- Optimize for a 390px-wide mobile viewport.
- Desktop support is secondary.
- Avoid excessive gradients, generic SaaS visuals, and dense desktop dashboards.

Use the existing project stack if one exists. Otherwise use:
- Next.js
- TypeScript
- Tailwind CSS
- Lucide icons or another lightweight icon library
- Mock data stored in a clear data file

Design direction:
- Warm, confident, student-focused visual identity
- High contrast and accessible text
- Strong but not childish motivation
- Compact cards suitable for a phone
- Clear primary actions
- Generous spacing and readable typography
- Use a distinctive accent color for progress and calls to action
- Include subtle visual feedback for completed work

Screen 1: Landing page at /

Purpose:
Convince a student who has never heard of ABTalks to commit to the challenge.

Include:
- ABTalks brand/header
- Clear headline explaining the 60-day challenge
- Short explanation of daily proof of work
- Strong CTA such as “Start your 60-day journey”
- Trust indicators, for example:
  “Build in public”
  “Show up daily”
  “Get noticed by recruiters”
- Explain the daily loop:
  Pick a task → Build → Submit proof
- Explain that students can choose a track
- A visual 60-day progress preview
- A concise FAQ or reassurance section
- Footer

Screen 2: Student dashboard at /dashboard

Use a believable mocked student:
- Name: Aarav Sharma
- Track: Full-stack development
- Current day: 12 of 60
- Current streak: 11 days
- Longest streak: 11 days
- Overall completion: 18%
- Standing: Top 18% this week
- Today's task: Build a responsive pricing page

Include:
- Greeting and current track
- Current streak card
- Today’s task card with deadline/status
- Primary CTA: “Continue Day 12”
- Overall progress toward Day 60
- A 60-day progress grid or timeline
- Achievement such as “First 10-day streak”
- Recent activity
- A small “Need a reset?” or missed-day recovery message

Also support these edge cases in the UI:
- First day with a zero-day streak
- A missed day
- Empty profile name or missing track

Screen 3: Challenge day at /day/12

Include:
- Back navigation
- Day 12 of 60
- Task title: “Build a responsive pricing page”
- Short motivating intro
- What to build
- Requirements checklist
- Suggested technologies
- Definition of done
- Estimated time
- GitHub proof section:
  repository URL input
  commit URL input
- LinkedIn proof section:
  LinkedIn post URL input
- Submission button
- Submission state before submission
- Submitted/success state after submission
- Validation messages for empty or invalid-looking URLs
- A reassuring note that proof is used to celebrate progress, not punish students

Thoughtful product idea:
Add a “Momentum note” component that appears if the student has not
submitted yet. It should say something like:
“Your goal tonight is not perfection. Leave one visible proof that you showed up.”
Allow the student to choose a smaller fallback action:
“Submit a 15-minute progress update instead.”
Make this feel supportive, not like a loophole.

Interaction requirements:
- The landing CTA should navigate to /dashboard.
- The dashboard CTA should navigate to /day/12.
- The back button should return to /dashboard.
- Form inputs should have labels and accessible error states.
- The submission button should change to a success state after valid-looking URLs are entered.
- Use mock data only.
- Do not claim that a real GitHub or LinkedIn submission occurred.

Before coding:
1. Inspect the existing project.
2. Explain the current structure.
3. Propose the component structure.
4. List the files you plan to create or change.

Then implement the screens.

After implementation:
1. Run the app.
2. Test all three routes.
3. Test the main navigation flow.
4. Test the submission form with empty fields.
5. Test the successful submission state.
6. Test the layout at 390px width.
7. Run linting and type checking.
8. Fix any errors.
9. Tell me exactly which files changed.

\## Human decisions



\- Selected the final colour combination.

\- Chose the mobile-first layout.

\- Selected the mocked student data.

\- Reviewed and edited the AI-generated UI.

\- Tested all required routes.

