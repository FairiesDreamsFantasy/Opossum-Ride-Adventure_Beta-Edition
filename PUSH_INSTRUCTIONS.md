# Pushing Opossum Ride Adventure (Beta Edition) to GitHub

If direct `git push` to `https://github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition.git` fails or prompts for authentication, it is because GitHub requires a **Personal Access Token (PAT)** with `repo` scope instead of your account password when pushing over HTTPS.

## Step-by-Step Push Instructions

1. **Generate a Personal Access Token on GitHub**:
   - Go to GitHub -> Settings -> Developer Settings -> Personal Access Tokens -> Tokens (classic) or Fine-grained tokens.
   - Generate a token with repository permissions (`repo` scope).
   - Copy your token.

2. **Configure Git Credential or Push with Token**:
   Run the following command in your terminal, replacing `YOUR_PAT_TOKEN` with your actual GitHub token:

   ```bash
   git push https://YOUR_PAT_TOKEN@github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition.git main --force
   ```

   Alternatively, configure remote push URL with your token:
   ```bash
   git remote set-url beta-edition https://YOUR_PAT_TOKEN@github.com/FairiesDreamsFantasy/Opossum-Ride-Adventure_Beta-Edition.git
   git push beta-edition main --force
   ```
