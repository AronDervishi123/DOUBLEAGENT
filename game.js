/**
 * DOUBLE AGENT - Enhanced Edition
 * Complete game with multilingual support, themes, audio, AI players, and new round-based gameplay
 */

// ============================================================================
// Translations (6 Languages)
// ============================================================================

const Translations = {
  en: {
    title: 'DOUBLE AGENT',
    byAuthor: 'By Aron Dervishi',
    tapToPlay: 'TAP TO PLAY',
    chooseOption: 'Choose an option:',
    createParty: 'Create Party',
    joinParty: 'Join Party',
    manual: 'Manual',
    offline: 'Offline',
    online: 'Online',
    settings: 'Settings',
    backToMenu: 'Back to Menu',
    save: 'Save',
    soundEffects: 'Sound Effects',
    backgroundMusic: 'Background Music',
    appearance: 'Appearance',
    language: 'Language',
    normal: 'Normal',
    dark: 'Dark',
    light: 'Light',
    settingsSaved: 'Settings saved!',
    partyName: 'Party Name',
    yourName: 'Your Name',
    privacy: 'Privacy',
    private: 'Private',
    public: 'Public',
    maxPlayers: 'Max Players',
    roundTime: 'Round Time (seconds)',
    createPartyBtn: 'Create Party',
    partyCode: 'Party Code',
    players: 'Players',
    startParty: 'Start Party',
    leaveParty: 'Leave Party',
    addClone: 'Add AI Clone',
    kick: 'Kick',
    waiting: 'Waiting for host...',
    needPlayers: 'Need 3+ players',
    chosenOne: 'YOU ARE THE CHOSEN ONE',
    joinCode: 'Party Code',
    join: 'Join',
    noLobbies: 'No public lobbies',
    round: 'Round',
    cardDrawPhase: 'Draw Phase',
    discussionPhase: 'Discussion Phase',
    votingPhase: 'Voting Phase',
    drawCard: 'Draw Card',
    skip: 'Skip',
    chat: 'Chat',
    send: 'Send',
    typeMessage: 'Type message...',
    areYouSure: 'Are you sure?',
    yes: 'Yes',
    no: 'No',
    agentWins: 'AGENT WINS!',
    civiliansWin: 'CIVILIANS WIN!',
    eliminated: 'Eliminated',
    agent: 'Agent',
    civilian: 'Civilian',
    vote: 'Vote',
    cardsLeft: 'Cards Left',
    protected: 'Protected',
    active: 'Active',
  },
  sq: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Nga Aron Dervishi',
    tapToPlay: 'PREK PËR TË LUAJTUR',
    chooseOption: 'Zgjidh një opsion:',
    createParty: 'Krijo Parti',
    joinParty: 'Bashkohu në Parti',
    manual: 'Manuali',
    offline: 'Jashtë linje',
    online: 'Në linjë',
    settings: 'Cilësimet',
    backToMenu: 'Kthehu në Menu',
    save: 'Ruaj',
    soundEffects: 'Efektet e zërit',
    backgroundMusic: 'Muzikë në sfond',
    appearance: 'Pamja',
    language: 'Gjuha',
    normal: 'Normale',
    dark: 'Errët',
    light: 'E çelët',
    settingsSaved: 'Cilësimet u ruajtën!',
    partyName: 'Emri i Partisë',
    yourName: 'Emri Yt',
    privacy: 'Privatësia',
    private: 'Private',
    public: 'Publike',
    maxPlayers: 'Lojtarë Maksimum',
    roundTime: 'Koha e Raundës (sekonda)',
    createPartyBtn: 'Krijo Parti',
    partyCode: 'Kodi i Partisë',
    players: 'Lojtarët',
    startParty: 'Fillo Partinë',
    leaveParty: 'Dil nga Partia',
    addClone: 'Shto AI Klon',
    kick: 'Përjashto',
    waiting: 'Duke pritur host-in...',
    needPlayers: 'Duhen 3+ lojtarë',
    joinCode: 'Kodi i Partisë',
    join: 'Bashkohu',
    noLobbies: 'Nuk ka parti publike',
    round: 'Raundi',
    cardDrawPhase: 'Faza e Tërheqjes',
    discussionPhase: 'Faza e Diskutimit',
    votingPhase: 'Faza e Votimit',
    drawCard: 'Tërheq Kartë',
    skip: 'Kalo',
    chat: 'Bisedë',
    send: 'Dërgo',
    typeMessage: 'Shkruaj mesazh...',
    areYouSure: 'Je i sigurt?',
    yes: 'Po',
    no: 'Jo',
    agentWins: 'AGJENTI FITON!',
    civiliansWin: 'CIVILËT FITOJNË!',
    eliminated: 'Eliminuar',
    agent: 'Agjent',
    civilian: 'Civil',
    vote: 'Voto',
    cardsLeft: 'Karta të Mbetura',
    protected: 'I Mbrojtur',
    active: 'Aktiv',
  },
  es: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Por Aron Dervishi',
    tapToPlay: 'TOCA PARA JUGAR',
    chooseOption: 'Elige una opción:',
    createParty: 'Crear Sala',
    joinParty: 'Unirse a Sala',
    manual: 'Manual',
    offline: 'Sin conexión',
    online: 'En línea',
    settings: 'Ajustes',
    backToMenu: 'Volver al Menú',
    save: 'Guardar',
    soundEffects: 'Efectos de sonido',
    backgroundMusic: 'Música de fondo',
    appearance: 'Apariencia',
    language: 'Idioma',
    normal: 'Normal',
    dark: 'Oscuro',
    light: 'Claro',
    settingsSaved: '¡Ajustes guardados!',
    partyName: 'Nombre de Sala',
    yourName: 'Tu Nombre',
    privacy: 'Privacidad',
    private: 'Privada',
    public: 'Pública',
    maxPlayers: 'Jugadores Máximos',
    roundTime: 'Tiempo de Ronda (segundos)',
    createPartyBtn: 'Crear Sala',
    partyCode: 'Código de Sala',
    players: 'Jugadores',
    startParty: 'Iniciar Sala',
    leaveParty: 'Salir de Sala',
    addClone: 'Añadir IA',
    kick: 'Expulsar',
    waiting: 'Esperando al anfitrión...',
    needPlayers: 'Se necesitan 3+ jugadores',
    joinCode: 'Código de Sala',
    join: 'Unirse',
    noLobbies: 'No hay salas públicas',
    round: 'Ronda',
    cardDrawPhase: 'Fase de Robo',
    discussionPhase: 'Fase de Discusión',
    votingPhase: 'Fase de Votación',
    drawCard: 'Robar Carta',
    skip: 'Saltar',
    chat: 'Chat',
    send: 'Enviar',
    typeMessage: 'Escribe mensaje...',
    areYouSure: '¿Estás seguro?',
    yes: 'Sí',
    no: 'No',
    agentWins: '¡EL AGENTE GANA!',
    civiliansWin: '¡LOS CIVILES GANAN!',
    eliminated: 'Eliminado',
    agent: 'Agente',
    civilian: 'Civil',
    vote: 'Votar',
    cardsLeft: 'Cartas Restantes',
    protected: 'Protegido',
    active: 'Activo',
  },
  fr: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Par Aron Dervishi',
    tapToPlay: 'APPUYEZ POUR JOUER',
    chooseOption: 'Choisissez:',
    createParty: 'Créer Partie',
    joinParty: 'Rejoindre',
    manual: 'Manuel',
    offline: 'Hors ligne',
    online: 'En ligne',
    settings: 'Paramètres',
    backToMenu: 'Retour',
    save: 'Enregistrer',
    soundEffects: 'Effets sonores',
    backgroundMusic: 'Musique',
    appearance: 'Apparence',
    language: 'Langue',
    normal: 'Normal',
    dark: 'Sombre',
    light: 'Clair',
    settingsSaved: 'Paramètres enregistrés!',
    partyName: 'Nom',
    yourName: 'Votre Nom',
    privacy: 'Confidentialité',
    private: 'Privée',
    public: 'Publique',
    maxPlayers: 'Joueurs Max',
    roundTime: 'Temps (secondes)',
    createPartyBtn: 'Créer',
    partyCode: 'Code',
    players: 'Joueurs',
    startParty: 'Démarrer',
    leaveParty: 'Quitter',
    addClone: 'Ajouter IA',
    kick: 'Exclure',
    waiting: 'En attente...',
    needPlayers: '3+ joueurs requis',
    joinCode: 'Code',
    join: 'Rejoindre',
    noLobbies: 'Aucune partie',
    round: 'Tour',
    cardDrawPhase: 'Phase Pioche',
    discussionPhase: 'Discussion',
    votingPhase: 'Vote',
    drawCard: 'Piocher',
    skip: 'Passer',
    chat: 'Chat',
    send: 'Envoyer',
    typeMessage: 'Message...',
    areYouSure: 'Êtes-vous sûr?',
    yes: 'Oui',
    no: 'Non',
    agentWins: 'AGENT GAGNE!',
    civiliansWin: 'CIVILS GAGNENT!',
    eliminated: 'Éliminé',
    agent: 'Agent',
    civilian: 'Civil',
    vote: 'Voter',
    cardsLeft: 'Cartes',
    protected: 'Protégé',
    active: 'Actif',
  },
  de: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Von Aron Dervishi',
    tapToPlay: 'TIPPEN ZUM SPIELEN',
    chooseOption: 'Wähle:',
    createParty: 'Party Erstellen',
    joinParty: 'Beitreten',
    manual: 'Anleitung',
    offline: 'Offline',
    online: 'Online',
    settings: 'Einstellungen',
    backToMenu: 'Zurück',
    save: 'Speichern',
    soundEffects: 'Soundeffekte',
    backgroundMusic: 'Musik',
    appearance: 'Aussehen',
    language: 'Sprache',
    normal: 'Normal',
    dark: 'Dunkel',
    light: 'Hell',
    settingsSaved: 'Gespeichert!',
    partyName: 'Name',
    yourName: 'Dein Name',
    privacy: 'Privatsphäre',
    private: 'Privat',
    public: 'Öffentlich',
    maxPlayers: 'Max Spieler',
    roundTime: 'Zeit (Sekunden)',
    createPartyBtn: 'Erstellen',
    partyCode: 'Code',
    players: 'Spieler',
    startParty: 'Starten',
    leaveParty: 'Verlassen',
    addClone: 'KI Hinzufügen',
    kick: 'Kicken',
    waiting: 'Warte...',
    needPlayers: '3+ Spieler',
    joinCode: 'Code',
    join: 'Beitreten',
    noLobbies: 'Keine Partys',
    round: 'Runde',
    cardDrawPhase: 'Ziehphase',
    discussionPhase: 'Diskussion',
    votingPhase: 'Abstimmung',
    drawCard: 'Ziehen',
    skip: 'Überspringen',
    chat: 'Chat',
    send: 'Senden',
    typeMessage: 'Nachricht...',
    areYouSure: 'Bist du sicher?',
    yes: 'Ja',
    no: 'Nein',
    agentWins: 'AGENT GEWINNT!',
    civiliansWin: 'ZIVILISTEN GEWINNEN!',
    eliminated: 'Eliminiert',
    agent: 'Agent',
    civilian: 'Zivilist',
    vote: 'Abstimmen',
    cardsLeft: 'Karten',
    protected: 'Geschützt',
    active: 'Aktiv',
  },
  it: {
    title: 'DOUBLE AGENT',
    byAuthor: 'Di Aron Dervishi',
    tapToPlay: 'TOCCA PER GIOCARE',
    chooseOption: 'Scegli:',
    createParty: 'Crea Partita',
    joinParty: 'Unisciti',
    manual: 'Manuale',
    offline: 'Offline',
    online: 'Online',
    settings: 'Impostazioni',
    backToMenu: 'Torna',
    save: 'Salva',
    soundEffects: 'Effetti sonori',
    backgroundMusic: 'Musica',
    appearance: 'Aspetto',
    language: 'Lingua',
    normal: 'Normale',
    dark: 'Scuro',
    light: 'Chiaro',
    settingsSaved: 'Salvato!',
    partyName: 'Nome',
    yourName: 'Tuo Nome',
    privacy: 'Privacy',
    private: 'Privata',
    public: 'Pubblica',
    maxPlayers: 'Giocatori Max',
    roundTime: 'Tempo (secondi)',
    createPartyBtn: 'Crea',
    partyCode: 'Codice',
    players: 'Giocatori',
    startParty: 'Inizia',
    leaveParty: 'Lascia',
    addClone: 'Aggiungi IA',
    kick: 'Espelli',
    waiting: 'In attesa...',
    needPlayers: '3+ giocatori',
    joinCode: 'Codice',
    join: 'Unisciti',
    noLobbies: 'Nessuna partita',
    round: 'Turno',
    cardDrawPhase: 'Fase Pesca',
    discussionPhase: 'Discussione',
    votingPhase: 'Votazione',
    drawCard: 'Pesca',
    skip: 'Salta',
    chat: 'Chat',
    send: 'Invia',
    typeMessage: 'Messaggio...',
    areYouSure: 'Sei sicuro?',
    yes: 'Sì',
    no: 'No',
    agentWins: 'AGENTE VINCE!',
    civiliansWin: 'CIVILI VINCONO!',
    eliminated: 'Eliminato',
    agent: 'Agente',
    civilian: 'Civile',
    vote: 'Vota',
    cardsLeft: 'Carte',
    protected: 'Protetto',
    active: 'Attivo',
  },
};

function t(key) {
  const lang = GameState.settings.language || 'en';
  return Translations[lang]?.[key] || Translations.en[key] || key;
}

// ============================================================================
// PeerJS Configuration (P2P Networking)
// ============================================================================

let peer = null;
let hostConnection = null;
let peerConnections = [];

function initPeer(isHost = false) {
  if (peer) return;
  
  try {
    // Create peer with random ID or use existing
    const peerId = isHost ? generatePartyCode() : null;
    peer = new Peer(peerId, {
      debug: 2,
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:global.stun.twilio.com:3478' }
        ]
      }
    });
    
    peer.on('open', (id) => {
      console.log('✅ Peer connected! ID:', id);
      // store our local peer id for mapping
      GameState.localPeerId = id;
      if (isHost) {
        // host is player 1 locally
        GameState.localPlayerId = 1;
        GameState.party.code = id;
      }
    });
    
    peer.on('error', (err) => {
      console.error('❌ Peer error:', err);
      alert('Connection error: ' + err.type);
    });
    
    if (isHost) {
      setupHostListeners();
    }
    
  } catch (e) {
    console.error('❌ PeerJS error:', e.message);
    alert('Failed to initialize P2P: ' + e.message);
  }
}

function setupHostListeners() {
  peer.on('connection', (conn) => {
    console.log('👤 New player connecting:', conn.peer);
    
    conn.on('open', () => {
      console.log('✅ Player connected:', conn.peer);
      peerConnections.push(conn);
      
      // Send current party state to new player
      conn.send({
        type: 'party_state',
        party: GameState.party
      });
    });
    
    conn.on('data', (data) => {
      console.log('📦 Received from player:', data);
      handlePeerMessage(data, conn);
    });
    
    conn.on('close', () => {
      console.log('👋 Player disconnected:', conn.peer);
      peerConnections = peerConnections.filter(c => c !== conn);
      // Remove player from party
      const playerIndex = GameState.party.players.findIndex(p => p.peerId === conn.peer);
      if (playerIndex !== -1) {
        GameState.party.players.splice(playerIndex, 1);
        broadcastPartyUpdate();
        if (GameState.screen === 'party_lobby') {
          renderPartyLobby();
        }
      }
    });
  });
}

function handlePeerMessage(data, conn) {
  if (data.type === 'join_request') {
    // Assign a unique ID that won't collide even if messages arrive out of order
    const assignedId = Date.now() + Math.floor(Math.random() * 1000);
    const newPlayer = {
      id: assignedId,
      name: data.name,
      isHost: false,
      isAI: false,
      peerId: conn.peer
    };
    
    GameState.party.players.push(newPlayer);

    // Tell THIS specific client exactly which player they are
    if (conn.open) {
      conn.send({
        type: 'join_confirmed',
        playerId: assignedId,
        party: GameState.party
      });
    }

    // Tell everyone else the party updated
    peerConnections.forEach(c => {
      if (c !== conn && c.open) {
        c.send({ type: 'party_update', party: GameState.party });
      }
    });
    
    if (GameState.screen === 'party_lobby') {
      renderPartyLobby();
    }
  } else if (data.type === 'kicked') {
    // Player has been kicked
    showKickedNotification();
  } else if (data.type === 'chat_message') {
    // Received chat message
    addChatMessage(data.sender, data.text);
    if (GameState.screen === 'game') {
      renderGame();
    }
    // If host, relay to all other clients
    if (GameState.party.isHost) {
      peerConnections.forEach(c => {
        if (c !== conn && c.open) {
          c.send(data);
        }
      });
    }
  } else if (data.type === 'game_action') {
    // Handle game actions (draw, vote, card play, etc.)
    handleGameAction(data);
  }
}

function broadcastPartyUpdate() {
  const message = {
    type: 'party_update',
    party: GameState.party
  };
  
  peerConnections.forEach(conn => {
    if (conn.open) {
      conn.send(message);
    }
  });
}

function broadcastToAll(message) {
  if (GameState.party.isHost) {
    // Host broadcasts to all clients
    peerConnections.forEach(conn => {
      if (conn.open) {
        conn.send(message);
      }
    });
  } else {
    // Client sends to host
    if (hostConnection && hostConnection.open) {
      hostConnection.send(message);
    }
  }
}

function connectToPeer(peerId, playerName, callback) {
  console.log('🔗 Connecting to peer:', peerId);
  
  const conn = peer.connect(peerId);
  hostConnection = conn;
  
  conn.on('open', () => {
    console.log('✅ Connected to host!');
    
    // Send join request
    conn.send({
      type: 'join_request',
      name: playerName
    });
  });
  
  conn.on('data', (data) => {
    console.log('📦 Received from host:', data);
    
    if (data.type === 'join_confirmed') {
      // Host confirmed our join and told us exactly who we are
      GameState.localPlayerId = data.playerId;
      GameState.party = data.party;
      GameState.party.isHost = false;
      console.log('✅ Join confirmed! My player ID:', GameState.localPlayerId);
      if (GameState.screen === 'party_lobby') {
        renderPartyLobby();
      }
      callback(true);
    } else if (data.type === 'party_state' || data.type === 'party_update') {
      GameState.party = data.party;
      GameState.party.isHost = false;

      // Only fall back to peer ID matching if we don't already have our ID
      if (!GameState.localPlayerId && GameState.localPeerId) {
        const me = GameState.party.players.find(pl => pl.peerId === GameState.localPeerId || pl.peerId === String(GameState.localPeerId));
        if (me) {
          GameState.localPlayerId = me.id;
          console.log('🔎 Fallback mapped local player id:', GameState.localPlayerId);
        }
      }
      
      if (GameState.screen === 'party_lobby') {
        renderPartyLobby();
      }
      
      if (data.type === 'party_state') {
        callback(true);
      }
    } else if (data.type === 'kicked') {
      // Player has been kicked
      showKickedNotification();
    } else if (data.type === 'game_start') {
      // Host started the game
      handleGameStart(data);
    } else if (data.type === 'chat_message') {
      // Received chat message
      addChatMessage(data.sender, data.text);
      if (GameState.screen === 'game') {
        renderGame();
      }
    } else if (data.type === 'game_action') {
      // Handle game actions
      handleGameAction(data);
    }
  });
  
  conn.on('error', (err) => {
    console.error('❌ Connection error:', err);
    callback(false, 'Connection failed');
  });
  
  conn.on('close', () => {
    console.log('👋 Disconnected from host');
    alert('Host disconnected. Returning to menu.');
    backToHome();
  });
}

// ============================================================================
// AI Names
// ============================================================================

const AI_NAMES = [
  'Alex', 'Sam', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery',
  'Quinn', 'Blake', 'Drew', 'Sage', 'Rowan', 'Kai', 'Phoenix', 'River'
];

function generateAIName() {
  const usedNames = GameState.party.players.map(p => p.name);
  const availableNames = AI_NAMES.filter(name => !usedNames.includes(`AI ${name}`));
  if (availableNames.length === 0) return `AI ${Math.floor(Math.random() * 1000)}`;
  return `AI ${availableNames[Math.floor(Math.random() * availableNames.length)]}`;
}

// ============================================================================
// Game State
// ============================================================================

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 8;
const DECK_SIZE = 20;
const TOTAL_ROUNDS = 4;

const GameState = {
  screen: 'splash',
  players: [],
  currentRound: 1,
  // local identifiers for this client
  localPeerId: null,
  localPlayerId: null,
  totalRounds: 5,
  deck: [],
  discardPile: [],
  roundPhase: 'draw',
  phaseTimer: 10,
  timerInterval: null,
  chat: [],
  votes: {},
  drawDecisions: {},
  
  party: {
    code: null,
    name: null,
    isHost: false,
    isPrivate: true,
    maxPlayers: 8,
    roundTime: 120,
    players: [],
  },
  
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    theme: 'normal',
    language: 'en',
  },
};

// ============================================================================
// Card Definitions
// ============================================================================

const CardTypes = [
  { title: 'Investigate', desc: 'Look at target player\'s role' },
  { title: 'Eliminate', desc: 'Remove target player from game' },
  { title: 'Swap Roles', desc: 'Exchange roles with target' },
  { title: 'Protect', desc: 'Target cannot be eliminated' },
  { title: 'Reveal', desc: 'Show target\'s role to all' },
  { title: 'Block', desc: 'Cancel last card played' },
  { title: 'Confuse', desc: 'Shuffle all roles' },
  { title: 'Skip Turn', desc: 'Target loses next turn' },
  { title: 'Draw Two', desc: 'Target draws 2 cards' },
  { title: 'Pass', desc: 'No effect' },
  { title: 'Spy', desc: 'See target\'s hand' },
  { title: 'Steal', desc: 'Take random card from target' },
  { title: 'Mirror', desc: 'Copy last card played' },
  { title: 'Shield', desc: 'Block next card against you' },
  { title: 'Expose', desc: 'Force target to reveal a card' },
  { title: 'Silence', desc: 'Target cannot chat next phase' },
  { title: 'Double Vote', desc: 'Your vote counts twice' },
  { title: 'Redirect', desc: 'Change target of last card' },
  { title: 'Heal', desc: 'Revive eliminated player' },
  { title: 'Chaos', desc: 'Random effect on random player' },
];

// ============================================================================
// Initialize & Load Settings
// ============================================================================

function loadSettings() {
  try {
    const saved = localStorage.getItem('doubleAgentSettings');
    if (saved) {
      const settings = JSON.parse(saved);
      GameState.settings = { ...GameState.settings, ...settings };
      applyTheme(GameState.settings.theme);
    }
  } catch (e) {
    console.error('Failed to load settings:', e);
  }
}

function saveSettings() {
  try {
    localStorage.setItem('doubleAgentSettings', JSON.stringify(GameState.settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

function applyTheme(theme) {
  document.body.className = `theme-${theme}`;
  GameState.settings.theme = theme;
}

// ============================================================================
// Splash Screen
// ============================================================================

function renderSplash() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="splash-screen" onclick="goToHome()">
      <div class="splash-content">
        <div class="splash-title">${t('title')}</div>
        <div class="splash-subtitle">${t('byAuthor')}</div>
        <div class="splash-tap">${t('tapToPlay')}</div>
      </div>
    </div>
  `;
}

function goToHome() {
  GameState.screen = 'home';
  renderHome();
}

// ============================================================================
// Home Screen
// ============================================================================

function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="home-screen">
      <div class="home-title">${t('title')}</div>
      <div class="home-panel">
        <div class="home-hint">${t('chooseOption')}</div>
        
        <div class="button-row">
          <button class="home-btn primary" onclick="showPlayMenu()">Play</button>
        </div>
        
        <div class="button-row">
          <button class="home-btn" onclick="goToManual()">${t('manual')}</button>
          <button class="home-btn" onclick="showSettings()">${t('settings')}</button>
        </div>
      </div>
    </div>
  `;
}

function showPlayMenu() {
  GameState.screen = 'play_menu';
  renderPlayMenu();
}

function renderPlayMenu() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="home-screen">
      <div class="home-title">${t('title')}</div>
      <div class="home-panel">
        <div class="home-hint">Choose how to play:</div>
        
        <div class="button-row">
          <button class="home-btn primary" onclick="showCreateParty()">${t('createParty')}</button>
          <button class="home-btn" onclick="showJoinParty()">${t('joinParty')}</button>
        </div>
        
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

function showCreateParty() {
  GameState.screen = 'create_party';
  renderCreateParty();
}

function showJoinParty() {
  GameState.screen = 'join_party';
  renderJoinParty();
}

function goToManual() {
  GameState.screen = 'manual';
  renderManual();
}

function goToOffline() {
  GameState.screen = 'setup';
  renderSetup();
}

function showOnlineMessage() {
  GameState.screen = 'online_lobbies';
  renderOnlineLobbies();
}

function showSettings() {
  GameState.screen = 'settings';
  renderSettings();
}

// ============================================================================
// Manual Screen
// ============================================================================

function renderManual() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="manual-screen">
      <div class="panel">
        <div class="panel-title">${t('manual')}</div>
        
        <div style="max-height: 60vh; overflow-y: auto; padding: 10px;">
          <h3>Game Overview</h3>
          <p>Double Agent is a social deduction game where players must identify the hidden Agent before it's too late.</p>
          
          <h3>Setup</h3>
          <p><strong>Players:</strong> 3-8 players</p>
          <p><strong>Roles:</strong> One Agent, rest are Civilians</p>
          <p><strong>Deck:</strong> Only 10 cards total</p>
          <p><strong>Rounds:</strong> 5 rounds (4 players) or 6 rounds (5+ players)</p>
          
          <h3>Round Structure</h3>
          <p><strong>Draw Phase (10 seconds):</strong> All players simultaneously choose to draw a card or skip. No one can see if you drew or skipped.</p>
          <p><strong>Discussion Phase (2 minutes):</strong> Players chat, play cards, and discuss who might be the Agent.</p>
          <p><strong>Voting Phase (30 seconds):</strong> Everyone votes to eliminate one player.</p>
          
          <h3>Important Rules</h3>
          <p>• Cards are private - no one sees your hand or if you drew</p>
          <p>• Only 10 cards in the deck for the entire game</p>
          <p>• Final round with 4 players: only 2 can draw</p>
          <p>• All drawing happens simultaneously (no turns)</p>
          <p>• After each round, vote to eliminate someone</p>
          
          <h3>Win Conditions</h3>
          <p><strong>Civilians Win:</strong> Eliminate the Agent</p>
          <p><strong>Agent Wins:</strong> Eliminate all Civilians</p>
          
          <h3>Card Effects</h3>
          <p><strong>Investigate:</strong> See target's role</p>
          <p><strong>Eliminate:</strong> Remove target from game</p>
          <p><strong>Protect:</strong> Target can't be eliminated</p>
          <p><strong>Reveal:</strong> Show target's role to all</p>
          <p><strong>Swap Roles:</strong> Exchange roles with target</p>
        </div>
        
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

// ============================================================================
// Settings Screen
// ============================================================================

function renderSettings() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="settings-screen">
      <div class="panel">
        <div class="panel-title">${t('settings')}</div>
        
        <div class="settings-section">
          <h3>${t('appearance')}</h3>
          <div class="theme-buttons">
            <button class="theme-btn ${GameState.settings.theme === 'normal' ? 'active' : ''}" onclick="changeTheme('normal')">${t('normal')}</button>
            <button class="theme-btn ${GameState.settings.theme === 'dark' ? 'active' : ''}" onclick="changeTheme('dark')">${t('dark')}</button>
            <button class="theme-btn ${GameState.settings.theme === 'light' ? 'active' : ''}" onclick="changeTheme('light')">${t('light')}</button>
          </div>
        </div>
        
        <div class="settings-section">
          <h3>${t('language')}</h3>
          <select id="languageSelect" class="input">
            <option value="en" ${GameState.settings.language === 'en' ? 'selected' : ''}>English</option>
            <option value="sq" ${GameState.settings.language === 'sq' ? 'selected' : ''}>Shqip</option>
            <option value="es" ${GameState.settings.language === 'es' ? 'selected' : ''}>Español</option>
            <option value="fr" ${GameState.settings.language === 'fr' ? 'selected' : ''}>Français</option>
            <option value="de" ${GameState.settings.language === 'de' ? 'selected' : ''}>Deutsch</option>
            <option value="it" ${GameState.settings.language === 'it' ? 'selected' : ''}>Italiano</option>
          </select>
        </div>
        
        <button class="btn primary" onclick="saveSettingsAndApply()">${t('save')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
        
        <div id="settingsNotice" style="margin-top: 15px; text-align: center; color: var(--accent-color);"></div>
      </div>
    </div>
  `;
}

function changeTheme(theme) {
  applyTheme(theme);
  renderSettings();
}

function saveSettingsAndApply() {
  GameState.settings.language = document.getElementById('languageSelect').value;
  
  saveSettings();
  
  document.getElementById('settingsNotice').textContent = t('settingsSaved');
  setTimeout(() => {
    renderSettings();
  }, 1000);
}

// ============================================================================
// Create Party Screen
// ============================================================================

function renderCreateParty() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="party-screen">
      <div class="panel">
        <div class="panel-title">${t('createParty')}</div>
        
        <div class="label">${t('partyName')}</div>
        <input type="text" id="partyName" class="input" placeholder="${t('partyName')}" maxlength="30" />
        
        <div class="label">${t('yourName')}</div>
        <input type="text" id="hostName" class="input" placeholder="${t('yourName')}" maxlength="18" />
        
        <div class="label">${t('maxPlayers')}</div>
        <input type="number" id="maxPlayers" class="input" min="3" max="8" value="8" />
        
        <div class="label">${t('roundTime')}</div>
        <input type="number" id="roundTime" class="input" min="30" max="300" value="120" />
        
        <div class="label">${t('privacy')}</div>
        <div class="theme-buttons">
          <button class="theme-btn active" id="privateBtn" onclick="setPrivacy(true)">${t('private')}</button>
          <button class="theme-btn" id="publicBtn" onclick="setPrivacy(false)">${t('public')}</button>
        </div>
        
        <button class="btn primary" onclick="createParty()">${t('createPartyBtn')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
        
        <div id="partyNotice" style="margin-top: 15px; text-align: center; color: var(--accent-color);"></div>
      </div>
    </div>
  `;
  
  GameState.party.isPrivate = true;
}

function setPrivacy(isPrivate) {
  GameState.party.isPrivate = isPrivate;
  document.getElementById('privateBtn').classList.toggle('active', isPrivate);
  document.getElementById('publicBtn').classList.toggle('active', !isPrivate);
}

function createParty() {
  const partyName = document.getElementById('partyName').value.trim();
  const hostName = document.getElementById('hostName').value.trim();
  const maxPlayers = parseInt(document.getElementById('maxPlayers').value);
  const roundTime = parseInt(document.getElementById('roundTime').value);
  
  if (!partyName) {
    document.getElementById('partyNotice').textContent = 'Please enter a party name';
    return;
  }
  
  if (!hostName) {
    document.getElementById('partyNotice').textContent = 'Please enter your name';
    return;
  }
  
  document.getElementById('partyNotice').textContent = 'Creating party...';
  
  initPeer(true);
  
  // Wait for peer to get ID
  peer.on('open', (id) => {
    // set local mapping for host
    GameState.localPeerId = id;
    GameState.localPlayerId = 1;

    GameState.party.code = id;
    GameState.party.name = partyName;
    GameState.party.isHost = true;
    GameState.party.maxPlayers = maxPlayers;
    GameState.party.roundTime = roundTime;
    GameState.party.players = [{
      id: 1,
      name: hostName,
      isHost: true,
      isAI: false,
      peerId: id
    }];
    
    GameState.screen = 'party_lobby';
    renderPartyLobby();
  });
}

function getMyPlayer() {
  // Match by localPlayerId first (set via join_confirmed or host setup)
  if (GameState.localPlayerId !== null && GameState.localPlayerId !== undefined) {
    const p = GameState.players.find(p => p.id === GameState.localPlayerId);
    if (p) return p;
  }
  // Fallback: if only one human non-AI player, return them
  const humans = GameState.players.filter(p => !p.isAI);
  if (humans.length === 1) return humans[0];
  // Last resort: return first player
  return GameState.players[0] || null;
}

function generatePartyCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// ============================================================================
// Join Party Screen
// ============================================================================

function renderJoinParty() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="party-screen">
      <div class="panel">
        <div class="panel-title">${t('joinParty')}</div>
        
        <div class="label">${t('joinCode')}</div>
        <input type="text" id="joinCode" class="input" placeholder="${t('joinCode')}" />
        
        <div class="label">${t('yourName')}</div>
        <input type="text" id="joinName" class="input" placeholder="${t('yourName')}" maxlength="18" />
        
        <button class="btn primary" onclick="joinParty()">${t('join')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
        
        <div id="joinNotice" style="margin-top: 15px; text-align: center; color: var(--accent-color);"></div>
      </div>
    </div>
  `;
}

function joinParty() {
  const code = document.getElementById('joinCode').value.trim();
  const name = document.getElementById('joinName').value.trim();
  
  if (!code) {
    document.getElementById('joinNotice').textContent = 'Please enter a party code';
    return;
  }
  
  if (!name) {
    document.getElementById('joinNotice').textContent = 'Please enter your name';
    return;
  }
  
  console.log('🚀 Attempting to join party:', code);
  document.getElementById('joinNotice').textContent = 'Connecting...';
  
  initPeer(false);
  
  peer.on('open', () => {
    connectToPeer(code, name, (success, error) => {
      if (success) {
        GameState.screen = 'party_lobby';
        renderPartyLobby();
      } else {
        document.getElementById('joinNotice').textContent = error || 'Failed to connect';
      }
    });
  });
}

// ============================================================================
// Online Lobbies Screen (Not available with P2P)
// ============================================================================

function renderOnlineLobbies() {
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="online-screen">
      <div class="panel">
        <div class="panel-title">${t('online')}</div>
        
        <div style="min-height: 200px; text-align: center; padding: 40px; color: var(--text-secondary);">
          <div style="font-size: 48px; margin-bottom: 20px;">🌐</div>
          <div style="font-size: 18px; margin-bottom: 10px;">Peer-to-Peer Mode</div>
          <div style="font-size: 14px; margin-bottom: 20px;">Create a party and share the code with friends!</div>
          <div style="font-size: 12px; color: var(--text-secondary);">Note: Public lobby list is not available in P2P mode.</div>
        </div>
        
        <button class="btn primary" onclick="showCreateParty()">${t('createParty')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

// ============================================================================
// Party Lobby Screen
// ============================================================================

function renderPartyLobby() {
  const app = document.getElementById('app');
  const canStart = GameState.party.players.length >= 3;
  const isFull = GameState.party.players.length >= GameState.party.maxPlayers;
  
  app.innerHTML = `
    <div class="lobby-screen">
      <div class="panel">
        <div class="panel-title">${GameState.party.name}</div>
        
        <div style="text-align: center; margin: 20px 0;">
          <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 8px;">${t('partyCode')}</div>
          <div style="font-size: 32px; font-weight: 1000; letter-spacing: 0.2em; color: var(--accent-color);">${GameState.party.code}</div>
          <div style="font-size: 12px; color: var(--text-secondary); margin-top: 8px;">${GameState.party.isPrivate ? '🔒 ' + t('private') : '🔓 ' + t('public')}</div>
        </div>
        
        <div style="margin: 20px 0;">
          <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 10px;">${t('players')} (${GameState.party.players.length}/${GameState.party.maxPlayers})</div>
          <div style="max-height: 200px; overflow-y: auto;">
            ${GameState.party.players.map(p => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; margin: 5px 0; background: var(--surface-bg); border-radius: 8px; border: 1px solid var(--border-color);">
                <span>${p.name}${p.isHost ? ' (Host)' : ''}${GameState.localPlayerId === p.id ? ' (You)' : ''}${p.isAI ? ' 🤖' : ''}</span>
                ${GameState.party.isHost && !p.isHost ? `<button class="btn danger" style="padding: 6px 12px; margin: 0;" onclick="kickPlayer(${p.id})">${t('kick')}</button>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
        
        ${GameState.party.isHost ? `
          <button class="btn ${isFull ? '' : 'primary'}" onclick="addAIClone()" ${isFull ? 'disabled' : ''}>${t('addClone')}</button>
          <button class="btn primary" onclick="startPartyGame()" ${canStart ? '' : 'disabled'}>${t('startParty')} ${canStart ? '' : '(' + t('needPlayers') + ')'}</button>
        ` : `
          <div style="text-align: center; padding: 20px; color: var(--text-secondary);">${t('waiting')}</div>
        `}
        
        <button class="btn danger" onclick="confirmLeaveParty()">${t('leaveParty')}</button>
      </div>
    </div>
  `;
}

function addAIClone() {
  if (GameState.party.players.length >= GameState.party.maxPlayers) {
    return;
  }
  
  const aiName = generateAIName();
  const newId = Math.max(...GameState.party.players.map(p => p.id)) + 1;
  
  GameState.party.players.push({
    id: newId,
    name: aiName,
    isHost: false,
    isAI: true,
  });
  
  broadcastPartyUpdate();
  renderPartyLobby();
}

function kickPlayer(playerId) {
  const kickedPlayer = GameState.party.players.find(p => p.id === playerId);
  
  if (kickedPlayer && kickedPlayer.peerId) {
    // Send kick notification to the player
    const conn = peerConnections.find(c => c.peer === kickedPlayer.peerId);
    if (conn && conn.open) {
      conn.send({ type: 'kicked' });
      // Close connection after sending message
      setTimeout(() => {
        conn.close();
      }, 500);
    }
  }
  
  // Remove player from party
  GameState.party.players = GameState.party.players.filter(p => p.id !== playerId);
  broadcastPartyUpdate();
  renderPartyLobby();
}

function confirmLeaveParty() {
  showModal(t('areYouSure'), [
    { text: t('yes'), action: () => { leaveParty(); hideModal(); } },
    { text: t('no'), action: hideModal }
  ]);
}

function leaveParty() {
  GameState.party = {
    code: null,
    name: null,
    isHost: false,
    isPrivate: true,
    maxPlayers: 8,
    roundTime: 120,
    players: [],
  };
  backToHome();
}

function startPartyGame() {
  if (GameState.party.players.length < 3) {
    return;
  }
  
  GameState.players = GameState.party.players.map((p, i) => ({
    id: p.id,
    name: p.name,
    role: 'civilian',
    hand: [],
    eliminated: false,
    protected: false,
    isAI: p.isAI || false,
    hasDrawn: false,
    hasVoted: false,
  }));
  
  assignRoles();
  GameState.deck = createDeck();
  GameState.totalRounds = TOTAL_ROUNDS;
  GameState.currentRound = 1;
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.votes = {};
  
  // Broadcast game start to all players
  if (GameState.party.isHost) {
    broadcastGameStart();
  }
  
  GameState.screen = 'game';
  startTimer();
  renderGame();
  
  if (GameState.party.isHost) {
    distributeCardsForRound();
  }
  
  if (GameState.players.some(p => p.isAI)) {
    setTimeout(simulateAIActions, 2000);
  }
}

function broadcastGameStart() {
  const message = {
    type: 'game_start',
    players: GameState.players,
    deck: GameState.deck,
    totalRounds: GameState.totalRounds
  };
  
  peerConnections.forEach(conn => {
    if (conn.open) {
      conn.send(message);
    }
  });
}

function handleGameStart(data) {
  // Sync game state from host
  GameState.players = data.players;
  GameState.deck = data.deck;
  GameState.totalRounds = data.totalRounds;
  GameState.currentRound = 1;
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.votes = {};
  
  GameState.screen = 'game';
  startTimer();
  renderGame();
}

function handleGameAction(data) {
  switch (data.action) {
    case 'deal':
      // Host dealt cards for this round. Update local hands and show chosen-one if applicable.
      if (data.hands) {
        Object.entries(data.hands).forEach(([pid, cards]) => {
          const id = parseInt(pid);
          const pl = GameState.players.find(p => p.id === id);
          if (pl) {
            pl.hand = cards || [];
            pl.hasDrawn = true;
          }
        });
      }
      if (data.chosenIds && GameState.localPlayerId && data.chosenIds.includes(GameState.localPlayerId)) {
        // Show chosen-one modal briefly
        showModal(t('chosenOne'), [ { text: t('yes'), action: hideModal } ]);
      }
      if (typeof data.deckLength === 'number') {
        // reflect remaining deck count for UI
        GameState.deck = GameState.deck || [];
        GameState.deck.length = data.deckLength;
      }
      if (GameState.screen === 'game') {
        renderGame();
      }
      break;

    case 'draw_decision':
      GameState.drawDecisions[data.playerId] = data.decision;
      const player = GameState.players.find(p => p.id === data.playerId);
      if (player) {
        player.hasDrawn = true;
        if (data.decision === 'draw' && data.card) {
          player.hand.push(data.card);
        }
      }
      if (GameState.screen === 'game') {
        renderGame();
        checkDrawPhaseComplete();
      }
      break;
      
    case 'vote':
      GameState.votes[data.playerId] = data.targetId;
      const voter = GameState.players.find(p => p.id === data.playerId);
      if (voter) {
        voter.hasVoted = true;
        addChatMessage('GAME', `${voter.name} has voted.`);
      }
      if (GameState.screen === 'game') {
        renderGame();
        checkVotingComplete();
      }
      break;
      
    case 'card_play':
      const cardPlayer = GameState.players.find(p => p.id === data.playerId);
      const target = GameState.players.find(p => p.id === data.targetId);
      if (cardPlayer && target && data.card) {
        applyCardEffect(data.card, cardPlayer, target);
        const cardIndex = cardPlayer.hand.findIndex(c => c.id === data.card.id);
        if (cardIndex !== -1) {
          cardPlayer.hand.splice(cardIndex, 1);
        }
        GameState.discardPile.push(data.card);
      }
      if (GameState.screen === 'game') {
        renderGame();
        checkWinCondition();
      }
      break;
      
    case 'phase_transition':
      GameState.roundPhase = data.phase;
      GameState.phaseTimer = data.timer;
      if (data.message) {
        addChatMessage('GAME', data.message);
      }
      if (GameState.screen === 'game') {
        renderGame();
      }
      break;
  }
  
  // If host, relay to all other clients
  if (GameState.party.isHost && data.relayToClients !== false) {
    peerConnections.forEach(conn => {
      if (conn.open) {
        conn.send({ ...data, relayToClients: false });
      }
    });
  }
}

function assignRoles() {
  const roles = ['agent', ...Array(GameState.players.length - 1).fill('civilian')];
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }
  GameState.players.forEach((p, i) => p.role = roles[i]);
}

function createDeck() {
  // Create 20 unique cards (one of each type)
  const deck = CardTypes.map((card, index) => ({ ...card, id: index }));
  
  // Shuffle the deck
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  
  return deck;
}

// ============================================================================
// Offline Setup Screen
// ============================================================================

function renderSetup() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="setup-screen">
      <div class="panel">
        <div class="panel-title">${t('offline')}</div>
        
        <div class="label">${t('maxPlayers')} (3-8)</div>
        <input type="number" id="playerCount" class="input" min="3" max="8" value="3" />
        
        <button class="btn" onclick="generatePlayerInputs()">Generate Name Fields</button>
        
        <div id="playerInputs" style="margin-top: 20px;"></div>
        
        <button class="btn primary" id="startOfflineBtn" style="display: none;" onclick="startOfflineGame()">${t('startParty')}</button>
        <button class="btn" onclick="backToHome()">${t('backToMenu')}</button>
      </div>
    </div>
  `;
}

function generatePlayerInputs() {
  const count = parseInt(document.getElementById('playerCount').value);
  if (count < 3 || count > 8) {
    alert('Please enter a number between 3 and 8');
    return;
  }

  const container = document.getElementById('playerInputs');
  container.innerHTML = '';
  
  for (let i = 0; i < count; i++) {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'input';
    input.placeholder = `Player ${i + 1} Name`;
    input.id = `player${i}`;
    input.style.marginBottom = '10px';
    
    container.appendChild(input);
  }

  document.getElementById('startOfflineBtn').style.display = 'block';
}

function startOfflineGame() {
  console.log('🎮 Starting offline game...');
  const count = parseInt(document.getElementById('playerCount').value);
  console.log('Player count:', count);
  const players = [];
  
  for (let i = 0; i < count; i++) {
    const name = document.getElementById(`player${i}`).value.trim();
    console.log(`Player ${i + 1}:`, name);
    if (!name) {
      alert(`Please enter a name for Player ${i + 1}`);
      return;
    }
    players.push({
      id: i + 1,
      name: name,
      role: 'civilian',
      hand: [],
      eliminated: false,
      protected: false,
      isAI: false,
      hasDrawn: false,
      hasVoted: false,
    });
  }

  console.log('✅ All players added:', players);
  assignRoles();
  GameState.players = players;
  GameState.deck = createDeck();
  GameState.totalRounds = players.length === 4 ? 5 : 6;
  GameState.currentRound = 1;
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.votes = {};
  GameState.party.roundTime = 120;
  
  console.log('🚀 Starting game screen...');
  GameState.screen = 'game';
  startTimer();
  renderGame();
  console.log('✅ Game started!');
}

// ============================================================================
// Game Screen
// ============================================================================

function renderGame() {
  const app = document.getElementById('app');
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const myPlayer = getMyPlayer();
  
  let phaseText = '';
  if (GameState.roundPhase === 'draw') {
    phaseText = t('cardDrawPhase');
  } else if (GameState.roundPhase === 'discussion') {
    phaseText = t('discussionPhase');
  } else if (GameState.roundPhase === 'voting') {
    phaseText = t('votingPhase');
  }
  
  const timerClass = GameState.phaseTimer <= 10 ? 'danger' : GameState.phaseTimer <= 30 ? 'warning' : '';
  
  // Show player's role
  const roleColor = myPlayer.role === 'agent' ? '#ff4444' : '#44ff44';
  const roleText = myPlayer.role === 'agent' ? t('agent') : t('civilian');
  
  app.innerHTML = `
    <div class="game-screen">
      <div style="position: fixed; top: 20px; left: 20px; z-index: 100;">
        <div style="font-size: 14px; color: var(--text-secondary); margin-bottom: 5px;">${t('round')} ${GameState.currentRound}/${GameState.totalRounds}</div>
        <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 5px;">${phaseText}</div>
        <div class="timer-display ${timerClass}" id="timer">${GameState.phaseTimer}s</div>
        <div style="font-size: 12px; color: var(--text-secondary); margin-top: 5px;">${t('cardsLeft')}: ${GameState.deck.length}</div>
        <div style="font-size: 14px; font-weight: 800; margin-top: 10px; padding: 8px 12px; background: var(--surface-bg); border: 2px solid ${roleColor}; border-radius: 8px; color: ${roleColor};">
          Your Role: ${roleText.toUpperCase()}
        </div>
      </div>
      
      <div style="position: fixed; top: 20px; right: 20px; z-index: 100;">
        <button class="btn danger" style="padding: 10px 20px;" onclick="confirmLeaveGame()">${t('leaveParty')}</button>
      </div>
      
      <div style="display: flex; height: 100vh; padding: 120px 20px 20px 20px;">
        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
          ${renderPlayerGrid()}
        </div>
        
        <div style="width: 300px; display: flex; flex-direction: column; gap: 20px;">
          ${renderChatBox()}
          ${renderCardArea()}
        </div>
      </div>
    </div>
  `;
  
  setTimeout(() => {
    const chatBox = document.getElementById('chatMessages');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }, 0);
  
  setupDragAndDrop();
}

function renderPlayerGrid() {
  const playerCount = GameState.players.length;
  const cols = playerCount <= 4 ? 2 : playerCount <= 6 ? 3 : 4;
  
  return `
    <div style="display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: 15px; max-width: 800px;">
      ${GameState.players.map(p => renderPlayerSquare(p)).join('')}
    </div>
  `;
}

function renderPlayerSquare(player) {
  const classes = ['player-square'];
  if (player.eliminated) classes.push('eliminated');
  
  let statusText = t('active');
  if (player.eliminated) {
    statusText = `${t('eliminated')} (${player.role === 'agent' ? t('agent') : t('civilian')})`;
  } else if (player.protected) {
    statusText = t('protected');
  }
  
  return `
    <div class="${classes.join(' ')}" data-player-id="${player.id}" style="padding: 20px; text-align: center; background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; min-width: 150px;">
      <div style="font-size: 16px; font-weight: 800; margin-bottom: 8px;">${player.name}${player.isAI ? ' 🤖' : ''}</div>
      <div style="font-size: 12px; color: var(--text-secondary);">${statusText}</div>
      ${GameState.roundPhase === 'voting' && !player.eliminated ? `
        <button class="btn primary" style="margin-top: 10px; padding: 8px 16px;" onclick="castVote(${player.id})">${t('vote')}</button>
      ` : ''}
    </div>
  `;
}

function renderChatBox() {
  return `
    <div style="flex: 1; display: flex; flex-direction: column; background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px; min-height: 300px;">
      <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">${t('chat')}</div>
      <div id="chatMessages" style="flex: 1; overflow-y: auto; margin-bottom: 10px;">
        ${GameState.chat.map(msg => `
          <div style="margin-bottom: 8px;">
            <div style="font-size: 11px; font-weight: 800; color: var(--accent-color);">${msg.sender}</div>
            <div style="font-size: 13px; color: var(--text-primary);">${msg.text}</div>
          </div>
        `).join('')}
      </div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="chatInput" class="input" placeholder="${t('typeMessage')}" maxlength="180" style="flex: 1; margin: 0; padding: 16px; font-size: 15px;" onkeydown="if(event.key==='Enter')sendChat()" />
        <button class="btn primary" style="padding: 10px 16px; margin: 0; font-size: 14px;" onclick="sendChat()">${t('send')}</button>
      </div>
    </div>
  `;
}

function renderCardArea() {
  const myPlayer = getMyPlayer();
  
  if (GameState.roundPhase === 'draw') {
    // Draw is handled automatically by the host; show info to player
    const isFinalRound = GameState.currentRound === GameState.totalRounds;
    return `
      <div style="background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px; text-align: center;">
        <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">${t('cardDrawPhase')}</div>
        <div style="font-size: 13px; color: var(--text-secondary);">Cards are being dealt automatically by the host for this round.</div>
        ${isFinalRound ? `<div style="font-size: 11px; color: var(--text-secondary); margin-top: 8px;">Final (tiebreak) round</div>` : ''}
      </div>
    `;
  } else if (GameState.roundPhase === 'discussion') {
    return `
      <div style="background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px;">
        <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">Your Hand</div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${myPlayer.hand.map((card, idx) => `
            <div class="card-item" draggable="true" data-card-index="${idx}" style="padding: 12px; background: var(--button-bg); border: 2px solid var(--border-color); border-radius: 8px; cursor: grab;">
              <div style="font-size: 13px; font-weight: 800; color: var(--accent-color);">${card.title}</div>
              <div style="font-size: 11px; color: var(--text-secondary);">${card.desc}</div>
            </div>
          `).join('')}
          ${myPlayer.hand.length === 0 ? `<div style="text-align: center; color: var(--text-secondary); padding: 20px;">No cards</div>` : ''}
        </div>
      </div>
    `;
  } else {
    return `
      <div style="background: var(--surface-bg); border: 2px solid var(--border-color); border-radius: 12px; padding: 15px;">
        <div style="font-size: 14px; font-weight: 800; margin-bottom: 10px; color: var(--accent-color);">${t('votingPhase')}</div>
        <div style="text-align: center; color: var(--text-secondary); padding: 20px;">Vote to eliminate a player</div>
      </div>
    `;
  }
}

// ============================================================================
// Game Logic - Draw Phase
// ============================================================================

function makeDrawDecision(decision) {
  const myPlayer = getMyPlayer();
  if (!myPlayer || myPlayer.hasDrawn || myPlayer.eliminated) return;
  
  GameState.drawDecisions[myPlayer.id] = decision;
  myPlayer.hasDrawn = true;
  
  let drawnCard = null;
  if (decision === 'draw' && GameState.deck.length > 0) {
    const card = GameState.deck.pop();
    myPlayer.hand.push(card);
    drawnCard = card;
  }
  
  // Broadcast draw decision
  broadcastToAll({
    type: 'game_action',
    action: 'draw_decision',
    playerId: myPlayer.id,
    decision: decision,
    card: drawnCard
  });
  
  renderGame();
  checkDrawPhaseComplete();
}

function checkDrawPhaseComplete() {
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const allDecided = activePlayers.every(p => p.hasDrawn);
  
  if (allDecided) {
    transitionToDiscussion();
  }
}

function transitionToDiscussion() {
  GameState.roundPhase = 'discussion';
  GameState.phaseTimer = GameState.party.roundTime || 120;
  GameState.players.forEach(p => p.hasDrawn = false);
  addChatMessage('GAME', `Discussion phase started! ${GameState.phaseTimer} seconds to discuss.`);
  renderGame();
  
  // Trigger AI chat during discussion phase
  if (GameState.players.some(p => p.isAI && !p.eliminated)) {
    setTimeout(simulateAIChat, 3000);
  }
}

// ============================================================================
// Game Logic - Discussion Phase
// ============================================================================

function setupDragAndDrop() {
  const cards = document.querySelectorAll('.card-item[draggable="true"]');
  const playerSquares = document.querySelectorAll('.player-square');
  
  cards.forEach(card => {
    card.ondragstart = (e) => {
      if (GameState.roundPhase !== 'discussion') {
        e.preventDefault();
        return;
      }
      
      card.style.opacity = '0.5';
      GameState.draggedCard = parseInt(card.dataset.cardIndex);
      e.dataTransfer.effectAllowed = 'move';
    };
    
    card.ondragend = () => {
      card.style.opacity = '1';
    };
  });
  
  playerSquares.forEach(square => {
    square.ondragover = (e) => {
      e.preventDefault();
      square.style.borderColor = 'var(--accent-color)';
    };
    
    square.ondragleave = () => {
      square.style.borderColor = 'var(--border-color)';
    };
    
    square.ondrop = (e) => {
      e.preventDefault();
      square.style.borderColor = 'var(--border-color)';
      
      const targetPlayerId = parseInt(square.dataset.playerId);
      if (GameState.draggedCard !== null) {
        playCard(GameState.draggedCard, targetPlayerId);
        GameState.draggedCard = null;
      }
    };
  });
}

function playCard(cardIndex, targetPlayerId) {
  const myPlayer = getMyPlayer();
  const card = myPlayer ? myPlayer.hand[cardIndex] : null;
  const targetPlayer = GameState.players.find(p => p.id === targetPlayerId);
  
  if (!card || !targetPlayer || targetPlayer.eliminated) return;
  
  applyCardEffect(card, myPlayer, targetPlayer);
  myPlayer.hand.splice(cardIndex, 1);
  
  // Add card to discard pile (silent - no chat message)
  GameState.discardPile.push(card);
  
  // Broadcast card play
  broadcastToAll({
    type: 'game_action',
    action: 'card_play',
    playerId: myPlayer.id,
    targetId: targetPlayerId,
    card: card
  });
  
  renderGame();
  checkWinCondition();
}

function applyCardEffect(card, player, target) {
  // Cards are played silently - no chat messages
  // Effects are applied without announcing them
  
  switch (card.title) {
    case 'Investigate':
      // Player privately sees target's role (no message)
      break;
    case 'Eliminate':
      if (!target.protected) {
        target.eliminated = true;
        addChatMessage('GAME', `${target.name} has been eliminated! They were a ${target.role.toUpperCase()}!`);
      }
      break;
    case 'Protect':
      target.protected = true;
      break;
    case 'Reveal':
      addChatMessage('GAME', `${target.name} is revealed as ${target.role.toUpperCase()}!`);
      break;
    case 'Swap Roles':
      const tempRole = player.role;
      player.role = target.role;
      target.role = tempRole;
      break;
    default:
      // Other cards have silent effects
      break;
  }
}

// ============================================================================
// Game Logic - Voting Phase
// ============================================================================

function transitionToVoting() {
  GameState.roundPhase = 'voting';
  GameState.phaseTimer = 30;
  GameState.votes = {};
  GameState.players.forEach(p => {
    p.hasVoted = false;
    p.protected = false;
  });
  addChatMessage('GAME', 'Voting phase! Vote to eliminate a player.');
  renderGame();
  
  if (GameState.players.some(p => p.isAI && !p.eliminated)) {
    setTimeout(simulateAIVoting, 2000);
  }
}

function castVote(targetPlayerId) {
  const myPlayer = getMyPlayer();
  if (!myPlayer || myPlayer.hasVoted || myPlayer.eliminated) return;
  
  const targetPlayer = GameState.players.find(p => p.id === targetPlayerId);
  if (!targetPlayer || targetPlayer.eliminated) return;
  
  GameState.votes[myPlayer.id] = targetPlayerId;
  myPlayer.hasVoted = true;
  
  addChatMessage('GAME', `${myPlayer.name} has voted.`);
  
  // Broadcast vote
  broadcastToAll({
    type: 'game_action',
    action: 'vote',
    playerId: myPlayer.id,
    targetId: targetPlayerId
  });
  
  renderGame();
  checkVotingComplete();
}

function checkVotingComplete() {
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const allVoted = activePlayers.every(p => p.hasVoted);
  
  if (allVoted) {
    processVotes();
  }
}

function processVotes() {
  const voteCounts = {};
  Object.values(GameState.votes).forEach(targetId => {
    voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
  });
  
  let maxVotes = 0;
  let eliminatedId = null;
  
  Object.entries(voteCounts).forEach(([id, count]) => {
    if (count > maxVotes) {
      maxVotes = count;
      eliminatedId = parseInt(id);
    }
  });
  
  if (eliminatedId) {
    const eliminated = GameState.players.find(p => p.id === eliminatedId);
    eliminated.eliminated = true;
    addChatMessage('GAME', `${eliminated.name} was eliminated by vote! They were a ${eliminated.role.toUpperCase()}!`);
  }
  
  if (checkWinCondition()) return;
  
  setTimeout(nextRound, 3000);
}

function nextRound() {
  GameState.currentRound++;
  
  if (GameState.currentRound > GameState.totalRounds) {
    endGame('timeout');
    return;
  }
  
  GameState.roundPhase = 'draw';
  GameState.phaseTimer = 10;
  GameState.drawDecisions = {};
  GameState.players.forEach(p => p.hasDrawn = false);
  
  addChatMessage('GAME', `Round ${GameState.currentRound} started!`);
  renderGame();
  
  if (GameState.players.some(p => p.isAI && !p.eliminated)) {
    setTimeout(simulateAIActions, 2000);
  }
}

// ============================================================================
// Win Condition
// ============================================================================

function checkWinCondition() {
  const activePlayers = GameState.players.filter(p => !p.eliminated);
  const agent = GameState.players.find(p => p.role === 'agent');
  
  if (agent && agent.eliminated) {
    endGame('civilians');
    return true;
  }
  
  const civilianCount = activePlayers.filter(p => p.role === 'civilian').length;
  if (civilianCount === 0) {
    endGame('agent');
    return true;
  }
  
  return false;
}

function endGame(winner) {
  if (GameState.timerInterval) {
    clearInterval(GameState.timerInterval);
    GameState.timerInterval = null;
  }
  
  const myPlayer = getMyPlayer();
  let message = '';
  
  if (winner === 'civilians') {
    // Check if player is a civilian
    if (myPlayer.role === 'civilian') {
      message = 'YOU WON! 🎉';
    } else {
      message = t('civiliansWin');
    }
  } else if (winner === 'agent') {
    // Check if player is the agent
    if (myPlayer.role === 'agent') {
      message = 'YOU WON! 🎉';
    } else {
      message = t('agentWins');
    }
  } else {
    message = 'Game Over!';
  }
  
  showModal(message, [
    { text: 'Play Again', action: () => { window.location.reload(); } },
    { text: t('backToMenu'), action: () => { hideModal(); backToHome(); } }
  ]);
}

// ============================================================================
// Timer
// ============================================================================

function startTimer() {
  if (GameState.timerInterval) clearInterval(GameState.timerInterval);
  
  GameState.timerInterval = setInterval(() => {
    GameState.phaseTimer--;
    
    const timerEl = document.getElementById('timer');
    if (timerEl) {
      timerEl.textContent = `${GameState.phaseTimer}s`;
      const timerClass = GameState.phaseTimer <= 10 ? 'danger' : GameState.phaseTimer <= 30 ? 'warning' : '';
      timerEl.className = `timer-display ${timerClass}`;
    }
    
    if (GameState.phaseTimer <= 0) {
      handlePhaseTimeout();
    }
  }, 1000);
}

function handlePhaseTimeout() {
  if (GameState.roundPhase === 'draw') {
    GameState.players.filter(p => !p.eliminated && !p.hasDrawn).forEach(p => {
      GameState.drawDecisions[p.id] = 'skip';
      p.hasDrawn = true;
    });
    transitionToDiscussion();
  } else if (GameState.roundPhase === 'discussion') {
    transitionToVoting();
  } else if (GameState.roundPhase === 'voting') {
    GameState.players.filter(p => !p.eliminated && !p.hasVoted).forEach(p => {
      const activePlayers = GameState.players.filter(pl => !pl.eliminated && pl.id !== p.id);
      if (activePlayers.length > 0) {
        const randomTarget = activePlayers[Math.floor(Math.random() * activePlayers.length)];
        GameState.votes[p.id] = randomTarget.id;
        p.hasVoted = true;
      }
    });
    processVotes();
  }
}

// ============================================================================
// AI Simulation
// ============================================================================

function simulateAIActions() {
  if (GameState.roundPhase === 'draw') {
    GameState.players.filter(p => p.isAI && !p.eliminated && !p.hasDrawn).forEach(p => {
      setTimeout(() => {
        const decision = Math.random() > 0.5 ? 'draw' : 'skip';
        GameState.drawDecisions[p.id] = decision;
        p.hasDrawn = true;
        
        if (decision === 'draw' && GameState.deck.length > 0) {
          const card = GameState.deck.pop();
          p.hand.push(card);
        }
        
        renderGame();
        checkDrawPhaseComplete();
      }, Math.random() * 3000 + 2000);
    });
  } else if (GameState.roundPhase === 'discussion') {
    // AI bots chat during discussion phase
    simulateAIChat();
  }
}

function simulateAIChat() {
  const aiBots = GameState.players.filter(p => p.isAI && !p.eliminated);
  
  aiBots.forEach((bot, index) => {
    // Each bot sends 1-3 messages during discussion phase
    const messageCount = Math.floor(Math.random() * 3) + 1;
    
    for (let i = 0; i < messageCount; i++) {
      setTimeout(() => {
        if (GameState.roundPhase !== 'discussion') return;
        
        const message = generateAIMessage(bot);
        if (message) {
          addChatMessage(bot.name, message);
          
          // Broadcast to other players
          if (GameState.party.isHost) {
            broadcastChatMessage(bot.name, message);
          }
          
          // Update chat display
          const chatMessages = document.getElementById('chatMessages');
          if (chatMessages) {
            chatMessages.innerHTML = GameState.chat.map(msg => `
              <div style="margin-bottom: 8px;">
                <div style="font-size: 11px; font-weight: 800; color: var(--accent-color);">${msg.sender}</div>
                <div style="font-size: 13px; color: var(--text-primary);">${msg.text}</div>
              </div>
            `).join('');
            chatMessages.scrollTop = chatMessages.scrollHeight;
          }
        }
      }, (index * 5000) + (i * 15000) + Math.random() * 5000);
    }
  });
}

function generateAIMessage(bot) {
  const otherPlayers = GameState.players.filter(p => !p.eliminated && p.id !== bot.id);
  const randomPlayer = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
  
  // Different behavior based on role
  if (bot.role === 'agent') {
    // Agent tries to blend in and deflect suspicion
    const agentMessages = [
      `I think we need to be careful here...`,
      `${randomPlayer ? randomPlayer.name : 'Someone'} has been really quiet, that's suspicious`,
      `I didn't draw a card this round, just saying`,
      `We should vote out ${randomPlayer ? randomPlayer.name : 'them'}, they're acting weird`,
      `I'm a civilian, I swear!`,
      `Has anyone used any cards yet?`,
      `${randomPlayer ? randomPlayer.name : 'They'} are definitely the agent`,
      `I'm trying to help us win here`,
      `We need to work together to find the agent`,
      `I have a bad feeling about ${randomPlayer ? randomPlayer.name : 'someone'}`,
      `Why is everyone so quiet?`,
      `Let's discuss who looks suspicious`,
      `I think ${randomPlayer ? randomPlayer.name : 'they'} drew a card earlier`,
      `We're running out of time, we need to decide`,
      `Trust me, I'm not the agent`
    ];
    return agentMessages[Math.floor(Math.random() * agentMessages.length)];
  } else {
    // Civilian tries to find the agent
    const civilianMessages = [
      `I'm a civilian, we need to find the agent`,
      `${randomPlayer ? randomPlayer.name : 'Someone'} seems suspicious to me`,
      `Did anyone see who drew cards?`,
      `We should vote carefully`,
      `I think ${randomPlayer ? randomPlayer.name : 'they'} might be the agent`,
      `Has anyone played any cards?`,
      `We need to discuss this more`,
      `I'm trying to figure out who the agent is`,
      `${randomPlayer ? randomPlayer.name : 'They'} are acting strange`,
      `Let's work together on this`,
      `I didn't draw this round`,
      `Who do you guys think it is?`,
      `We need more information`,
      `${randomPlayer ? randomPlayer.name : 'Hey'}, what's your role?`,
      `I'm voting for ${randomPlayer ? randomPlayer.name : 'someone suspicious'}`,
      `Anyone have any cards to help us?`,
      `Time is running out, let's decide`
    ];
    return civilianMessages[Math.floor(Math.random() * civilianMessages.length)];
  }
}

function simulateAIVoting() {
  GameState.players.filter(p => p.isAI && !p.eliminated && !p.hasVoted).forEach(p => {
    setTimeout(() => {
      const activePlayers = GameState.players.filter(pl => !pl.eliminated && pl.id !== p.id);
      if (activePlayers.length > 0) {
        const randomTarget = activePlayers[Math.floor(Math.random() * activePlayers.length)];
        GameState.votes[p.id] = randomTarget.id;
        p.hasVoted = true;
        
        addChatMessage('GAME', `${p.name} has voted.`);
        renderGame();
        checkVotingComplete();
      }
    }, Math.random() * 3000 + 2000);
  });
}

// ============================================================================
// AI Response System
// ============================================================================

function triggerAIResponse(playerMessage, playerName) {
  const aiBots = GameState.players.filter(p => p.isAI && !p.eliminated);
  
  // Each AI bot responds to the player's message
  aiBots.forEach((bot, index) => {
    setTimeout(() => {
      if (GameState.roundPhase !== 'discussion') return;
      
      const response = generateAIResponse(bot, playerMessage, playerName);
      if (response) {
        addChatMessage(bot.name, response);
        
        // Broadcast to other players
        if (GameState.party.isHost) {
          broadcastChatMessage(bot.name, response);
        }
        
        // Update chat display
        const chatMessages = document.getElementById('chatMessages');
        if (chatMessages) {
          chatMessages.innerHTML = GameState.chat.map(msg => `
            <div style="margin-bottom: 8px;">
              <div style="font-size: 11px; font-weight: 800; color: var(--accent-color);">${msg.sender}</div>
              <div style="font-size: 13px; color: var(--text-primary);">${msg.text}</div>
            </div>
          `).join('');
          chatMessages.scrollTop = chatMessages.scrollHeight;
        }
      }
    }, (index + 1) * 2000 + Math.random() * 1000);
  });
}

function generateAIResponse(bot, playerMessage, playerName) {
  const msg = playerMessage.toLowerCase();
  const otherPlayers = GameState.players.filter(p => !p.eliminated && p.id !== bot.id);
  const randomPlayer = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
  
  // Detect question types
  const isWhoQuestion = msg.includes('who') || msg.includes('which player');
  const isWhatQuestion = msg.includes('what') || msg.includes('tell me');
  const isWhyQuestion = msg.includes('why');
  const isHowQuestion = msg.includes('how');
  const isWhereQuestion = msg.includes('where');
  const isWhenQuestion = msg.includes('when');
  const isRoleQuestion = msg.includes('role') || msg.includes('agent') || msg.includes('civilian');
  const isAccusation = msg.includes('you are') || msg.includes('you\'re') || msg.includes('i think you');
  const isVoteQuestion = msg.includes('vote') || msg.includes('voting');
  const isCardQuestion = msg.includes('card') || msg.includes('draw') || msg.includes('hand');
  const isGreeting = msg.includes('hi') || msg.includes('hello') || msg.includes('hey');
  const isTrustQuestion = msg.includes('trust') || msg.includes('believe');
  
  // Agent responses (deflect and lie)
  if (bot.role === 'agent') {
    if (isGreeting) {
      return ['Hey!', 'Hi there', 'Hello', 'What\'s up?'][Math.floor(Math.random() * 4)];
    }
    
    if (isRoleQuestion) {
      return [
        'I\'m a civilian, obviously',
        'I\'m not the agent if that\'s what you\'re asking',
        'Why would I tell you if I was the agent?',
        'I\'m trying to help find the agent',
        'I\'m a civilian, I swear',
        'Do I look like an agent to you?'
      ][Math.floor(Math.random() * 6)];
    }
    
    if (isAccusation) {
      return [
        'That\'s not true at all',
        'You\'re wrong about me',
        'I think you\'re confused',
        'Why would you think that?',
        'That\'s ridiculous',
        'You should look at someone else',
        `Maybe ${randomPlayer ? randomPlayer.name : 'someone else'} is trying to frame me`
      ][Math.floor(Math.random() * 7)];
    }
    
    if (isWhoQuestion) {
      return [
        `I think ${randomPlayer ? randomPlayer.name : 'someone'} is suspicious`,
        `${randomPlayer ? randomPlayer.name : 'Someone'} has been acting weird`,
        'I\'m not sure yet, still observing',
        `Maybe ${randomPlayer ? randomPlayer.name : 'them'}?`,
        'Hard to say, everyone seems suspicious'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isVoteQuestion) {
      return [
        `I\'m voting for ${randomPlayer ? randomPlayer.name : 'someone suspicious'}`,
        'Still deciding who to vote for',
        `${randomPlayer ? randomPlayer.name : 'They'} seem like the best choice`,
        'We should vote together',
        'I\'ll follow the group'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isCardQuestion) {
      return [
        'I didn\'t draw this round',
        'I have a few cards',
        'Why do you want to know?',
        'That\'s private information',
        'I\'m saving my cards for later'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isTrustQuestion) {
      return [
        'You can trust me',
        'I\'m on your side',
        'Why wouldn\'t you trust me?',
        'I\'m trying to help',
        'Trust is earned, not given'
      ][Math.floor(Math.random() * 5)];
    }
    
    // Default deflection responses
    return [
      'Let\'s focus on finding the real agent',
      `I think we should look at ${randomPlayer ? randomPlayer.name : 'someone else'}`,
      'We need to work together here',
      'Time is running out, let\'s decide',
      'I\'m just trying to help us win'
    ][Math.floor(Math.random() * 5)];
  }
  
  // Civilian responses (try to help and investigate)
  else {
    if (isGreeting) {
      return ['Hey!', 'Hi!', 'Hello!', 'Hey there!'][Math.floor(Math.random() * 4)];
    }
    
    if (isRoleQuestion) {
      return [
        'I\'m a civilian',
        'I\'m not the agent',
        'I\'m a civilian trying to find the agent',
        'Civilian here',
        'I\'m on the civilian team'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isAccusation) {
      return [
        'I\'m not the agent!',
        'You\'re wrong, I\'m a civilian',
        'Why would you think that?',
        'I\'m trying to help us win',
        'That\'s not true',
        'Check someone else'
      ][Math.floor(Math.random() * 6)];
    }
    
    if (isWhoQuestion) {
      return [
        `I suspect ${randomPlayer ? randomPlayer.name : 'someone'}`,
        `${randomPlayer ? randomPlayer.name : 'Someone'} seems suspicious to me`,
        'I\'m still trying to figure it out',
        `Maybe ${randomPlayer ? randomPlayer.name : 'them'}?`,
        'Not sure yet, need more info'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isVoteQuestion) {
      return [
        `I think we should vote ${randomPlayer ? randomPlayer.name : 'someone'}`,
        'Still deciding',
        `${randomPlayer ? randomPlayer.name : 'They'} look suspicious`,
        'Let\'s discuss more before voting',
        'We need to be careful with our vote'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isCardQuestion) {
      return [
        'I have some cards',
        'I drew a card earlier',
        'I\'m holding onto my cards',
        'I might play a card soon',
        'Cards are private'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isTrustQuestion) {
      return [
        'You can trust me, I\'m a civilian',
        'I\'m trustworthy',
        'I\'m trying to help',
        'Trust me, I want to find the agent',
        'I\'m on your side'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isWhyQuestion) {
      return [
        'Because they\'re acting suspicious',
        'Just a feeling I have',
        'Their behavior seems off',
        'Process of elimination',
        'They haven\'t been helpful'
      ][Math.floor(Math.random() * 5)];
    }
    
    if (isHowQuestion) {
      return [
        'We need to observe everyone carefully',
        'Look for suspicious behavior',
        'Use cards to investigate',
        'Discuss and vote wisely',
        'Work together'
      ][Math.floor(Math.random() * 5)];
    }
    
    // Default helpful responses
    return [
      'Let\'s work together to find the agent',
      `What do you think about ${randomPlayer ? randomPlayer.name : 'the others'}?`,
      'We need to be strategic here',
      'Anyone have any useful cards?',
      'Let\'s discuss who seems suspicious'
    ][Math.floor(Math.random() * 5)];
  }
}

function broadcastChatMessage(sender, text) {
  const message = {
    type: 'chat_message',
    sender: sender,
    text: text
  };
  
  peerConnections.forEach(conn => {
    if (conn.open) {
      conn.send(message);
    }
  });
}

// ============================================================================
// Chat
// ============================================================================

function sendChat() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  
  if (!text) return;
  
  const myPlayer = getMyPlayer();
  if (!myPlayer) return;
  addChatMessage(myPlayer.name, text);
  
  // Broadcast chat message to all players
  broadcastToAll({
    type: 'chat_message',
    sender: myPlayer.name,
    text: text
  });
  
  input.value = '';
  renderGame();
  
  // Trigger AI responses to player message
  if (GameState.roundPhase === 'discussion') {
    triggerAIResponse(text, myPlayer.name);
  }
}

function addChatMessage(sender, text) {
  GameState.chat.push({ sender, text, time: Date.now() });
  if (GameState.chat.length > 50) {
    GameState.chat = GameState.chat.slice(-50);
  }
}

// ============================================================================
// Kick Notification
// ============================================================================

function showKickedNotification() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="home-screen">
      <div class="panel" style="max-width: 500px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <div style="font-size: 64px; margin-bottom: 20px;">⚠️</div>
          <div class="panel-title">You have been kicked out</div>
        </div>
        <div style="text-align: center; color: var(--text-secondary); margin-bottom: 30px; font-size: 16px;">
          The host has removed you from the party.
        </div>
        <button class="btn primary" onclick="backToHome()">Back to Main Menu</button>
      </div>
    </div>
  `;
  
  // Clean up connection
  if (hostConnection) {
    hostConnection.close();
    hostConnection = null;
  }
  
  // Reset party state
  GameState.party = {
    code: null,
    name: null,
    isHost: false,
    isPrivate: true,
    maxPlayers: 8,
    roundTime: 120,
    players: [],
  };
}

// ============================================================================
// Modal System
// ============================================================================

function showModal(message, buttons) {
  const modal = document.createElement('div');
  modal.id = 'gameModal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-title">${message}</div>
      <div class="modal-buttons">
        ${buttons.map((btn, idx) => `
          <button class="btn ${idx === 0 ? 'primary' : ''}" onclick="modalAction${idx}()">${btn.text}</button>
        `).join('')}
      </div>
    </div>
  `;
  
  buttons.forEach((btn, idx) => {
    window[`modalAction${idx}`] = btn.action;
  });
  
  document.body.appendChild(modal);
}

function hideModal() {
  const modal = document.getElementById('gameModal');
  if (modal) modal.remove();
}

// ============================================================================
// UI Helpers
// ============================================================================

function confirmLeaveGame() {
  showModal(t('areYouSure'), [
    { text: t('yes'), action: () => { leaveGame(); hideModal(); } },
    { text: t('no'), action: hideModal }
  ]);
}

function leaveGame() {
  if (GameState.timerInterval) {
    clearInterval(GameState.timerInterval);
    GameState.timerInterval = null;
  }
  backToHome();
}

function backToHome() {
  GameState.screen = 'home';
  GameState.players = [];
  GameState.chat = [];
  GameState.votes = {};
  GameState.drawDecisions = {};
  renderHome();
}

// ============================================================================
// Initialize
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  renderSplash();
});
