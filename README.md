# Housie Multiplayer

## Run (Node 20.19+ or 22.12+)
    npm install
    npm test
    npm run dev:server   # terminal 1
    npm run dev:client   # terminal 2, then open the URL Vite prints

## Phases
- [x] 1. Setup and ticket generator
- [ ] 2. Authentication and profiles (needs MongoDB)
- [ ] 3. Public/private rooms
- [ ] 4. Game UI and manual marking
- [ ] 5. Socket.IO multiplayer
- [ ] 6. Manual and automatic calling
- [ ] 7. Winner validation
- [ ] 8. Voice announcements
- [ ] 9. Prizes and leaderboard
- [ ] 10. History, testing, deployment

## Notes
- Columns may be empty (document: 0-3 per column). Traditional Tambola needs at least 1.
- To decide before Phase 7: tie policy, claim deadline, Four Corners rule.
  Proposed: first valid claim wins; claims open until the game ends;
  corners = first and last numbers of the top and bottom rows.
