# Coach Squad Recommendations

The Coach Dashboard now includes a **Squad Recommendations** tab.

## How it works
- Filters athlete profiles to the coach's sport specialization (primary or listed secondary sport).
- Ranks candidates with a transparent heuristic using sport match, competition level, years of experience, and geographic proximity.
- Shows the reasons behind each recommendation.
- Lets the coach open an athlete profile or add/remove the athlete from the existing scouting shortlist.

## Important limitation
This is an explainable rule-based ranking aid, not a trained machine-learning model. The displayed score is not a probability of success and should not be used as a selection decision by itself. Coaches should review verified performance records, videos, certificates, fitness context, and athlete consent before making decisions.

## Test
1. Sign in with a Coach account.
2. Open the Coach Dashboard.
3. Select **Squad Recommendations**.
4. Confirm that profiles with the coach's sport specialization appear.
5. Open a profile and add an athlete to the shortlist.

## Data limitation in this project
The existing general platform store still uses browser local storage for several platform datasets. Firebase Authentication and the profile registration integration do not automatically make every dashboard operation cloud-synced. Multi-user Firestore synchronization for scouting, invitations, teams, and recommendations remains a separate integration task.
