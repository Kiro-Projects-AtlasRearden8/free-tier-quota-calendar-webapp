# AI Tool Quota Calendar - Status Report

## What Was Built

A local-first static single-page web application for tracking AI tool quota resets and planning big tasks around them. Built for Dylan Asdale of Asdale Dynamics, LLC.

## How to Run

1. Open `index.html` in any modern web browser
2. No server or installation required
3. Add your AI tools with their reset schedules
4. View the weekly calendar
5. Click "Print Weekly Plan" for a printable version

## Verification Results

### Tests
All 10 automated tests pass (100% success rate):
- Daily reset schedule: 3/3 tests pass
- 5-hour reset schedule: 3/3 tests pass  
- Monthly reset schedule: 2/2 tests pass
- Edge cases (leap year, month boundaries): 2/2 tests pass

Run tests: `node test/schedule.test.js`

### Functionality Verified
- localStorage persistence works
- Weekly calendar renders correctly
- Reset calculations accurate for all three schedule types
- Print styling works correctly

### Files Created
- `index.html` - Main application (single file, no dependencies)
- `test/schedule.test.js` - Automated test suite
- `README.md` - Usage documentation
- `LICENSE` - MIT license with copyright notice
- `idea.md` - Quality gate document

## Known Gaps

- No server-side sync (by design - this is local-first)
- No import/export of tool configurations
- No timezone auto-detection (users must enter UTC times)
- No mobile optimization (responsive layout, but not tap-optimized)
- No dark mode

## Credits

Created by **Asdale Dynamics, LLC** - AI education for beginners, by a nurse-turned-AI-author.

## License

MIT License - Copyright (c) 2026 Asdale Dynamics, LLC
