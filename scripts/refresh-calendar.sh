#!/usr/bin/env bash
set -euo pipefail
# Fetch only the aggregate calendar shown on the public portfolio.
calendar_file=src/lib/contributions.json
temp_file=$(mktemp)
trap 'rm -f "$temp_file"' EXIT
gh api graphql -f query='query { user(login:"codebyvimal"){ contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }' --jq '.data.user.contributionsCollection.contributionCalendar' |
  jq -ce 'select(.weeks | length > 0) | {total: .totalContributions, start: .weeks[0].contributionDays[0].date, weeks: [.weeks[].contributionDays | map(.contributionLevel as $level | [.contributionCount, (["NONE","FIRST_QUARTILE","SECOND_QUARTILE","THIRD_QUARTILE","FOURTH_QUARTILE"] | index($level))])]}' > "$temp_file"
cp "$temp_file" "$calendar_file"
