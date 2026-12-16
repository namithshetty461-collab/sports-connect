<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/9e852b15-c9dd-485f-8954-253a6d11c7aa

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Multi-sport assessment prototype

See `MULTI_SPORT_AI_SETUP.md` for running the Python API and React Talent Lab. The current assessment supports ten sports with sport-specific metrics. It is a rule-based baseline, not a validated ML predictor.
