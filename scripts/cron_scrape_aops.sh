#!/bin/bash
# Cron script to scrape AoPS AIME answers and import into app
# Runs every 30 minutes

set -e

cd /home/opc/amc10tooly

echo "$(date): Starting AoPS AIME scrape..."

# Run the robust scraper for ALL years (1983-2026)
python3 scrape_aops_robust.py

# Check if we got new data
if [ -f aops_all.json ]; then
    echo "$(date): Scraped data found"
    # Import the data
    python3 import_aops.py aops_all.json
    
    # Check if frontend/index.html changed
    if git diff --quiet frontend/index.html; then
        echo "$(date): No changes to deploy"
    else
        echo "$(date): Changes detected, deploying..."
        git add frontend/index.html aops_all.json
        git commit -m "Auto-update: AoPS AIME answers $(date +%Y-%m-%d)"
        git push
        ./deploy.sh "Auto-update AoPS AIME answers"
    fi
else
    echo "$(date): No data scraped"
fi

echo "$(date): Done"