# AI Tool Quota Planner

A free, no-API, localStorage-based web app to plan your AI tool usage around quota resets. Maximize your free tiers with a printable weekly schedule.

**By Asdale Dynamics, LLC** | Practical AI tools for everyone

## Overview

This tool helps you track when your favorite AI tools reset their quotas so you can plan when to run large tasks without hitting rate limits or paying for overages.

### Supported Reset Schedules

- **Daily**: Tools that reset at midnight every day (e.g., ChatGPT Plus)
- **5-hour**: Tools that reset every 5 hours (e.g., some free tier APIs)
- **Monthly**: Tools that reset on the 1st of each month

## Usage

### Running the App

Simply open `index.html` in your web browser. No server needed!

```bash
# Open in default browser
open index.html

# Or on Linux
xdg-open index.html

# Or on Windows
start index.html
```

### Adding Tools

1. Enter your tool name (e.g., "ChatGPT", "Claude", "Gemini")
2. Select the reset schedule type
3. Choose a tool type for color-coding
4. Click "Add Tool"

### Viewing Your Schedule

Your weekly schedule appears automatically. The app generates:

- Daily reset slots (all day for daily tools)
- 5-hour reset windows (0:00, 5:00, 10:00, 15:00, 20:00)
- Monthly reset periods

### Printing

Click the "Print Schedule" button to generate a clean printout for your wall or notes.

## Features

- ✅ No API keys required - works offline
- ✅ LocalStorage persistence - your tools stay saved
- ✅ Color-coded badges by tool type
- ✅ Printable weekly schedule
- ✅ Easy to add/remove tools

## Demo

![Demo Screenshot](screenshot.png)

*(No screenshot - this is a simple demo app)*

## For Developers

### Project Structure

```
free-tier-quota-calendar-webapp/
├── index.html      # Main application file
├── README.md       # This file
└── idea.md         # Project idea and justification
```

### Testing

To verify the app works:

```bash
# Open in browser
open index.html

# Verify localStorage persistence by adding tools, closing, and re-opening
```

### Building from Source

This is a static single-page app. No build process needed.

## License

MIT License

Copyright (c) 2026 Asdale Dynamics, LLC

## Credits

Created by [Dylan Asdale](https://dylanasdale.github.io) for **Asdale Dynamics, LLC**

Part of the free AI tools collection for beginner-friendly AI education.

## Disclaimer

This tool is for educational purposes only. Check your AI tool's Terms of Service before automating usage.