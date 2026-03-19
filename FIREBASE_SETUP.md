# 🔥 Firebase Setup - 5 Minutes to Online Multiplayer!

## Step 1: Create Firebase Account (1 minute)

1. Go to https://console.firebase.google.com/
2. Click "Add project" or "Create a project"
3. Enter project name: `double-agent` (or any name)
4. Disable Google Analytics (not needed)
5. Click "Create project"
6. Wait 30 seconds for it to finish

## Step 2: Enable Realtime Database (1 minute)

1. In left sidebar, click "Realtime Database"
2. Click "Create Database"
3. Choose location closest to you
4. Select "Start in **test mode**" (important!)
5. Click "Enable"

## Step 3: Get Your Config (2 minutes)

1. Click the gear icon ⚙️ next to "Project Overview" (top left)
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon `</>`
5. Enter app nickname: "Double Agent Web"
6. Click "Register app"
7. You'll see a `firebaseConfig` object - **COPY IT**

It looks like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890abcdef"
};
```

## Step 4: Update Your Game (1 minute)

1. Open `Aron123/game.js`
2. Find line ~570 (search for `firebaseConfig`)
3. Replace the placeholder config with YOUR config
4. Save the file

**Before:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBXxXxXxXxXxXxXxXxXxXxXxXxXxXxXxXx",
  authDomain: "your-project.firebaseapp.com",
  ...
```

**After:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", // YOUR real key
  authDomain: "double-agent-abc123.firebaseapp.com", // YOUR real domain
  ...
```

## Step 5: Deploy! (30 seconds)

1. Push your updated code to GitHub
2. GitHub Pages will auto-deploy
3. Done! Your game now has online multiplayer!

---

## ✅ What Works Now:

- ✅ Create Party → Saves to Firebase cloud
- ✅ Join Party → Works from ANY device, ANYWHERE
- ✅ Online Lobbies → Shows all public parties
- ✅ Real-time Updates → Instant sync across all players
- ✅ Kick/Add Players → Updates for everyone
- ✅ Works globally → Players can be anywhere in the world!

---

## 🔒 Security (Optional but Recommended)

After testing, update your database rules:

1. Go to Firebase Console → Realtime Database → Rules
2. Replace with this:

```json
{
  "rules": {
    "parties": {
      "$partyCode": {
        ".read": true,
        ".write": true,
        ".indexOn": ["isPrivate", "timestamp"]
      }
    }
  }
}
```

3. Click "Publish"

---

## 🎮 Testing:

1. Open your game on your phone
2. Create a party
3. Open your game on your computer
4. Join with the code
5. You'll see each other in the lobby!

---

## 💰 Cost:

**FREE FOREVER** for your game!

Firebase free tier includes:
- 1 GB stored data
- 10 GB/month downloads
- 100 simultaneous connections

Your game will use maybe 1% of this. You're good!

---

## ❓ Troubleshooting:

**"Firebase error" in console:**
- Check you copied the ENTIRE config
- Make sure you saved the file
- Clear browser cache and reload

**"Party not found":**
- Make sure database is in "test mode"
- Check the party code is correct
- Verify database URL in config

**Still not working?**
- Open browser console (F12)
- Look for error messages
- Check if you see "✅ Firebase connected!"

---

## 🚀 You're Done!

Your game now has TRUE online multiplayer. Players anywhere in the world can create and join parties!
