# 🌐 PeerJS Setup - Peer-to-Peer Multiplayer!

## What is PeerJS?

PeerJS enables direct peer-to-peer connections between players. No server needed! Players connect directly to each other using WebRTC.

## How It Works

1. **Host creates a party** → Gets a unique peer ID (like "abc-123-def")
2. **Host shares the ID** with friends (via text, Discord, etc.)
3. **Friends join** by entering the ID
4. **Everyone connects** directly to the host
5. **Game syncs** through the host in real-time

## Important Notes

### ✅ Pros:
- **FREE forever** - No server costs
- **No account needed** - Works instantly
- **Global connections** - Works anywhere in the world
- **Real-time sync** - Instant updates

### ⚠️ Limitations:
- **Host must stay connected** - If host leaves, game ends
- **No public lobby list** - Must share codes manually
- **Firewall issues** - Some strict networks may block P2P

## How to Use

### Creating a Party:
1. Click "Create Party"
2. Enter party name and your name
3. Wait for the party code to appear (looks like "abc-123-def")
4. **Share this code** with your friends (copy/paste it)
5. Wait for friends to join
6. Click "Start Party" when ready

### Joining a Party:
1. Get the party code from your friend
2. Click "Join Party"
3. **Paste the exact code** (case-sensitive!)
4. Enter your name
5. Click "Join"
6. You'll see the lobby with all players

## Troubleshooting

### "Connection failed" or stuck on "Connecting..."
- **Check the code** - Make sure it's exactly correct (case-sensitive)
- **Host must be online** - The host needs to stay on the party lobby screen
- **Try refreshing** - Both host and joiner refresh and try again
- **Check firewall** - Some networks block P2P connections

### "Host disconnected"
- The host left or closed their browser
- Host needs to create a new party
- Everyone needs to rejoin with the new code

### Connection is slow
- P2P connections depend on both players' internet speed
- Try using a wired connection instead of WiFi
- Close other apps using bandwidth

## Testing Locally

Want to test on the same device?

1. Open your game in Chrome
2. Create a party, copy the code
3. Open your game in Firefox (or Chrome Incognito)
4. Join with the code
5. Both windows will sync!

## Deployment

Works on:
- ✅ GitHub Pages
- ✅ Netlify
- ✅ Vercel
- ✅ Any static hosting

Just deploy and share the link!

## Technical Details

- Uses PeerJS library (built on WebRTC)
- STUN servers: Google and Twilio (free)
- Direct peer-to-peer data channels
- No data goes through a server (except initial handshake)

## Privacy

- Your game data is sent directly between players
- No data is stored on any server
- Connections are encrypted (WebRTC default)

---

## 🎮 You're Ready!

Your game now has true peer-to-peer multiplayer. Create a party, share the code, and play with friends anywhere!
