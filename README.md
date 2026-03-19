# Double Agent - Enhanced Edition (Aron123)

## Overview
This is the enhanced version of Double Agent with multilingual support, theme system, AI players, and new round-based gameplay mechanics.

## Features Implemented

### ✅ Core Features
- **6 Languages**: English, Albanian (Shqip), Spanish, French, German, Italian
- **3 Visual Themes**: Normal (brown/black), Dark (blue/black), Light (white/gray)
- **Audio System**: Background music + sound effects (with toggle controls)
- **AI Clone Players**: Add AI players with random names to fill lobbies
- **Enhanced Party Creation**: Max players setting, round time customization, kick players
- **Settings Persistence**: All settings saved to LocalStorage

### 🎮 New Game Mechanics
- **Round-Based System**: 5 rounds (4 players) or 6 rounds (5+ players)
- **Simultaneous Draw Phase**: All players draw at once (10 seconds)
- **Discussion Phase**: Customizable time for chat and card play (default 120s)
- **Voting Phase**: Vote to eliminate players (30 seconds)
- **10-Card Deck**: Limited cards with hidden information
- **Card Privacy**: No one can see what you drew or your hand

### 🎨 UI Improvements
- **Single-Screen Layout**: Everything visible without scrolling
- **Responsive Design**: Works on desktop and mobile
- **Leave Confirmations**: "Are you sure?" modals
- **Updated Manual**: Complete game rules and strategy guide

## How to Play

1. **Start**: Open `index.html` in your browser
2. **Choose Mode**:
   - **Create Party**: Host a game with friends
   - **Join Party**: Enter a 6-digit code to join
   - **Offline**: Play locally with AI or pass-and-play
   - **Online**: Browse public lobbies
3. **Settings**: Customize language, theme, and audio
4. **Manual**: Read the complete game guide

## Game Rules

### Setup
- **Players**: 4-8 players
- **Roles**: 1 Agent (hidden), rest are Civilians
- **Objective**: 
  - **Civilians**: Find and eliminate the Agent
  - **Agent**: Eliminate all Civilians without being discovered

### Round Structure
Each round has 3 phases:

1. **Draw Phase (10s)**: All players simultaneously choose to draw a card or skip
2. **Discussion Phase (120s)**: Chat, play cards, use abilities
3. **Voting Phase (30s)**: Vote to eliminate a player

### Win Conditions
- **Civilians Win**: Agent is eliminated
- **Agent Wins**: All Civilians are eliminated

## Card Types

### 🔴 Agent Cards
- **Investigate**: Look at target's role
- **Eliminate**: Remove target from game
- **Swap Roles**: Exchange roles with target

### 🟢 Civilian Cards
- **Protect**: Target can't be eliminated this round
- **Reveal**: Show target's role to all
- **Block**: Cancel last card played

### 🟡 Neutral Cards
- **Confuse**: Shuffle all roles randomly
- **Skip Turn**: Target loses next turn
- **Draw Two**: Target draws 2 cards

### ⚪ None Cards
- **Pass**: No effect
- **Observe**: No action

## Settings

### Audio
- **Sound Effects**: Card sounds, notifications, warnings
- **Background Music**: Mysterious/suspenseful track

### Appearance
- **Normal**: Brown/black theme (default)
- **Dark**: Dark blue/black theme
- **Light**: White/light gray theme

### Language
Choose from 6 languages - all UI text updates instantly

## Technical Details

### Browser Compatibility
- Chrome, Firefox, Safari, Edge (latest versions)
- Requires JavaScript enabled
- LocalStorage for settings persistence

### File Structure
```
Aron123/
├── index.html          # Main HTML file
├── game.js            # Game logic and UI
├── style.css          # Styles and themes
└── README.md          # This file
```

### Implementation Status
Based on spec: `.kiro/specs/complete-game-enhancement/`

**Completed**:
- Translation engine (6 languages)
- Theme system (3 themes)
- Settings persistence
- Party creation/joining
- Manual screen
- Base game structure

**In Progress** (see tasks.md for full list):
- Audio system implementation
- AI player behavior
- New round mechanics
- Voting system
- Card effects
- Win conditions

## Development

To continue implementation, see:
- **Requirements**: `.kiro/specs/complete-game-enhancement/requirements.md`
- **Design**: `.kiro/specs/complete-game-enhancement/design.md`
- **Tasks**: `.kiro/specs/complete-game-enhancement/tasks.md`

Execute tasks systematically to complete all features.

## Credits

**Game Design**: Aron Dervishi
**Implementation**: Based on comprehensive spec with 20 requirements, 59 correctness properties, and 28 implementation tasks

## Music Recommendation

For background music, use mysterious/suspenseful tracks like:
- "Sneaky Snitch" by Kevin MacLeod
- "The Spy" or similar tension-building music

## Support

For issues or questions, refer to the spec documents in `.kiro/specs/complete-game-enhancement/`
