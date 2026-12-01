# DevFolio Engine

A modular, config-driven **Open-Source Developer Portfolio Template** built with **HTML5, CSS Design Tokens, Vanilla JavaScript, TypeScript interfaces, Python config validation, and Shell automation**. Designed so any developer can fork it, edit one configuration file, and deploy immediately to GitHub Pages or Vercel.

## Features
- **Single-File Customization**: Update `src/data/profile.config.js` to populate your bio, socials, tech stack, and featured projects.
- **Interactive Web Terminal**: Visitors can query `help`, `whoami`, `skills`, `projects`, and `socials` inside a simulated shell.
- **Dynamic Tag Filtering**: Instant client-side filtering across project technologies.
- **Live GitHub API Sync**: Automatically pulls and displays your latest public repositories.
- **Dark / Light Theme Tokens**: Powered by semantic CSS custom properties in `assets/css/tokens.css`.

## Project Structure

    devfolio-engine/
    ├── index.html                 # Main semantic entry point
    ├── assets/
    │   └── css/
    │       ├── tokens.css         # Theme color & typography variables
    │       ├── layout.css         # Responsive grid & sticky navbar
    │       └── components.css     # Cards, filter pills & terminal UI
    ├── src/
    │   ├── data/
    │   │   └── profile.config.js  # User portfolio configuration
    │   ├── js/
    │   │   ├── main.js            # DOM hydration & tag filtering
    │   │   ├── github-sync.js     # Live GitHub REST API integration
    │   │   └── terminal.js        # Interactive shell emulator
    │   └── ts/
    │       └── portfolio.types.ts # TypeScript schema definitions
    ├── tools/
    │   └── validate_config.py     # Python configuration validator
    └── scripts/
        └── build-check.sh         # Pre-deployment verification script

## Quick Customization (For Anyone Forking This Repo)
1. Fork or clone this repository.
2. Edit `src/data/profile.config.js` with your own name, links, skills, and projects.
3. Run `bash scripts/build-check.sh` to verify your configuration.
4. Enable **GitHub Pages** (`Settings -> Pages -> Branch: master / root`) to publish live.
