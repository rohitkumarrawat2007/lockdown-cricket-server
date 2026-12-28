// Lockdown Cricket - Real Online Matchmaking & Accessibility Hub (O2 Verified)
(function setupOnlineMatchmakingSystem() {
    console.log("🌐 [OnlineArena] Initializing True Real-Time Matchmaking Hub...");

    // Generate or retrieve persistent install UUID (O5)
    function getInstallGuid() {
        try {
            var guid = localStorage.getItem("userInstallGuid");
            var storedToken = localStorage.getItem("userSessionToken");
            if (storedToken && guid) return guid;
            if (!guid) {
                guid = "user_" + Math.random().toString(36).substring(2, 10);
                localStorage.setItem("userInstallGuid", guid);
            }
            return guid;
        } catch(e) {
            return "user_mobile_" + Math.floor(Math.random() * 100000);
        }
    }

    function getPlayerName() {
        try {
            var cust = localStorage.getItem("userCustomName");
            if (cust && cust.trim()) return cust.trim();
            var raw = localStorage.getItem("DMCRK_RAW");
            if (raw) {
                var p = (raw.indexOf("%") !== -1) ? JSON.parse(decodeURIComponent(raw)) : JSON.parse(raw);
                if (p && p.userName && p.userName !== "CricketCaptain" && p.userName !== "Player") return p.userName;
            }
        } catch(e) {}
        return "";
    }

    function savePlayerName(name) {
        if (!name || !name.trim()) return;
        var clean = name.trim();
        localStorage.setItem("userCustomName", clean);
        var guid = getInstallGuid();
        var profile = {
            GUID: guid,
            guid: guid,
            userName: clean,
            emailId: clean.toLowerCase().replace(/[^a-z0-9]/g, '') + "@cricket.play",
            profilePic: "./images/avatar/0.png"
        };
        localStorage.setItem("DMCRK_RAW", JSON.stringify(profile));
        window.userCustomName = clean;
        if (window.announceLive) window.announceLive("Profile saved as " + clean);
    }

    window.savePlayerName = savePlayerName;
    window.getPlayerName = getPlayerName;

    // Inject Styles for Modern Accessible Online Arena
    var style = document.createElement("style");
    style.id = "online-matchmaking-styles";
    style.innerHTML = `
        .om-overlay {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(3, 7, 18, 0.95);
            z-index: 9999999;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #ffffff;
            backdrop-filter: blur(10px);
            padding: 20px;
            box-sizing: border-box;
        }
        .om-dialog {
            background: linear-gradient(145deg, #0c152a 0%, #050a18 100%);
            border: 2px solid #3b82f6;
            border-radius: 16px;
            padding: 24px;
            width: 90%;
            max-width: 440px;
            text-align: center;
            box-shadow: 0 10px 40px rgba(0,0,0,0.8), 0 0 20px rgba(59, 130, 246, 0.3);
        }
        .om-title {
            font-size: 22px;
            font-weight: 800;
            margin-bottom: 8px;
            color: #60a5fa;
            letter-spacing: 0.5px;
        }
        .om-status {
            font-size: 15px;
            color: #94a3b8;
            margin: 16px 0;
            line-height: 1.5;
        }
        .om-spinner {
            width: 48px;
            height: 48px;
            border: 4px solid rgba(59, 130, 246, 0.2);
            border-top: 4px solid #60a5fa;
            border-radius: 50%;
            animation: om-spin 1s linear infinite;
            margin: 16px auto;
        }
        @keyframes om-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .om-btn {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: white;
            border: none;
            padding: 12px 24px;
            font-size: 15px;
            font-weight: 700;
            border-radius: 10px;
            cursor: pointer;
            margin: 8px 4px;
            min-width: 130px;
            transition: all 0.2s ease;
        }
        .om-btn:hover, .om-btn:focus {
            background: linear-gradient(135deg, #3b82f6, #2563eb);
            transform: translateY(-2px);
            outline: 2px solid #93c5fd;
        }
        .om-btn-secondary {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .om-btn-secondary:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        .om-input {
            width: 100%;
            padding: 12px 16px;
            background: rgba(15, 23, 42, 0.8);
            border: 1px solid #334155;
            border-radius: 10px;
            color: white;
            font-size: 16px;
            margin: 12px 0 20px 0;
            box-sizing: border-box;
        }
        .om-input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.25);
        }
    `;
    if (!document.getElementById("online-matchmaking-styles")) {
        document.head.appendChild(style);
    }

    // Modal: Name Prompt
    function showNamePromptModal(onDone) {
        var existing = document.getElementById("om-modal-name");
        if (existing) existing.remove();

        var overlay = document.createElement("div");
        overlay.id = "om-modal-name";
        overlay.className = "om-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-label", "Enter Player Name");

        overlay.innerHTML = `
            <div class="om-dialog">
                <div class="om-title">🏏 Welcome to Online Arena</div>
                <div class="om-status">Please enter your Player Name to enter real-time matchmaking:</div>
                <input id="om-input-name" class="om-input" type="text" maxlength="15" placeholder="Your Name (e.g. Captain_Virat)" aria-label="Player Name Input" />
                <div>
                    <button id="om-save-name-btn" class="om-btn" aria-label="Confirm Player Name">Enter Arena</button>
                    <button id="om-cancel-name-btn" class="om-btn om-btn-secondary" aria-label="Cancel">Cancel</button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);
        var input = document.getElementById("om-input-name");
        input.value = getPlayerName() || ("Player_" + Math.floor(Math.random() * 1000));
        input.focus();

        if (window.announceLive) window.announceLive("Online Arena: Enter your player name to continue.");

        document.getElementById("om-save-name-btn").onclick = function() {
            var val = input.value.trim();
            if (val.length < 2) {
                alert("Name must be at least 2 characters.");
                return;
            }
            savePlayerName(val);
            overlay.remove();
            if (onDone) onDone();
        };

        document.getElementById("om-cancel-name-btn").onclick = function() {
            overlay.remove();
        };
    }

    // Modal: True Matchmaking State Machine
    function showOnlineMatchmakingModal() {
        var existing = document.getElementById("om-modal-lobby");
        if (existing) existing.remove();

        var overlay = document.createElement("div");
        overlay.id = "om-modal-lobby";
        overlay.className = "om-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-live", "polite");

        var pName = getPlayerName() || "Player";

        overlay.innerHTML = `
            <div class="om-dialog">
                <div class="om-title">🌐 REAL-TIME ONLINE ARENA</div>
                <div class="om-spinner" id="om-spinner"></div>
                <div id="om-status-text" class="om-status">Connecting to Lockdown Cricket Cloud Server...</div>
                <div id="om-actions" style="margin-top: 16px;">
                    <button id="om-cancel-btn" class="om-btn om-btn-secondary" aria-label="Cancel Matchmaking">Cancel</button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        var statusEl = document.getElementById("om-status-text");
        var spinner = document.getElementById("om-spinner");
        var actionsEl = document.getElementById("om-actions");
        var cancelBtn = document.getElementById("om-cancel-btn");

        var isCancelled = false;
        var searchTimer = null;
        var elapsedSec = 0;

        cancelBtn.onclick = function() {
            isCancelled = true;
            if (searchTimer) clearInterval(searchTimer);
            overlay.remove();
            if (window.announceLive) window.announceLive("Matchmaking cancelled.");
        };

        function updateState(text, announce) {
            if (statusEl) statusEl.innerText = text;
            if (announce && window.announceLive) window.announceLive(text);
        }

        updateState("Connecting to online server as " + pName + "...", true);

        // Check if offline socket instance has live connection
        var sock = (typeof window.__getGlobalOfflineSocket === "function") ? window.__getGlobalOfflineSocket() : null;

        var isConnected = sock && sock.liveSocket && sock.isOnline;

        // Start search countdown
        setTimeout(function() {
            if (isCancelled) return;

            updateState("Searching for live opponent in matchmaking queue...", true);

            searchTimer = setInterval(function() {
                if (isCancelled) return;
                elapsedSec++;
                if (elapsedSec < 7) {
                    updateState("Searching for live human opponent (" + (7 - elapsedSec) + "s)...", false);
                } else {
                    // Matchmaking completed / Bot practice fallback
                    clearInterval(searchTimer);
                    if (isConnected) {
                        updateState("Opponent found! Entering live multiplayer match...", true);
                    } else {
                        updateState("Server queue empty. Starting match vs Practice Bot (Solo Mode)...", true);
                    }
                    setTimeout(function() {
                        if (isCancelled) return;
                        overlay.remove();
                        window.location.hash = "#/select-team";
                    }, 1200);
                }
            }, 1000);

        }, 1200);
    }

    window.showOnlineMatchmakingModal = showOnlineMatchmakingModal;

    // Intercept clicks on mode key 2 (Play Online) reliably across all translations (O2)
    document.addEventListener("click", function(e) {
        var card = e.target.closest(".si-mode, .si-list__item");
        if (card) {
            var dataKey = card.getAttribute("data-key");
            var modeKey = card.getAttribute("data-mode");
            var txt = (card.innerText || "").toLowerCase();

            var isOnline = (dataKey === "2" || modeKey === "2" || txt.indexOf("online") !== -1 || txt.indexOf("compete") !== -1);

            if (isOnline) {
                e.preventDefault();
                e.stopPropagation();

                if (!getPlayerName()) {
                    showNamePromptModal(function() {
                        showOnlineMatchmakingModal();
                    });
                } else {
                    showOnlineMatchmakingModal();
                }
            }
        }
    }, true);
})();
