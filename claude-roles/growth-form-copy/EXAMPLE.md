# Example run: Form Copy

A recorded run of `/growth-form-copy` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Rewrite the copy on our signup page and the confirmation step. The button just says Submit and the thank-you is a dead end.

## The result

# Form copy for the Lattice signup page (FICTIONAL product), date 2026-12-29

Based on `signup-flow.md` (fictional). No outside sources used. Legal text is not written; the consent lines below are plain summaries and must be confirmed with legal.

## Form promise
Type: self-serve signup. Expectation line under the page heading: "Create a free workspace. We email you a 6 digit code to confirm your address, then you install the CLI and plan your first migration." Facts used: verification code by email, 10 minute expiry, workspace setup next, free open source core (brief). Not promised: how fast the email arrives, how long the first run takes (users report about 25 minutes today), or any reply time.

## Field copy table
Note: the required "How did you hear about us" field and the phone field are friction; the recommendation is to make the first optional and remove the second (see the test design), but copy exists for both in case they stay.
| Field | Label | Helper text | Error message |
|---|---|---|---|
| Work email | Work email | "We send a 6 digit code here to confirm it. Use your company address." | "That does not look like an email address. Check for a missing @ or domain, for example name@company.com." |
| Full name | Full name | "Shown to teammates you invite." | "Enter your name so teammates can recognise you." |
| Company name | Company name | "Used to name your workspace. You can change it later." | "Enter your company or team name, for example Acme Platform." |
| Company size (dropdown) | Company size | "So we can show setup guidance that fits a team your size." | "Choose the option closest to your company size." |
| Role (dropdown) | Your role | "So we can point you to the right docs, for example backend engineer or platform lead." | "Choose your role, or Other if none fits." |
| Password | Password | "At least [N] characters (confirm the rule with engineering)." | "That password is too short. Use at least [N] characters." |
| How did you hear about us | How did you hear about us? (optional, recommended) | "A few words are enough, for example a search, a colleague, a post." | "That is longer than 200 characters. Shorten it to a few words." (limit to be confirmed) |
| Phone number (optional) | Phone number (optional) | "Only if you want us to call about a pilot. Leave it empty otherwise." | "That number looks incomplete. Include the country code or leave it empty." |

Form-level error: "We could not create your workspace. Check the fields marked above and try again. If it keeps failing, email [support address, to confirm]."
Social buttons: "Continue with GitHub" (existing). No Google or SSO option exists today, so no copy is written for them.

## Button variants
1. "Create my workspace" (recommended): verb plus outcome, matches what happens next.
2. "Start a shadow run": ties to the product, but the run happens after install, so it overpromises on this step.
3. "Create free workspace": clear on price, but the Cloud plan is paid, so "free" needs the footnote "open source core".
Secondary line under the button: "Next: confirm your email with a 6 digit code (valid for 10 minutes)."

## Consent microcopy (confirm with legal)
- Under the button: "We use your email to create your account and send the verification code. See our Privacy Policy [link, to confirm]."
- Marketing consent: separate checkbox, unticked by default: "Send me product updates and release notes by email. You can unsubscribe at any time."
- No pre-ticked boxes, and the account email about the verification code is not blocked by the marketing choice.

## Thank-you (confirmation) page and email
Page heading: "Check your email for your 6 digit code"
Body: "We sent a code to [email]. Enter it here within 10 minutes. If you do not see it, check spam, or request a new code."
Next action (one): "While you wait: open the quickstart" linking to the docs quickstart (install, init, write a migration, run). Do not state a duration.
Reach a human: "Stuck? Email [support address, to confirm]." The promise of a reply time is omitted because no response time was confirmed.
Confirmation email subject: "Your Lattice verification code"
Two line body: "Your code is [123456]. It expires in 10 minutes. After you confirm, install the CLI with brew, curl or go install (see the quickstart link)."
After verification, the welcome email (currently plain text with one link) should carry the three install methods, the quickstart link and a reply-to address; written in a separate pass.

## Follow-up SLA
Not written. No team response time was confirmed, so none is stated anywhere in this copy. If the team confirms one, add it to the thank-you page and the form promise.

## Tracking events
form_view (page, source utm), field_error (field, error_code), form_submit (method: github or email), thank_you_view, verification_code_resent. These feed the 30 percent submit rate and 83 percent verify rate in the sample, so drop-off can be seen per field.
