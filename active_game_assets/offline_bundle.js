
    function getActiveUserGuid() {
        try {
            if (typeof document !== "undefined" && document.cookie) {
                var m = document.cookie.match(/DMCRK_RAW=([^;]+)/);
                if (m) {
                    var parsed = JSON.parse(decodeURIComponent(m[1]));
                    if (parsed && (parsed.GUID || parsed.guid)) return String(parsed.GUID || parsed.guid);
                }
            }
        } catch(e) {}
        try {
            if (typeof localStorage !== "undefined") {
                var raw = localStorage.getItem("DMCRK_RAW");
                if (raw) {
                    var parsed = JSON.parse(raw);
                    if (parsed && (parsed.GUID || parsed.guid)) return String(parsed.GUID || parsed.guid);
                }
            }
        } catch(e) {}
        return "user_cricket_07";
    }

(function() {

    // === GUARANTEED AUDIO SETTINGS & DUAL-ENGINE PLAYBACK ===

    try {

        // Preserve saved sound preference across launches.

        // Preserve saved music preference across launches.

    } catch(e) {}



    // Dual-Engine Audio helper

    window.__playDualAudio = function(sFileName, isCommentary) {

        if (!sFileName) return;

        if (window.__GameAudioManager) {

            window.__GameAudioManager.playSFX(sFileName, isCommentary);

        } else if (window.appInterface && window.appInterface.playSounds) {

            var clean = sFileName.replace(/\.mp3$/i, '').replace(/^(audios\/|static-assets\/audios\/)/i, '');

            window.appInterface.playSounds(clean, false, !!isCommentary);

        }

    };



window.__LC_CONFIG = {"Value": {"Config": {"diceMaxSide": 6, "diceClass": {"1": " si-dice-one ", "2": " si-dice-two ", "3": " si-dice-three ", "4": " si-dice-four ", "5": " si-dice-five ", "6": " si-dice-six "}, "playerVisibility": {"show": 1, "hide": 2, "neutral": 3}, "updateVisibilityTimeout": 20, "playerToggleTimeout": 1000, "scoreObj": {"-2": {"val": "W", "subtext": "", "plotClass": "si-wicket", "icon": "skull-icon", "useLastPosition": true}, "0": {"val": "0", "subtext": "RUNS", "plotClass": "si-runs"}, "1": {"val": "1", "subtext": "RUN", "plotClass": "si-runs"}, "2": {"val": "2", "subtext": "RUNS", "plotClass": "si-runs"}, "3": {"val": "3", "subtext": "RUNS", "plotClass": "si-runs"}, "4": {"val": "4", "subtext": "RUNS", "plotClass": "si-fourSix", "useLastPosition": true}, "6": {"val": "6", "subtext": "RUNS", "plotClass": "si-fourSix", "useLastPosition": true}, "w": {"val": "W", "subtext": "", "plotClass": "si-wicket", "icon": "skull-icon", "useLastPosition": true}, "wide": {"val": "WD", "subtext": "", "plotClass": "si-extra-runs"}, "no ball": {"val": "NB", "subtext": "", "plotClass": "si-extra-runs"}, "leg bye": {"val": "LB", "subtext": "", "plotClass": "si-extra-runs"}}, "ballClass": {"4": "si-fourSix", "6": "si-fourSix", "W": "si-wicket"}, "ballOrigin": {"l": 0.5, "t": 0.27}, "pitchPosition": {"t": 0.25, "h": 0.5}, "ballAnimationDuration": 1, "fieldSlotHighlightDuration": 2, "formations": [[{"l": 0.64, "t": 0.38}, {"l": 0.67, "t": 0.33}, {"l": 0.7, "t": 0.27}], [{"l": 0.67, "t": 0.52}, {"l": 0.7, "t": 0.52}, {"l": 0.73, "t": 0.52}], [{"l": 0.7, "t": 0.87}, {"l": 0.72, "t": 0.9}, {"l": 0.75, "t": 0.93}], [{"l": 0.4, "t": 0.87}, {"l": 0.38, "t": 0.9}, {"l": 0.35, "t": 0.93}], [{"l": 0.38, "t": 0.52}, {"l": 0.34, "t": 0.52}, {"l": 0.31, "t": 0.52}], [{"l": 0.44, "t": 0.38}, {"l": 0.41, "t": 0.33}, {"l": 0.39, "t": 0.27}], [{"l": 0.81, "t": 0.34}, {"l": 0.83, "t": 0.31}, {"l": 0.85, "t": 0.28}], [{"l": 0.93, "t": 0.6}, {"l": 0.95, "t": 0.6}, {"l": 0.98, "t": 0.6}], [{"l": 0.88, "t": 0.9}, {"l": 0.91, "t": 0.95}, {"l": 0.95, "t": 1.0}], [{"l": 0.21, "t": 0.9}, {"l": 0.18, "t": 0.95}, {"l": 0.15, "t": 0.98}], [{"l": 0.15, "t": 0.6}, {"l": 0.12, "t": 0.6}, {"l": 0.1, "t": 0.6}], [{"l": 0.27, "t": 0.34}, {"l": 0.25, "t": 0.31}, {"l": 0.23, "t": 0.28}]], "deviceFormations": [[{"l": 0.64, "t": 0.38}, {"l": 0.66, "t": 0.34}, {"l": 0.68, "t": 0.31}], [{"l": 0.69, "t": 0.63}, {"l": 0.71, "t": 0.62}, {"l": 0.73, "t": 0.62}], [{"l": 0.7, "t": 0.91}, {"l": 0.72, "t": 0.93}, {"l": 0.75, "t": 0.95}], [{"l": 0.4, "t": 0.91}, {"l": 0.38, "t": 0.93}, {"l": 0.35, "t": 0.95}], [{"l": 0.38, "t": 0.59}, {"l": 0.34, "t": 0.59}, {"l": 0.31, "t": 0.59}], [{"l": 0.46, "t": 0.38}, {"l": 0.44, "t": 0.34}, {"l": 0.42, "t": 0.31}], [{"l": 0.81, "t": 0.38}, {"l": 0.83, "t": 0.34}, {"l": 0.85, "t": 0.3}], [{"l": 0.93, "t": 0.55}, {"l": 0.95, "t": 0.55}, {"l": 0.98, "t": 0.55}], [{"l": 0.86, "t": 0.88}, {"l": 0.89, "t": 0.9}, {"l": 0.92, "t": 0.92}], [{"l": 0.19, "t": 0.88}, {"l": 0.16, "t": 0.9}, {"l": 0.13, "t": 0.92}], [{"l": 0.15, "t": 0.55}, {"l": 0.12, "t": 0.55}, {"l": 0.1, "t": 0.55}], [{"l": 0.27, "t": 0.38}, {"l": 0.25, "t": 0.34}, {"l": 0.23, "t": 0.3}]], "userView": {"fielding": 1, "batting": 2}, "cardIntensity": {"default": {"iClass": "si-cardSix", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}, "1": {"iClass": "si-cardSix", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}, "2": {"iClass": "si-cardFive", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}, "3": {"iClass": "si-cardFour", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}, "4": {"iClass": "si-cardThree", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}, "5": {"iClass": "si-cardTwo", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}, "6": {"iClass": "si-cardOne", "cardFrontIcon": "helmet-icon", "cardBackIcon": "short-ball"}}, "diceConfig": {"1": {"pos": "si-back", "val": "si-dice-one"}, "2": {"pos": "si-left", "val": "si-dice-two"}, "3": {"pos": "si-top", "val": "si-dice-three"}, "4": {"pos": "si-bottom", "val": "si-dice-four"}, "5": {"pos": "si-right", "val": "si-dice-five"}, "6": {"pos": "si-front", "val": "si-dice-six"}}, "wicketKey": {"caughtAndBowledKey": "c & b", "runOutKey": "run out", "bowledKey": "b"}, "plyrSkills": {"bat": 1, "bowl": 2, "ar": 3, "wk": 4}, "skillPlyrClass": {"1": "si-bt", "2": "si-bl", "3": "si-ar", "4": "si-wk"}, "eventOverlayConfig": {"four": {"popupTitle": "4", "popupMsg": "Runs", "popupClass": "si-fourSix"}, "six": {"popupTitle": "6", "popupMsg": "Runs", "popupClass": "si-fourSix"}, "out": {"popupTitle": "W", "popupMsg": "Out", "popupClass": "si-wicket"}}, "eventTimeout": 4000, "gotLifeTimeout": 4000, "selectNextBowlerTimeout": 2000, "forfeitWarningToastTimeout": 20000, "userTurnTimeout": 20, "oppTurnBufferTimeout": 30, "timeupBufferTimeout": 50, "oppDisconnectedTimeout": 60, "showBatsmanAnimation": false, "reConnectCtr": 5, "oppTimerStatus": {"noTime": 0, "turnTime": 1, "extraTime": 2}, "coinValue": {"heads": 1, "tails": 2, "bat": 3, "bowl": 4}, "audioTypes": {"background": "background", "gameEvent": "gameEvent", "ambience": "ambience"}, "audioActions": {"play": "play", "pause": "pause", "stop": "stop"}, "diceNum": {"1": "si-one", "2": "si-two", "3": "si-three", "4": "si-four", "5": "si-five", "6": "si-six"}, "redirectType": {"gamecreated": 1, "cointoss": 2, "gameplay": 3, "selectteam": 4, "selectplayers": 5}, "jMaxForeignLimit": 4, "bottomMenus": [{"key": 1, "menuClassName": "ldc-profile", "menuTitle": "menuTitle_1"}, {"key": 2, "menuClassName": "ldc-stats", "menuTitle": "menuTitle_2"}, {"key": 3, "menuClassName": "ldc-gear", "menuTitle": "menuTitle_3"}, {"key": 4, "menuClassName": "ldc-qmark", "menuTitle": "menuTitle_4"}], "trackConfig": {"screenTrack": {"homepage": {"url": "homepage", "class": ""}, "play-with-friends": {"url": "play-with-friends", "class": ""}, "gameplay": {"url": "gameplay", "class": ""}, "settings": {"url": "settings", "class": ""}, "leaderboard": {"url": "leaderboard", "class": ""}, "how-to-play": {"url": "how-to-play", "class": ""}, "login": {"url": "login", "class": ""}, "registration": {"url": "registration", "class": ""}, "my-profile": {"url": "my-profile", "class": ""}}, "eventTrack": {"Play with friends": {"eventName": "Play_with_friends", "pageName": "Homepage"}, "Play Online": {"eventName": "Play_Online", "pageName": "Homepage"}, "Play Solo": {"eventName": "Play_Solo", "pageName": "Homepage"}, "Create game": {"eventName": "Create_game", "pageName": "Play With Friends"}, "Join game": {"eventName": "Join_game", "pageName": "Play With Friends"}, "Confirm team button": {"eventName": "Confirm_team_button", "pageName": "Play With Friends"}, "Share code button": {"eventName": "Share_code_button", "pageName": "Play With Friends"}, "backFriends": {"eventName": "Go_to_Homepage_back_button", "pageName": "Play With Friends"}, "confirmTeamOnline": {"eventName": "Confirm_team_button", "pageName": "Play online"}, "backOnline": {"eventName": "Go_to_Homepage_back_button", "pageName": "Play online"}, "Attack": {"eventName": "Attack", "pageName": "Gameplay"}, "Defend": {"eventName": "Defend", "pageName": "Gameplay"}, "Roll 2nd dice": {"eventName": "Roll_2nd_dice", "pageName": "Gameplay"}, "Select card": {"eventName": "Select_card", "pageName": "Gameplay"}, "View scorecard": {"eventName": "View_scorecard", "pageName": "Gameplay"}, "Continue": {"eventName": "Continue_end_of_innings", "pageName": "Gameplay"}, "Select opening batsmen": {"eventName": "Select_opening_batsmen", "pageName": "Gameplay"}, "Select opening bowler": {"eventName": "Select_opening_bowler", "pageName": "Gameplay"}, "Select next batsman": {"eventName": "Select_next_batsman", "pageName": "Gameplay"}, "Select next bowler": {"eventName": "Select_next_bowler", "pageName": "Gameplay"}, "Back button": {"eventName": "Back_button", "pageName": "Gameplay"}, "How to play": {"eventName": "How_to_play", "pageName": "Settings"}, "FAQs": {"eventName": "FAQs", "pageName": "Settings"}, "Privacy policy": {"eventName": "Privacy_policy", "pageName": "Settings"}, "Logout": {"eventName": "Logout", "pageName": "Settings"}, "Homepage icon": {"eventName": "Homepage_icon", "pageName": "Settings"}, "Edit profile": {"eventName": "Edit_profile", "pageName": "My profile"}, "LogoutProfile": {"eventName": "Logout", "pageName": "My profile"}, "Simulate Click Batsman": {"eventName": "Simulate_Click_Batsman", "pageName": "Gameplay"}, "Simulate Start Batsman": {"eventName": "Simulate_Start_Batsman", "pageName": "Gameplay"}, "Simulate Click Bowler": {"eventName": "Simulate_Click_Bowler", "pageName": "Gameplay"}, "Simulate Start Bowler": {"eventName": "Simulate_Start_Bowler", "pageName": "Gameplay"}}}, "videoTut": "", "gameMode": [{"key": 1, "modeImg": "homepage/arcade-mode", "modeTitle": "modeTitle_1", "modeDesc": "modeDesc_1", "redirectMode": "arcade-mode", "eventName": "Play with friends", "enableMode": true}, {"key": 2, "modeImg": "homepage/online-mode", "modeTitle": "modeTitle_2", "modeDesc": "modeDesc_2", "redirectMode": "select-team", "eventName": "Play Online", "enableMode": true}, {"key": 3, "modeImg": "homepage/solo-mode", "modeTitle": "modeTitle_3", "modeDesc": "modeDesc_3", "redirectMode": "solo-mode", "eventName": "Play Solo", "enableMode": true}], "gameModeNew": [{"key": 1, "modeImg": "homepage/arcade-mode", "modeTitle": "modeTitle_1", "modeDesc": "modeDesc_1", "redirectMode": "arcade-mode", "eventName": "Play with friends", "enableMode": true}, {"key": 2, "modeImg": "homepage/online-mode", "modeTitle": "modeTitle_2", "modeDesc": "modeDesc_2", "redirectMode": "select-team", "eventName": "Play Online", "enableMode": true}, {"key": 3, "modeImg": "homepage/solo-mode", "modeTitle": "modeTitle_3", "modeDesc": "modeDesc_3", "redirectMode": "select-team", "eventName": "Play Solo", "enableMode": true}], "ERROR_CODE": ["NO_MATCH_FOUND", "GAME_HAS_ENDED", "INVALID_GAME_ID", "INVALID_INPUT", "ROOM_EXPIRED", "INVALID_USER_ID", "DB_ERROR", "101"], "registeredBonus": 2500, "tutorialTimeout": 1000, "hintInterval": 10000, "regErrCode": {"1001": "EXP_ALREADY_EXISTS_EMAILID", "1002": "EXP_INVALID_SOCIALID", "1003": "EXP_INVALID_FAV_INT_TEAMID", "1004": "EXP_INVALID_FAV_IPL_TEAMID", "1005": "EXP_INVALID_EMAILID", "1006": "EXP_INVALID_USER_NAME", "1007": "EXP_ALREADY_EXISTS_USERNAME", "1010": "EXP_ALREADY_EXISTS_USERNAME", "1011": "EXP_USER_DOES_NOT_EXIST", "-1": "DB_ERROR"}, "tutsConfig": {"tooltipTimeout": 5000, "highlightTimeout": 2000, "bigtooltipTimeout": 8000, "tooltipTextLimit": 100, "screenType": {"start": 1, "batting": 2, "bowling": 3}, "actionType": {"selection": 1, "brief": 2, "play": 3}}, "preSelectedTeam": {"1": [4196, 5380, 4308, 63706, 10085, 66573, 10094, 10053, 56964, 58913, 57308], "2": [61361, 3903, 63206, 3693, 11756, 57952, 61831, 3956, 3782, 58598, 64151], "3": [33031, 19394, 9782, 10129, 3823, 22878, 10130, 64149, 4688, 64254, 4661], "4": [3722, 3852, 60122, 3993, 63961, 65756, 63751, 3850, 63755, 63187, 5132], "5": [11724, 4964, 4330, 63867, 11703, 57903, 10172, 58214, 4338, 57625, 4235], "6": [59429, 4250, 57492, 27042, 4038, 2734, 3472, 11025, 64306, 7768, 11965], "7": [4356, 28891, 28035, 5313, 12518, 59736, 48816, 4945, 63611, 64225, 3674], "8": [11757, 63882, 57454, 5244, 57440, 59463, 4417, 7836, 63211, 3571, 5388], "9": [1201, 59314, 3861, 64861, 4257, 63726, 12047, 3556, 11229, 65286, 61505], "1188": [7795, 65869, 57991, 64657, 68027, 7798, 7797, 67540, 65748, 56961, 56960], "1105": [3993, 3366, 3675, 4311, 11703, 57001, 65859, 4688, 9844, 64448, 5221], "1106": [10062, 66818, 63649, 3723, 3632, 12047, 11229, 63187, 63719, 3729, 63363], "1107": [60122, 62297, 5313, 10115, 63726, 10085, 4555, 67540, 63352, 28994, 63338], "1108": [63345, 4176, 3700, 28891, 4532, 3676, 3355, 3556, 3850, 1367, 5090], "1109": [3722, 66812, 11724, 9805, 63961, 65756, 48816, 62576, 3480, 63611, 3899], "1110": [3991, 9782, 61837, 4308, 60205, 10130, 58155, 4178, 57625, 5153, 4599], "1111": [28035, 3852, 11803, 3314, 64712, 3910, 10025, 63751, 3571, 63755, 66823], "1379": [5380, 19394, 4330, 4276, 4508, 3724, 65748, 10116, 61693, 5132, 9848]}, "simulationInterval": 1000, "emojiAnimTime": 6000, "emojiPopupAnimTime": 150, "emojiBtnDisabledTime": 300, "emojiFirstTimeTooltipTimeout": 6000, "emojis": {"bat": [{"bat": true, "icon": "/emojis/thumbs_up_face.png", "emoji": "thumbs_up_face", "tip": "Well bowled"}, {"bat": true, "icon": "/emojis/careful_face.png", "emoji": "careful_face", "tip": "Need to be careful now!"}, {"bat": true, "icon": "/emojis/lucky_face.png", "emoji": "lucky_face", "tip": "Got lucky there!"}, {"bat": true, "icon": "/emojis/angry_face.png", "emoji": "angry_face", "tip": "Need to hit the bad balls"}, {"bat": true, "icon": "/emojis/open_mouth_face.png", "emoji": "open_mouth_face", "tip": "Oh no!"}, {"bat": true, "icon": "/emojis/frowning_face.png", "emoji": "frowning_face", "tip": "What a poor shot"}, {"bat": true, "icon": "/emojis/winking_with_tongue_face.png", "emoji": "winking_with_tongue_face", "tip": "Phew!"}, {"bat": true, "icon": "/emojis/thinking_face.png", "emoji": "thinking_face", "tip": "Another good delivery"}, {"bat": true, "icon": "/emojis/anxious_face.png", "emoji": "anxious_face", "tip": "Coming down to the wire"}, {"bat": true, "icon": "/emojis/partying_face.png", "emoji": "partying_face", "tip": "What a knock"}, {"bat": true, "icon": "/emojis/smiling_sunglass_face.png", "emoji": "smiling_sunglass_face", "tip": "Big innings coming up"}, {"bat": true, "icon": "/emojis/purple_cap_face.png", "emoji": "purple_cap_face", "tip": "Run Machine!"}, {"bat": true, "icon": "/emojis/money_mouth_face.png", "emoji": "money_mouth_face", "tip": "Four More!"}, {"bat": true, "icon": "/emojis/punch_face.png", "emoji": "punch_face", "tip": "Big Hitter!"}, {"bat": true, "icon": "/emojis/praying_face.png", "emoji": "praying_face", "tip": "Please bat well"}], "bowl": [{"bowl": true, "icon": "/emojis/thumbs_up_face.png", "emoji": "thumbs_up_face", "tip": "Nice Shot!"}, {"bowl": true, "icon": "/emojis/smiling_sunglass_face.png", "emoji": "smiling_sunglass_face", "tip": "Got you this time!"}, {"bowl": true, "icon": "/emojis/winking_with_tongue_face.png", "emoji": "winking_with_tongue_face", "tip": "Got away with it!"}, {"bowl": true, "icon": "/emojis/face_symbol_mouth_face.png", "emoji": "face_symbol_mouth_face", "tip": "Should have been out"}, {"bowl": true, "icon": "/emojis/open_mouth_face.png", "emoji": "open_mouth_face", "tip": "What bad luck"}, {"bowl": true, "icon": "/emojis/frowning_face.png", "emoji": "frowning_face", "tip": "Only loose deliveries"}, {"bowl": true, "icon": "/emojis/angry_face.png", "emoji": "angry_face", "tip": "I'll get you next time"}, {"bowl": true, "icon": "/emojis/thinking_face.png", "emoji": "thinking_face", "tip": "Another boundary"}, {"bowl": true, "icon": "/emojis/anxious_face.png", "emoji": "anxious_face", "tip": "Coming down to the wire"}, {"bowl": true, "icon": "/emojis/partying_face.png", "emoji": "partying_face", "tip": "What a spell"}, {"bowl": true, "icon": "/emojis/hatrick_face.png", "emoji": "hatrick_face", "tip": "Hat trick chance"}, {"bowl": true, "icon": "/emojis/orange_cap_face.png", "emoji": "orange_cap_face", "tip": "Wicket taker!"}, {"bowl": true, "icon": "/emojis/devil_face.png", "emoji": "devil_face", "tip": "This is going to be fast"}, {"bowl": true, "icon": "/emojis/dizzy_face.png", "emoji": "dizzy_face", "tip": "Spinning you out"}, {"bowl": true, "icon": "/emojis/praying_face.png", "emoji": "praying_face", "tip": "Please bowl well"}]}}}};

window.__LC_TRANS = {"Value": {"Translations": {"modeTitle_1": "Play with friends", "modeDesc_1": "Create/join a room to play", "modeTitle_2": "Play online", "modeDesc_2": "Compete with other online users", "modeTitle_3": "SOLO MODE", "modeDesc_3": "Improve your playing skills", "menuTitle_1": "My Profile", "menuTitle_2": "Leaderboard", "menuTitle_3": "Settings", "menuTitle_4": "How to play"}}};

window.__LC_MASTER = {"leagues": [{"id": 1, "dispName": "International", "teams": [{"id": 1, "dispName": "India", "shortName": "IND", "constraintId": 1}, {"id": 2, "dispName": "Australia", "shortName": "AUS", "constraintId": 1}, {"id": 3, "dispName": "England", "shortName": "ENG", "constraintId": 1}, {"id": 4, "dispName": "South Africa", "shortName": "SA", "constraintId": 1}, {"id": 5, "dispName": "New Zealand", "shortName": "NZ", "constraintId": 1}, {"id": 6, "dispName": "Pakistan", "shortName": "PAK", "constraintId": 1}, {"id": 7, "dispName": "West Indies", "shortName": "WI", "constraintId": 1}, {"id": 8, "dispName": "Bangladesh", "shortName": "BAN", "constraintId": 1}, {"id": 9, "dispName": "Sri Lanka", "shortName": "SL", "constraintId": 1}]}, {"id": 2, "dispName": "Indian T20 League", "teams": [{"id": 1105, "dispName": "Chennai", "shortName": "CSK", "constraintId": 1}, {"id": 1106, "dispName": "Mumbai", "shortName": "MI", "constraintId": 1}, {"id": 1107, "dispName": "Bangalore", "shortName": "RCB", "constraintId": 1}, {"id": 1108, "dispName": "Kolkata", "shortName": "KKR", "constraintId": 1}, {"id": 1109, "dispName": "Delhi", "shortName": "DC", "constraintId": 1}, {"id": 1110, "dispName": "Hyderabad", "shortName": "SRH", "constraintId": 1}, {"id": 1111, "dispName": "Punjab", "shortName": "PBKS", "constraintId": 1}, {"id": 1188, "dispName": "Jaipur", "shortName": "RR", "constraintId": 1}, {"id": 1379, "dispName": "Gujarat", "shortName": "GT", "constraintId": 1}]}], "venues": [{"id": "48", "dispName": "Wankhede Stadium, Mumbai", "batRating": 4}, {"id": "54", "dispName": "Eden Gardens, Kolkata", "batRating": 4}, {"id": "90", "dispName": "M. Chinnaswamy, Bangalore", "batRating": 5}, {"id": "91", "dispName": "Feroz Shah Kotla, Delhi", "batRating": 3}, {"id": "125", "dispName": "M. A. Chidambaram, Chennai", "batRating": 3}, {"id": "139", "dispName": "Rajiv Gandhi Stadium, Hyderabad", "batRating": 4}, {"id": "158", "dispName": "PCA Stadium, Mohali", "batRating": 4}, {"id": "168", "dispName": "Sawai Mansingh, Jaipur", "batRating": 3}], "overs": [2, 5, 10], "superOvers": [1], "avatars": [{"id": 1, "name": "Avatar 1", "img": "avatar/1.png"}, {"id": 2, "name": "Avatar 2", "img": "avatar/2.png"}, {"id": 3, "name": "Avatar 3", "img": "avatar/3.png"}, {"id": 4, "name": "Avatar 4", "img": "avatar/4.png"}], "constraints": [{"id": 1, "formation": {"1": {"min": 3, "max": 6}, "2": {"min": 3, "max": 6}, "3": {"min": 1, "max": 4}, "4": {"min": 1, "max": 2}}, "nationality": {"max": 4}}], "hints": []};



    // Global player lookup index across all squads

    window.__LC_ALL_PLAYERS = {};

    window.findPlayerById = function(id) {

        if (!id) return null;

        var sId = String(id).trim();

        var nId = Number(id);

        if (window.__LC_ALL_PLAYERS && window.__LC_ALL_PLAYERS[sId]) return window.__LC_ALL_PLAYERS[sId];

        if (window.__LC_SQUADS) {

            for (var sqKey in window.__LC_SQUADS) {

                var sqObj = window.__LC_SQUADS[sqKey];

                if (sqObj && sqObj.players && Array.isArray(sqObj.players)) {

                    for (var pi = 0; pi < sqObj.players.length; pi++) {

                        var pl = sqObj.players[pi];

                        if (String(pl.id) === sId || Number(pl.id) === nId) {

                            if (!window.__LC_ALL_PLAYERS) window.__LC_ALL_PLAYERS = {};

                            window.__LC_ALL_PLAYERS[sId] = pl;

                            window.__LC_ALL_PLAYERS[nId] = pl;

                            return pl;

                        }

                    }

                }

            }

        }

        return null;

    };

window.__LC_SQUADS = {"squad_1_1.json": {"players": [{"id": 1001, "dispName": "Rohit Sharma", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 148, "rating": 5}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1002, "dispName": "Virat Kohli", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 155, "rating": 5}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 1003, "dispName": "Rishabh Pant", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 155, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1004, "dispName": "Suryakumar Yadav", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 172, "rating": 5}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 1005, "dispName": "Shivam Dube", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 162, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1006, "dispName": "Hardik Pandya", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 152, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1007, "dispName": "Ravindra Jadeja", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 136, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1008, "dispName": "Axar Patel", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 140, "rating": 4.8}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 1009, "dispName": "Kuldeep Yadav", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 90, "rating": 4.9}, "bowlingStats": {"eco": 6.8, "rating": 2.6}}, {"id": 1010, "dispName": "Jasprit Bumrah", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 5, "battingStats": {"sr": 105, "rating": 5}, "bowlingStats": {"eco": 6.1, "rating": 2.95}}, {"id": 1011, "dispName": "Arshdeep Singh", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 80, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1012, "dispName": "Mohammed Siraj", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1013, "dispName": "Yashasvi Jaiswal", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 158, "rating": 4.9}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1014, "dispName": "Shubman Gill", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 148, "rating": 4.9}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1015, "dispName": "Sanju Samson", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 152, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}]}, "squad_1_2.json": {"players": [{"id": 2001, "dispName": "Travis Head", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 188, "rating": 5}, "bowlingStats": {"eco": 8.6, "rating": 1.7000000000000002}}, {"id": 2002, "dispName": "David Warner", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 140, "rating": 4.8}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 2003, "dispName": "Mitchell Marsh", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 144, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 2004, "dispName": "Glenn Maxwell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 160, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 2005, "dispName": "Marcus Stoinis", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 150, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 2006, "dispName": "Tim David", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 165, "rating": 4.6}, "bowlingStats": {"eco": 9.5, "rating": 1.25}}, {"id": 2007, "dispName": "Josh Inglis", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 148, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 2008, "dispName": "Pat Cummins", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 135, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 2009, "dispName": "Mitchell Starc", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 95, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 2010, "dispName": "Adam Zampa", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 75, "rating": 4.8}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 2011, "dispName": "Josh Hazlewood", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 70, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 2012, "dispName": "Steve Smith", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 128, "rating": 4.7}, "bowlingStats": {"eco": 7.8, "rating": 2.1}}, {"id": 2013, "dispName": "Cameron Green", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 148, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 2014, "dispName": "Nathan Ellis", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 85, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 2015, "dispName": "Matthew Wade", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 136, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}]}, "squad_1_3.json": {"players": [{"id": 3001, "dispName": "Jos Buttler", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 5, "battingStats": {"sr": 155, "rating": 5}, "bowlingStats": {"eco": 9, "rating": 2}}, {"id": 3002, "dispName": "Phil Salt", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 165, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.96}}, {"id": 3003, "dispName": "Will Jacks", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 165, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 3004, "dispName": "Harry Brook", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 152, "rating": 4.7}, "bowlingStats": {"eco": 9, "rating": 1.88}}, {"id": 3005, "dispName": "Jonny Bairstow", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 150, "rating": 4.7}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 3006, "dispName": "Liam Livingstone", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 155, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 3007, "dispName": "Moeen Ali", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 142, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 3008, "dispName": "Sam Curran", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 140, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 3009, "dispName": "Jofra Archer", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 120, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 3010, "dispName": "Adil Rashid", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 85, "rating": 4.8}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 3011, "dispName": "Mark Wood", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 95, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 3012, "dispName": "Chris Jordan", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 120, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 3013, "dispName": "Reece Topley", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 3014, "dispName": "Ben Duckett", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 138, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 3015, "dispName": "Tom Hartley", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 80, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_4.json": {"players": [{"id": 4001, "dispName": "Quinton de Kock", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 148, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.92}}, {"id": 4002, "dispName": "Reeza Hendricks", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 135, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 4003, "dispName": "Aiden Markram", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 140, "rating": 4.7}, "bowlingStats": {"eco": 7.6, "rating": 2.2}}, {"id": 4004, "dispName": "Heinrich Klaasen", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 5, "battingStats": {"sr": 180, "rating": 5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 4005, "dispName": "David Miller", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 152, "rating": 4.8}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 4006, "dispName": "Tristan Stubbs", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 175, "rating": 4.8}, "bowlingStats": {"eco": 8.2, "rating": 1.9000000000000004}}, {"id": 4007, "dispName": "Marco Jansen", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 138, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 4008, "dispName": "Keshav Maharaj", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 90, "rating": 4.7}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 4009, "dispName": "Kagiso Rabada", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 85, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 4010, "dispName": "Anrich Nortje", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 4011, "dispName": "Tabraiz Shamsi", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 75, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 4012, "dispName": "Ottneil Baartman", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 70, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 4013, "dispName": "Gerald Coetzee", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 95, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 4014, "dispName": "Ryan Rickelton", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 140, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 4015, "dispName": "Bjorn Fortuin", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 80, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_5.json": {"players": [{"id": 5001, "dispName": "Finn Allen", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 160, "rating": 4.7}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 5002, "dispName": "Devon Conway", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 140, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 5003, "dispName": "Kane Williamson", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 126, "rating": 4.7}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 5004, "dispName": "Daryl Mitchell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 138, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 5005, "dispName": "Glenn Phillips", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 145, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 5006, "dispName": "Mark Chapman", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 138, "rating": 4.5}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 5007, "dispName": "Mitchell Santner", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 130, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 5008, "dispName": "Michael Bracewell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 135, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 5009, "dispName": "Tim Southee", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 115, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 5010, "dispName": "Trent Boult", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 95, "rating": 4.9}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 5011, "dispName": "Lockie Ferguson", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 80, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 5012, "dispName": "Matt Henry", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 5013, "dispName": "Ish Sodhi", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 5014, "dispName": "Rachin Ravindra", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 145, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 5015, "dispName": "Tom Latham", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 126, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}]}, "squad_1_6.json": {"players": [{"id": 6001, "dispName": "Babar Azam", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 135, "rating": 4.9}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 6002, "dispName": "Mohammad Rizwan", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 132, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 6003, "dispName": "Fakhar Zaman", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 148, "rating": 4.7}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 6004, "dispName": "Saim Ayub", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 142, "rating": 4.5}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 6005, "dispName": "Usman Khan", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 145, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 6006, "dispName": "Iftikhar Ahmed", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 140, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 6007, "dispName": "Shadab Khan", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 138, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 6008, "dispName": "Imad Wasim", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 132, "rating": 4.6}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 6009, "dispName": "Shaheen Afridi", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 120, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 6010, "dispName": "Naseem Shah", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 110, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 6011, "dispName": "Haris Rauf", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 6012, "dispName": "Mohammad Amir", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 90, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 6013, "dispName": "Abbas Afridi", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 80, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 6014, "dispName": "Abrar Ahmed", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 70, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 6015, "dispName": "Azam Khan", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 150, "rating": 4.4}, "bowlingStats": {"eco": 9.5, "rating": 1.25}}]}, "squad_1_7.json": {"players": [{"id": 7001, "dispName": "Brandon King", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 138, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 7002, "dispName": "Johnson Charles", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 140, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 7003, "dispName": "Nicholas Pooran", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 158, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 7004, "dispName": "Shai Hope", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 132, "rating": 4.5}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 7005, "dispName": "Rovman Powell", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 150, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 7006, "dispName": "Shimron Hetmyer", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 160, "rating": 4.7}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 7007, "dispName": "Andre Russell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 5, "battingStats": {"sr": 180, "rating": 5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 7008, "dispName": "Romario Shepherd", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 160, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 7009, "dispName": "Roston Chase", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 125, "rating": 4.5}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 7010, "dispName": "Akeal Hosein", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 95, "rating": 4.7}, "bowlingStats": {"eco": 6.8, "rating": 2.6}}, {"id": 7011, "dispName": "Alzarri Joseph", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 7012, "dispName": "Gudakesh Motie", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 7013, "dispName": "Obed McCoy", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 7014, "dispName": "Shamar Joseph", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 85, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 7015, "dispName": "Sherfane Rutherford", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 146, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}]}, "squad_1_8.json": {"players": [{"id": 8001, "dispName": "Tanzid Hasan", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 130, "rating": 4.4}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 8002, "dispName": "Litton Das", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 135, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 8003, "dispName": "Najmul Hossain Shanto", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 125, "rating": 4.6}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 8004, "dispName": "Towhid Hridoy", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 138, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 8005, "dispName": "Shakib Al Hasan", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 128, "rating": 4.8}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 8006, "dispName": "Mahmudullah", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 126, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 8007, "dispName": "Jaker Ali", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 135, "rating": 4.4}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 8008, "dispName": "Rishad Hossain", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 120, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 8009, "dispName": "Mahedi Hasan", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 122, "rating": 4.5}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 8010, "dispName": "Taskin Ahmed", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 8011, "dispName": "Mustafizur Rahman", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 75, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 8012, "dispName": "Tanzim Hasan Sakib", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 8013, "dispName": "Shoriful Islam", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 8014, "dispName": "Soumya Sarkar", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 132, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 8015, "dispName": "Mehidy Hasan Miraz", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 124, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}]}, "squad_1_9.json": {"players": [{"id": 9001, "dispName": "Pathum Nissanka", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 138, "rating": 4.7}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 9002, "dispName": "Kusal Mendis", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 140, "rating": 4.7}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 9003, "dispName": "Kamindu Mendis", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 135, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 9004, "dispName": "Charith Asalanka", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 136, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 2.25}}, {"id": 9005, "dispName": "Dhananjaya de Silva", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 128, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 9006, "dispName": "Angelo Mathews", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 125, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 9007, "dispName": "Dasun Shanaka", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 138, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 9008, "dispName": "Wanindu Hasaranga", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 138, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 9009, "dispName": "Maheesh Theekshana", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 75, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 9010, "dispName": "Matheesha Pathirana", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 75, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 9011, "dispName": "Nuwan Thushara", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 70, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 9012, "dispName": "Dilshan Madushanka", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 9013, "dispName": "Dunith Wellalage", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 95, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 9014, "dispName": "Sadeera Samarawickrama", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 126, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 9015, "dispName": "Dushmantha Chameera", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_1105.json": {"players": [{"id": 1105001, "dispName": "Ruturaj Gaikwad", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 142, "rating": 4.9}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1105002, "dispName": "Devon Conway", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 140, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1105003, "dispName": "Rachin Ravindra", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 145, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1105004, "dispName": "Shivam Dube", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 162, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1105005, "dispName": "Ravindra Jadeja", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 136, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1105006, "dispName": "MS Dhoni", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 5, "battingStats": {"sr": 180, "rating": 5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1105007, "dispName": "Sam Curran", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 140, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1105008, "dispName": "Noor Ahmad", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 75, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105009, "dispName": "Deepak Chahar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 110, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105010, "dispName": "Matheesha Pathirana", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 75, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105011, "dispName": "Khaleel Ahmed", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105012, "dispName": "Shardul Thakur", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 125, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105013, "dispName": "Tushar Deshpande", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105014, "dispName": "Vijay Shankar", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 130, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1105015, "dispName": "Rahul Tripathi", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 145, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1105016, "dispName": "Sameer Rizvi", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 145, "rating": 4.4}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1105017, "dispName": "Mustafizur Rahman", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 75, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1105018, "dispName": "Ajinkya Rahane", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 135, "rating": 4.5}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1105019, "dispName": "Daryl Mitchell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 138, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1105020, "dispName": "Moeen Ali", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 142, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}]}, "squad_1_1106.json": {"players": [{"id": 1106001, "dispName": "Rohit Sharma", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 148, "rating": 5}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1106002, "dispName": "Ishan Kishan", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 150, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.92}}, {"id": 1106003, "dispName": "Suryakumar Yadav", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 172, "rating": 5}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 1106004, "dispName": "Tilak Varma", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 145, "rating": 4.8}, "bowlingStats": {"eco": 7.6, "rating": 2.2}}, {"id": 1106005, "dispName": "Hardik Pandya", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 152, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1106006, "dispName": "Tim David", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 165, "rating": 4.6}, "bowlingStats": {"eco": 9.5, "rating": 1.25}}, {"id": 1106007, "dispName": "Robin Minz", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 140, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.8}}, {"id": 1106008, "dispName": "Trent Boult", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 95, "rating": 4.9}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 1106009, "dispName": "Jasprit Bumrah", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 5, "battingStats": {"sr": 105, "rating": 5}, "bowlingStats": {"eco": 6.1, "rating": 2.95}}, {"id": 1106010, "dispName": "Deepak Chahar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 110, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1106011, "dispName": "Gerald Coetzee", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 95, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1106012, "dispName": "Mitchell Santner", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 130, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1106013, "dispName": "Will Jacks", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 165, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1106014, "dispName": "Piyush Chawla", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1106015, "dispName": "Romario Shepherd", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 160, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1106016, "dispName": "Nuwan Thushara", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 70, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1106017, "dispName": "Akash Madhwal", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 80, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1106018, "dispName": "Nehal Wadhera", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 142, "rating": 4.4}, "bowlingStats": {"eco": 8.2, "rating": 1.9000000000000004}}, {"id": 1106019, "dispName": "Naman Dhir", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 148, "rating": 4.4}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1106020, "dispName": "Mohammad Nabi", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 132, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}]}, "squad_1_1107.json": {"players": [{"id": 1107001, "dispName": "Faf du Plessis", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 145, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.92}}, {"id": 1107002, "dispName": "Virat Kohli", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 155, "rating": 5}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 1107003, "dispName": "Phil Salt", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 165, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.96}}, {"id": 1107004, "dispName": "Rajat Patidar", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 160, "rating": 4.7}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1107005, "dispName": "Liam Livingstone", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 155, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1107006, "dispName": "Glenn Maxwell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 160, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1107007, "dispName": "Krunal Pandya", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 135, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1107008, "dispName": "Bhuvneshwar Kumar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107009, "dispName": "Josh Hazlewood", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 70, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107010, "dispName": "Mohammed Siraj", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107011, "dispName": "Yash Dayal", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107012, "dispName": "Cameron Green", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 148, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1107013, "dispName": "Swapnil Singh", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 135, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1107014, "dispName": "Karn Sharma", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 95, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107015, "dispName": "Lockie Ferguson", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 80, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107016, "dispName": "Dinesh Karthik", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 185, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1107017, "dispName": "Mahipal Lomror", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 150, "rating": 4.5}, "bowlingStats": {"eco": 8.6, "rating": 1.7000000000000002}}, {"id": 1107018, "dispName": "Reece Topley", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1107019, "dispName": "Anuj Rawat", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 138, "rating": 4.4}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1107020, "dispName": "Mayank Markande", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_1108.json": {"players": [{"id": 1108001, "dispName": "Sunil Narine", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 5, "battingStats": {"sr": 178, "rating": 5}, "bowlingStats": {"eco": 6.6, "rating": 2.7}}, {"id": 1108002, "dispName": "Quinton de Kock", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 148, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.92}}, {"id": 1108003, "dispName": "Venkatesh Iyer", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 145, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1108004, "dispName": "Rinku Singh", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 165, "rating": 4.9}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1108005, "dispName": "Nitish Rana", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 140, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.84}}, {"id": 1108006, "dispName": "Andre Russell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 5, "battingStats": {"sr": 180, "rating": 5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1108007, "dispName": "Ramandeep Singh", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 160, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1108008, "dispName": "Harshit Rana", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 95, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1108009, "dispName": "Varun Chakaravarthy", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 70, "rating": 4.9}, "bowlingStats": {"eco": 6.8, "rating": 2.6}}, {"id": 1108010, "dispName": "Mitchell Starc", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 95, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1108011, "dispName": "Anrich Nortje", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1108012, "dispName": "Vaibhav Arora", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1108013, "dispName": "Rahmanullah Gurbaz", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 145, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1108014, "dispName": "Mayank Markande", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1108015, "dispName": "Angkrish Raghuvanshi", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 138, "rating": 4.5}, "bowlingStats": {"eco": 8.9, "rating": 1.8}}, {"id": 1108016, "dispName": "Anukul Roy", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 125, "rating": 4.4}, "bowlingStats": {"eco": 7.2, "rating": 2.4}}, {"id": 1108017, "dispName": "Chetan Sakariya", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 75, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1108018, "dispName": "Shreyas Iyer", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 145, "rating": 4.9}, "bowlingStats": {"eco": 8.8, "rating": 1.96}}, {"id": 1108019, "dispName": "Phil Salt", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 165, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.96}}, {"id": 1108020, "dispName": "Deepak Chahar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 110, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_1109.json": {"players": [{"id": 1109001, "dispName": "KL Rahul", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 142, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.96}}, {"id": 1109002, "dispName": "Jake Fraser-McGurk", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 215, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1109003, "dispName": "Harry Brook", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 152, "rating": 4.7}, "bowlingStats": {"eco": 9, "rating": 1.88}}, {"id": 1109004, "dispName": "Tristan Stubbs", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 175, "rating": 4.8}, "bowlingStats": {"eco": 8.2, "rating": 1.9000000000000004}}, {"id": 1109005, "dispName": "Abishek Porel", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 152, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1109006, "dispName": "Axar Patel", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 140, "rating": 4.8}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 1109007, "dispName": "Mitchell Starc", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 95, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1109008, "dispName": "Kuldeep Yadav", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 90, "rating": 4.9}, "bowlingStats": {"eco": 6.8, "rating": 2.6}}, {"id": 1109009, "dispName": "Mukesh Kumar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1109010, "dispName": "T Natarajan", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 75, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1109011, "dispName": "Khaleel Ahmed", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1109012, "dispName": "Faf du Plessis", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 145, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.92}}, {"id": 1109013, "dispName": "David Warner", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 140, "rating": 4.8}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1109014, "dispName": "Prithvi Shaw", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 150, "rating": 4.6}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1109015, "dispName": "Rishabh Pant", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 155, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1109016, "dispName": "Anrich Nortje", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1109017, "dispName": "Shai Hope", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 132, "rating": 4.5}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1109018, "dispName": "Lalit Yadav", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 124, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1109019, "dispName": "Rasikh Salam", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1109020, "dispName": "Ishant Sharma", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_1110.json": {"players": [{"id": 1110001, "dispName": "Travis Head", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 5, "battingStats": {"sr": 188, "rating": 5}, "bowlingStats": {"eco": 8.6, "rating": 1.7000000000000002}}, {"id": 1110002, "dispName": "Abhishek Sharma", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 195, "rating": 4.9}, "bowlingStats": {"eco": 8, "rating": 2}}, {"id": 1110003, "dispName": "Rahul Tripathi", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 145, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1110004, "dispName": "Heinrich Klaasen", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 5, "battingStats": {"sr": 180, "rating": 5}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1110005, "dispName": "Nitish Kumar Reddy", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 150, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1110006, "dispName": "Abdul Samad", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 158, "rating": 4.5}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1110007, "dispName": "Shahbaz Ahmed", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 135, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1110008, "dispName": "Pat Cummins", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 135, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110009, "dispName": "Mohammed Shami", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 85, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110010, "dispName": "Harshal Patel", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 110, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110011, "dispName": "Bhuvneshwar Kumar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110012, "dispName": "Aiden Markram", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 140, "rating": 4.7}, "bowlingStats": {"eco": 7.6, "rating": 2.2}}, {"id": 1110013, "dispName": "Ishan Kishan", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 150, "rating": 4.8}, "bowlingStats": {"eco": 9, "rating": 1.92}}, {"id": 1110014, "dispName": "Jaydev Unadkat", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 90, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110015, "dispName": "Washington Sundar", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 130, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1110016, "dispName": "Umran Malik", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 70, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110017, "dispName": "T Natarajan", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 75, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1110018, "dispName": "Abhinav Manohar", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 145, "rating": 4.5}, "bowlingStats": {"eco": 9, "rating": 1.8}}, {"id": 1110019, "dispName": "Brydon Carse", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 135, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1110020, "dispName": "Mayank Agarwal", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 130, "rating": 4.5}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}]}, "squad_1_1111.json": {"players": [{"id": 1111001, "dispName": "Prabhsimran Singh", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 155, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1111002, "dispName": "Shreyas Iyer", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 145, "rating": 4.9}, "bowlingStats": {"eco": 8.8, "rating": 1.96}}, {"id": 1111003, "dispName": "Glenn Maxwell", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 160, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1111004, "dispName": "Marcus Stoinis", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 150, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1111005, "dispName": "Shashank Singh", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 168, "rating": 4.8}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1111006, "dispName": "Ashutosh Sharma", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 170, "rating": 4.7}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1111007, "dispName": "Sam Curran", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 140, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1111008, "dispName": "Harpreet Brar", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 132, "rating": 4.6}, "bowlingStats": {"eco": 6.9, "rating": 2.55}}, {"id": 1111009, "dispName": "Yuzvendra Chahal", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 70, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1111010, "dispName": "Arshdeep Singh", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 80, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1111011, "dispName": "Kagiso Rabada", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 85, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1111012, "dispName": "Jonny Bairstow", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 150, "rating": 4.7}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1111013, "dispName": "Harshal Patel", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 110, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1111014, "dispName": "Jitesh Sharma", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 152, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1111015, "dispName": "Liam Livingstone", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 155, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1111016, "dispName": "Rahul Chahar", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1111017, "dispName": "Shikhar Dhawan", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 135, "rating": 4.7}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1111018, "dispName": "Rilee Rossouw", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 150, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1111019, "dispName": "Chris Woakes", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 115, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1111020, "dispName": "Lockie Ferguson", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 80, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}]}, "squad_1_1188.json": {"players": [{"id": 1188001, "dispName": "Yashasvi Jaiswal", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 158, "rating": 4.9}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1188002, "dispName": "Sanju Samson", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 152, "rating": 4.9}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1188003, "dispName": "Riyan Parag", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 155, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1188004, "dispName": "Dhruv Jurel", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 142, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1188005, "dispName": "Shimron Hetmyer", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 160, "rating": 4.7}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1188006, "dispName": "Wanindu Hasaranga", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 138, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1188007, "dispName": "Jofra Archer", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 120, "rating": 4.8}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188008, "dispName": "Trent Boult", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 95, "rating": 4.9}, "bowlingStats": {"eco": 7, "rating": 2.5}}, {"id": 1188009, "dispName": "Yuzvendra Chahal", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 70, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188010, "dispName": "Sandeep Sharma", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 80, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188011, "dispName": "Avesh Khan", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188012, "dispName": "Jos Buttler", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 5, "battingStats": {"sr": 155, "rating": 5}, "bowlingStats": {"eco": 9, "rating": 2}}, {"id": 1188013, "dispName": "Maheesh Theekshana", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 75, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188014, "dispName": "Ravichandran Ashwin", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 125, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1188015, "dispName": "Nitish Rana", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 140, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.84}}, {"id": 1188016, "dispName": "Akash Deep", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188017, "dispName": "Nandre Burger", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 80, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188018, "dispName": "Rovman Powell", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 150, "rating": 4.6}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1188019, "dispName": "Navdeep Saini", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 75, "rating": 4.4}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1188020, "dispName": "Tom Kohler-Cadmore", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.4, "battingStats": {"sr": 138, "rating": 4.4}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}]}, "squad_1_1379.json": {"players": [{"id": 1379001, "dispName": "Shubman Gill", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 148, "rating": 4.9}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1379002, "dispName": "Jos Buttler", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 5, "battingStats": {"sr": 155, "rating": 5}, "bowlingStats": {"eco": 9, "rating": 2}}, {"id": 1379003, "dispName": "Sai Sudharsan", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 142, "rating": 4.8}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1379004, "dispName": "David Miller", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.8, "battingStats": {"sr": 152, "rating": 4.8}, "bowlingStats": {"eco": 8.5, "rating": 1.75}}, {"id": 1379005, "dispName": "Shahrukh Khan", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 160, "rating": 4.6}, "bowlingStats": {"eco": 8.8, "rating": 1.5999999999999996}}, {"id": 1379006, "dispName": "Rahul Tewatia", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 158, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1379007, "dispName": "Washington Sundar", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 130, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1379008, "dispName": "Rashid Khan", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 5, "battingStats": {"sr": 165, "rating": 5}, "bowlingStats": {"eco": 6.7, "rating": 2.65}}, {"id": 1379009, "dispName": "Mohammed Shami", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 85, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379010, "dispName": "Kagiso Rabada", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.9, "battingStats": {"sr": 85, "rating": 4.9}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379011, "dispName": "Mohit Sharma", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 85, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379012, "dispName": "Prasidh Krishna", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 75, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379013, "dispName": "Gerald Coetzee", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 95, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379014, "dispName": "Azmatullah Omarzai", "skillId": 3, "secSkillId": 3, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 138, "rating": 4.6}, "bowlingStats": {"eco": 7.5, "rating": 4.0}}, {"id": 1379015, "dispName": "Noor Ahmad", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 75, "rating": 4.7}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379016, "dispName": "Umesh Yadav", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 95, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379017, "dispName": "Wriddhiman Saha", "skillId": 4, "secSkillId": 4, "countryId": 1, "rating": 4.6, "battingStats": {"sr": 138, "rating": 4.6}, "bowlingStats": {"eco": 9, "rating": 1.5}}, {"id": 1379018, "dispName": "Joshua Little", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 75, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379019, "dispName": "Spencer Johnson", "skillId": 2, "secSkillId": 2, "countryId": 1, "rating": 4.5, "battingStats": {"sr": 80, "rating": 4.5}, "bowlingStats": {"eco": 7.5, "rating": 4.5}}, {"id": 1379020, "dispName": "Kane Williamson", "skillId": 1, "secSkillId": 1, "countryId": 1, "rating": 4.7, "battingStats": {"sr": 126, "rating": 4.7}, "bowlingStats": {"eco": 8, "rating": 2}}]}};



    

    try {

        var _defSquad = window.__LC_SQUADS["squad_1_1.json"];

        window.__LC_SQUADS = new Proxy(window.__LC_SQUADS, {

            get: function(target, prop) {

                if (prop in target && target[prop] && target[prop].players && target[prop].players.length) {

                    return target[prop];

                }

                if (typeof prop === "string" && prop.indexOf("squad_") === 0) {

                    return target["squad_1_2.json"] || _defSquad;

                }

                return target[prop] || _defSquad;

            }

        });

    try {

        if (window.__LC_SQUADS) {

            window.__LC_ALL_PLAYERS = {};

            for (var _k in window.__LC_SQUADS) {

                var _sq = window.__LC_SQUADS[_k];

                if (_sq && _sq.players && Array.isArray(_sq.players)) {

                    for (var _pi = 0; _pi < _sq.players.length; _pi++) {

                        var _p = _sq.players[_pi];

                        window.__LC_ALL_PLAYERS[_p.id] = _p;

                        window.__LC_ALL_PLAYERS[String(_p.id)] = _p;

                    }

                }

            }

        }

    } catch(e) {}



    } catch(e) {}



    window.__getOfflineFeed = function(url) {

        var str = getMockResponse(url);

        if (str) {

            try { return JSON.parse(str); } catch(e) {}

        }

        return null;

    };



    



    // Safe Mock Response Provider

    function getMockResponse(url) {

        if (!url || typeof url !== 'string') return null;



        if (url.includes('/services/feed/config')) {
            var raw = window.__LC_CONFIG;
            var p = (raw && raw.Value && raw.Value.Config) || (raw && raw.Config) || (raw && raw.Value) || raw;
            return JSON.stringify({ Value: p });
        }
        if (url.includes('/services/feed/translation')) {
            var raw = window.__LC_TRANS;
            var p = (raw && raw.Value && raw.Value.Translations) || (raw && raw.Translations) || (raw && raw.Value) || raw;
            return JSON.stringify({ Value: p });
        }

        if (url.includes('/services/feeds/master_1.json')) {

            return JSON.stringify({ Value: window.__LC_MASTER });

        }

        if (url.includes('/services/feeds/squads/')) {

            for (var key in window.__LC_SQUADS) {

                if (url.includes(key)) {

                    return JSON.stringify({ Value: window.__LC_SQUADS[key] });

                }

            }

            return JSON.stringify({ Value: window.__LC_SQUADS['squad_1_1.json'] || {} });

        }

        if (url.includes('/services/gameplay/resume')) {

            return JSON.stringify({

                meta: { retVal: 1 },

                data: {

                    totalCoins: 10000,

                    minCoinsFriends: 200,

                    minCoinsOnline: 200,

                    minCoinsSolo: 200,

                    minCoinsSuperFriends: 200,

                    minCoinsSuperOnline: 200,

                    minCoinsSuperSolo: 200,

                    gameId: null,

                    isdailybonus: 0,

                    isbonus: 0

                }

            });

        }

        if (url.includes('/services/user/profile') || url.includes('/services/user/get-balance') || url.includes('/services/gameplay/profile/')) {
            var profName = "Player", profGuid = "user_cricket_07", favInt = 1, favDom = 1;
            var soloStats = { games: 0, win: 0, loss: 0, tie: 0, coins: 10000 };
            try {
                var rawU = localStorage.getItem("DMCRK_RAW");
                if (rawU) {
                    var decU = rawU.indexOf("%7B") === 0 ? decodeURIComponent(rawU) : rawU;
                    var parsedU = JSON.parse(decU);
                    if (parsedU && (parsedU.GUID || parsedU.guid)) profGuid = parsedU.GUID || parsedU.guid;
                    if (parsedU && parsedU.userName) profName = parsedU.userName;
                }
                if (localStorage.getItem("userCustomName")) profName = localStorage.getItem("userCustomName");
                if (localStorage.getItem("lcFavIntTeam")) favInt = Number(localStorage.getItem("lcFavIntTeam")) || 1;
                if (localStorage.getItem("lcFavIplTeam")) favDom = Number(localStorage.getItem("lcFavIplTeam")) || 1;
                var ss = localStorage.getItem("lc_solo_stats");
                if (ss) soloStats = Object.assign(soloStats, JSON.parse(ss));
            } catch(e) {}
            var profInfo = { guid: profGuid, userGuid: profGuid, userName: profName, favInternationalTeamId: favInt, favIplTeamId: favDom, totalCoins: soloStats.coins, totalGames: soloStats.games, totalWin: soloStats.win, totalLoss: soloStats.loss, totalTie: soloStats.tie, totalSoloGames: soloStats.games, totalSoloWin: soloStats.win, totalSoloLoss: soloStats.loss, totalSoloTie: soloStats.tie, rank: 1 };
            return JSON.stringify({ meta: { retVal: 1 }, data: Object.assign({ userInfo: profInfo }, profInfo) });
        }
        if (url.includes('/services/leaderboards/overall/')) {
            var lbName = "Player", lbGuid = "user_cricket_07", lbPic = "./images/avatar/0.png";
            var lbStats = { games: 0, win: 0, loss: 0, tie: 0, coins: 10000 };
            try {
                var rLb = localStorage.getItem("DMCRK_RAW");
                if (rLb) {
                    var dLb = rLb.indexOf("%7B") === 0 ? decodeURIComponent(rLb) : rLb;
                    var pLb = JSON.parse(dLb);
                    if (pLb && (pLb.GUID || pLb.guid)) lbGuid = pLb.GUID || pLb.guid;
                    if (pLb && pLb.userName) lbName = pLb.userName;
                    if (pLb && pLb.profilePic) lbPic = pLb.profilePic;
                }
                var sLb = localStorage.getItem("lc_solo_stats");
                if (sLb) lbStats = Object.assign(lbStats, JSON.parse(sLb));
            } catch(e) {}
            return JSON.stringify({ meta: { retVal: 1 }, data: { userInfo: [
                { rank: 1, curRno: 1, userGuid: lbGuid, profileUrl: lbPic, userName: lbName, totalGames: lbStats.games, totalWin: lbStats.win, totalLoss: lbStats.loss, totalTie: lbStats.tie, coins: lbStats.coins },
                { rank: 2, curRno: 2, userGuid: "bot_virat", profileUrl: "./images/avatar/1.png", userName: "VIRAT BOT", totalGames: 8, totalWin: 5, totalLoss: 3, totalTie: 0, coins: 9250 },
                { rank: 3, curRno: 3, userGuid: "bot_rohit", profileUrl: "./images/avatar/2.png", userName: "ROHIT_HITMAN_45", totalGames: 6, totalWin: 3, totalLoss: 3, totalTie: 0, coins: 8500 }
            ] } });
        }
        if (url.includes('/services/leaderboards/user/')) {
            var uName = "Player", uGuid = "user_cricket_07", uPic = "./images/avatar/0.png";
            var uStats = { games: 0, win: 0, loss: 0, tie: 0, coins: 10000 };
            try {
                var rU = localStorage.getItem("DMCRK_RAW");
                if (rU) {
                    var dU = rU.indexOf("%7B") === 0 ? decodeURIComponent(rU) : rU;
                    var pU = JSON.parse(dU);
                    if (pU && (pU.GUID || pU.guid)) uGuid = pU.GUID || pU.guid;
                    if (pU && pU.userName) uName = pU.userName;
                    if (pU && pU.profilePic) uPic = pU.profilePic;
                }
                var sU = localStorage.getItem("lc_solo_stats");
                if (sU) uStats = Object.assign(uStats, JSON.parse(sU));
            } catch(e) {}
            return JSON.stringify({ meta: { retVal: 1 }, data: { userInfo: { rank: 1, curRno: 1, userGuid: uGuid, profileUrl: uPic, userName: uName, totalGames: uStats.games, totalWin: uStats.win, totalLoss: uStats.loss, totalTie: uStats.tie, coins: uStats.coins } } });
        }

        return null;

    }



    window.__getOfflineFeed = function(url) {

        var str = getMockResponse(url);

        if (str) {

            try { return JSON.parse(str); } catch(e) {}

        }

        return null;

    };



    // 1. Intercept XMLHttpRequest safely

    var RealXHR = window.XMLHttpRequest;

    class MockXMLHttpRequest extends RealXHR {
        constructor() {
            super();
            this._isMock = false;
            this._mockResponseText = "";
            this._mockStatus = 200;
            this._mockStatusText = "OK";
            this._mockReadyState = 0;
            this._mockListeners = {};
        }

        addEventListener(event, callback) {
            if (this._isMock) {
                this._mockListeners[event] = this._mockListeners[event] || [];
                this._mockListeners[event].push(callback);
            }
            return super.addEventListener.apply(this, arguments);
        }

        removeEventListener(event, callback) {
            if (this._isMock && this._mockListeners[event]) {
                this._mockListeners[event] = this._mockListeners[event].filter(function(cb) { return cb !== callback; });
            }
            return super.removeEventListener.apply(this, arguments);
        }

        open(method, url) {
            var mock = getMockResponse(url);
            if (mock !== null) {
                this._isMock = true;
                this._mockResponseText = mock;
                this._mockReadyState = 1;
                var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }
                setTimeout(function() {
                    if (typeof self.onreadystatechange === 'function') self.onreadystatechange();
                    try { self.dispatchEvent(new Event('readystatechange')); } catch(e){}
                }, 0);
                return;
            }
            return super.open.apply(this, arguments);
        }

        setRequestHeader(header, value) {
            if (this._isMock) return;
            return super.setRequestHeader.apply(this, arguments);
        }

        getAllResponseHeaders() {
            if (this._isMock) return "content-type: application/json\r\n";
            return super.getAllResponseHeaders();
        }

        getResponseHeader(name) {
            if (this._isMock && name && name.toLowerCase() === 'content-type') return "application/json";
            return super.getResponseHeader(name);
        }

        get readyState() {
            if (this._isMock) return this._mockReadyState;
            return super.readyState;
        }

        get status() {
            if (this._isMock) return this._mockStatus;
            return super.status;
        }

        get statusText() {
            if (this._isMock) return this._mockStatusText;
            return super.statusText;
        }

        get responseText() {
            if (this._isMock) return this._mockResponseText;
            return super.responseText;
        }

        get response() {
            if (this._isMock) return this._mockResponseText;
            return super.response;
        }

        send(body) {
            if (this._isMock) {
                var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }
                setTimeout(function() {
                    self._mockReadyState = 4;
                    self._mockStatus = 200;
                    self._mockStatusText = "OK";
                    if (typeof self.onreadystatechange === 'function') self.onreadystatechange();
                    if (typeof self.onload === 'function') self.onload();
                    try { self.dispatchEvent(new Event('readystatechange')); } catch(e){}
                    try { self.dispatchEvent(new Event('load')); } catch(e){}
                    if (self._mockListeners['load']) {
                        self._mockListeners['load'].forEach(function(cb) {
                            try { cb.call(self, { type: 'load', target: self }); } catch(e) {}
                        });
                    }
                }, 5);
                return;
            }
            return super.send.apply(this, arguments);
        }
    }

    window.XMLHttpRequest = MockXMLHttpRequest;



    // 2. Intercept fetch

    if (window.fetch) {

        var origFetch = window.fetch;

        window.fetch = function(url, options) {

            var mock = getMockResponse(url);

            if (mock !== null) {

                return Promise.resolve(new Response(mock, {

                    status: 200,

                    headers: { 'Content-Type': 'application/json' }

                }));

            }

            return origFetch.apply(this, arguments);

        };

    }



    console.log("⚡ [OfflineBundle] Safe Mock Data Interceptor Active!");

})();



// ======================================================================================

// 🏏 IN-APP OFFLINE CRICKET SOCKET ENGINE - PROFESSIONAL LIVE SCORECARD & MATCH ENGINE

// ======================================================================================

(function() {

    function getEquation(room, sc) {

        if (!room || room.currentInnings !== 2 || !room.target) return null;

        var curRuns = (sc && sc.inningsInfo && typeof sc.inningsInfo.Total !== 'undefined') ? sc.inningsInfo.Total : 0;

        var curBalls = (sc && sc.inningsInfo && typeof sc.inningsInfo.Balls !== 'undefined') ? sc.inningsInfo.Balls : 0;

        var maxBalls = (room.overCount || 1) * 6;

        var runsRequired = Math.max(0, room.target - curRuns);

        var ballsRemaining = Math.max(0, maxBalls - curBalls);

        return {

            runsRequired: runsRequired,

            ballsRemaining: ballsRemaining

        };

    }



    function getSquadPlayers(teamId) {

        var key = "squad_1_" + teamId + ".json";

        if (window.__LC_SQUADS && window.__LC_SQUADS[key] && window.__LC_SQUADS[key].players && window.__LC_SQUADS[key].players.length) {

            return window.__LC_SQUADS[key].players;

        }

        var defaultList = [];

        for (var i = 1; i <= 15; i++) {

            defaultList.push({ id: (teamId * 1000) + i, dispName: "Player " + i, skillId: i <= 5 ? 1 : (i <= 7 ? 4 : 2) });

        }

        return defaultList;

    }



    var standardDeliveryCards = window.standardDeliveryCards = [

        { bS: 6, bN: "Full Toss", name: "Full Toss" },

        { bS: 5, bN: "Bouncer", name: "Bouncer" },

        { bS: 4, bN: "Short Ball", name: "Short Ball" },

        { bS: 3, bN: "Good Length", name: "Good Length" },

        { bS: 2, bN: "Slower Ball", name: "Slower Ball" },

        { bS: 1, bN: "Yorker", name: "Yorker" }

    ];



    var standardFieldGrid = [

        [0, "-2", 0, "-2", 1, 1, 2, 3, "-2", 1, 4, 6],

        ["leg bye", 1, "-2", 2, 3, 1, 4, "-2", "no ball", 0, 6, "wide"],

        [0, 0, "-2", 2, 1, 1, 4, "-2", 6, 1, 4, 2],

        [0, 1, 1, 0, "-2", 1, "-2", 1, 2, 4, 4, 6],

        [0, 4, "-2", 1, 1, 0, 4, 2, "-2", "no ball", 6, 1],

        ["leg bye", "-2", 0, 0, 1, 2, 2, 1, 2, 6, 3, 0]

    ];
    if (typeof window !== "undefined") { window.standardFieldGrid = standardFieldGrid; }




    

    function getEligibleBowler(bwlList, prevBowlerId, sc, roomOvers) {

        var maxDel = 6;

        var ro = Number(roomOvers) || 5;

        if (ro >= 50) maxDel = 60;

        else if (ro >= 20) maxDel = 24;

        else if (ro >= 10) maxDel = 12;

        else maxDel = 6;



        var candidates = [];

        for (var i = 0; i < bwlList.length; i++) {

            var pid = bwlList[i];

            var pl = (window.__LC_ALL_PLAYERS && window.__LC_ALL_PLAYERS[pid]) || null;

            var isBwlOrAr = pl ? (pl.skillId === 2 || pl.skillId === 3) : true;

            if (!isBwlOrAr) continue; // Pure batsman or keeper cannot bowl!



            if (prevBowlerId && String(pid) === String(prevBowlerId)) continue; // No consecutive overs



            var bRec = sc && sc.bowlsc && sc.bowlsc.filter(function(b){ return String(b.id) === String(pid); })[0];

            var balls = bRec ? (bRec.B || 0) : 0;

            if (balls >= maxDel) continue; // Over quota reached!



            candidates.push({ id: pid, balls: balls });

        }



        if (candidates.length > 0) {

            candidates.sort(function(a, b){ return a.balls - b.balls; });

            return candidates[0].id;

        }



        for (var j = 0; j < bwlList.length; j++) {

            var pid2 = bwlList[j];

            if (prevBowlerId && String(pid2) === String(prevBowlerId)) continue;

            var pl2 = (window.__LC_ALL_PLAYERS && window.__LC_ALL_PLAYERS[pid2]) || null;

            if (!pl2 || pl2.skillId === 2 || pl2.skillId === 3) return pid2;

        }



        for (var k = 0; k < bwlList.length; k++) {
            if (!prevBowlerId || String(bwlList[k]) !== String(prevBowlerId)) return bwlList[k];
        }
        return bwlList[0];

    }


    function getCleanPlayerId(p) {
        if (p === null || p === undefined) return null;
        if (typeof p === 'object') {
            var pid = p.id !== undefined ? p.id : (p.player_id !== undefined ? p.player_id : p.playerId);
            return pid !== undefined ? String(pid).trim() : null;
        }
        return String(p).trim();
    }


    // Sync ball & wicket announcements to exact React scorecard commit (#9/#11)
    if (typeof window !== "undefined") {
        window.__pendingBallAnnounce = [];
        window.__pendingBallAnnounceTimer = null;
        window.__clearPendingBallAnnounce = function() {
            window.__pendingBallAnnounce = [];
            if (window.__pendingBallAnnounceTimer) {
                clearTimeout(window.__pendingBallAnnounceTimer);
                window.__pendingBallAnnounceTimer = null;
            }
        };
        window.__flushPendingBallAnnounce = function() {
            if (!window.__pendingBallAnnounce || !window.__pendingBallAnnounce.length) return;
            var msgs = window.__pendingBallAnnounce.slice();
            window.__pendingBallAnnounce = [];
            if (window.__pendingBallAnnounceTimer) {
                clearTimeout(window.__pendingBallAnnounceTimer);
                window.__pendingBallAnnounceTimer = null;
            }
            var combined = msgs.join(" ");
            try { if (window.announceLive) window.announceLive(combined); } catch(e) {}
        };
        window.__queueBallAnnounce = function(msg, expectedInnings, socketRef) {
            if (!msg) return;
            if (socketRef && (!socketRef.room || (socketRef.room.currentInnings !== expectedInnings && !socketRef.isMatchEnded))) return;
            window.__pendingBallAnnounce = window.__pendingBallAnnounce || [];
            if (msg.indexOf(" Out!") !== -1) {
                window.__pendingBallAnnounce.push(msg);
            } else {
                window.__pendingBallAnnounce.unshift(msg);
            }
            if (window.__pendingBallAnnounceTimer) clearTimeout(window.__pendingBallAnnounceTimer);
            window.__pendingBallAnnounceTimer = setTimeout(function() {
                if (socketRef && (!socketRef.room || (socketRef.room.currentInnings !== expectedInnings && !socketRef.isMatchEnded))) {
                    window.__clearPendingBallAnnounce();
                    return;
                }
                window.__flushPendingBallAnnounce();
            }, 7000);
        };
    }

    function OfflineCricketSocket() {

        console.log("⚡ [CricketSocket] Initializing Hybrid Online/Offline Engine...");

        var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }

        this.listeners = {};

        var _cGuid = "USER_SOLO";
        try {
            var _cRaw = localStorage.getItem("DMCRK_RAW");
            if (_cRaw) {
                var _cParsed = JSON.parse(_cRaw);
                if (_cParsed && (_cParsed.GUID || _cParsed.guid)) _cGuid = _cParsed.GUID || _cParsed.guid;
            }
        } catch(e) {}
        this.userId = getActiveUserGuid();

        this.roomId = "LOCAL_ROOM_1";

        this.connected = true;

        this.isOnline = false;

        this.offlineSolo = !!(typeof window !== "undefined" && window.__FORCE_OFFLINE_SOLO);
        if (this.offlineSolo) { this.isLiveMatch = false; this.matchMode = "OFFLINE_SOLO"; }

        var _initOvers = (typeof window !== "undefined") && (

            (window.__SELECTED_OVERS) ||

            (window.localStorage && Number(window.localStorage.getItem("userSelectedOver"))) ||

            (window.localStorage && Number(window.localStorage.getItem("selectedOvers"))) ||

            5

        );

        var _selfRoom = this.room = {

            overCount: _initOvers || 5,

            venueId: 1,

            currentInnings: 1,

            battingUserId: null,

            bowlingUserId: null,

            players: [

                { id: this.userId, teamId: 1, playing11: [] },

                { id: "AI_BOT", teamId: 2, playing11: [] }

            ],

            scorecard: null

        };



        var LIVE_SERVER_URL = (typeof window !== "undefined" && window.__LIVE_SERVER_URL)
        || (typeof localStorage !== "undefined" && localStorage.getItem("liveServerUrl"))
        || (typeof window !== "undefined" && window.location.origin && window.location.origin.indexOf("localhost") !== -1 ? window.location.origin : "https://lockdown-cricket.onrender.com");



        this.liveSocket = null;
        this.isOnline = false;
        this.liveAuthenticated = false;
        this.offlineSolo = true;
        this.isLiveMatch = false;
        this.matchMode = "OFFLINE_SOLO";
        this.connected = true;
    }

    OfflineCricketSocket.prototype.connectLiveServer = function() {
        if (this.liveSocket) {
            if (!this.liveSocket.connected && typeof this.liveSocket.connect === "function") {
                try {
                    console.log("🌐 [CricketSocket] Reconnecting existing liveSocket...");
                    this.liveSocket.connect();
                } catch(e) {}
            }
            return;
        }
        var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }
        var LIVE_SERVER_URL = (typeof window !== "undefined" && window.__LIVE_SERVER_URL)
            || (typeof localStorage !== "undefined" && localStorage.getItem("liveServerUrl"))
            || "https://lockdown-cricket.onrender.com";
        if (typeof io === "undefined") return;
        try {
            console.log("🌐 [CricketSocket] Connecting to live online server on user request...");
            this.liveSocket = io(LIVE_SERVER_URL, {
                path: "/ldsocket/",
                transports: ["websocket", "polling"],
                timeout: 4000,
                reconnection: true
            });

            this.liveSocket.on("connect", function() {
                console.log("🎉 CONNECTED TO REAL ONLINE MULTIPLAYER SERVER! Socket ID:", self.liveSocket.id);
                self.isOnline = true;
                self.liveAuthenticated = false;
                self._authInFlight = false;
                if (self.isLiveMatch && self.matchMode === "ONLINE_IN_MATCH") {
                    self.emitLocal("connect");
                }
            });

            this.liveSocket.on("disconnect", function() {
                self.isOnline = false;
                self.liveAuthenticated = false;
                if (self.isLiveMatch && self.matchMode === "ONLINE_IN_MATCH" && !self.offlineSolo && !(typeof window !== "undefined" && window.__FORCE_OFFLINE_SOLO)) {
                    self.emitLocal("disconnect");
                }
            });

            this.liveSocket.on("connect_error", function(err) {
                self.isOnline = false;
                if (self.isLiveMatch && self.matchMode === "ONLINE_IN_MATCH" && !self.offlineSolo) {
                    var msg = "Online server unavailable (" + ((err && err.message) || "connection failed") + "). Please retry.";
                    console.error("[Online]", msg);
                    try { if (window.announceLive) window.announceLive(msg); } catch(e) {}
                    if (!self._lastConnErrAt || Date.now() - self._lastConnErrAt > 4000) {
                        self._lastConnErrAt = Date.now();
                        try { self.emitLocal("ERROR", { code: "CONN_ERR", message: msg }); } catch(e) {}
                    }
                }
            });

            this.liveSocket.on("AUTHORIZED", function(authData) {
                self.liveAuthenticated = true;
                self._authInFlight = false;
                if (!self.isLiveMatch || self.matchMode !== "ONLINE_IN_MATCH" || self.offlineSolo) return;
                if (authData && authData.sessionToken) {
                    try { localStorage.setItem("userSessionToken", authData.sessionToken); } catch(e) {}
                }
                if (authData && authData.uid) {
                    self.userId = authData.uid;
                    if (self.room && self.room.players && self.room.players[0]) {
                        self.room.players[0].id = authData.uid;
                    }
                    try {
                        localStorage.setItem("userInstallGuid", authData.uid);
                        var rawCookie = localStorage.getItem("DMCRK_RAW");
                        var prof = {};
                        try { prof = rawCookie ? JSON.parse(decodeURIComponent(rawCookie)) : {}; } catch(pe) { prof = {}; }
                        prof.GUID = authData.uid;
                        prof.guid = authData.uid;
                        if (authData.userName) prof.userName = authData.userName;
                        if (typeof authData.totalCoins === "number") prof.totalCoins = authData.totalCoins;
                        var encoded = encodeURIComponent(JSON.stringify(prof));
                        localStorage.setItem("DMCRK_RAW", encoded);
                        document.cookie = "DMCRK_RAW=" + encoded + "; path=/; max-age=31536000";
                        if (window.__LC_USER) {
                            window.__LC_USER.GUID = authData.uid;
                            window.__LC_USER.guid = authData.uid;
                            if (authData.userName) window.__LC_USER.userName = authData.userName;
                        }
                    } catch(e) {}
                }
                self.emitLocal("AUTHORIZED", authData);
            });

            this.liveSocket.on("AUTH_ERROR", function(err) {
                if (!self.isLiveMatch || self.matchMode !== "ONLINE_IN_MATCH" || self.offlineSolo) return;
                try { localStorage.removeItem("userSessionToken"); } catch(e) {}
                if (!self._liveAuthRetried) {
                    self._liveAuthRetried = true;
                    try { self.liveSocket.emit("authenticate", {}); } catch(e) {}
                }
            });

            if (typeof this.liveSocket.onAny === "function") {
                this.liveSocket.onAny(function(ev, data) {
                    if (!self.isLiveMatch || self.matchMode !== "ONLINE_IN_MATCH" || self.offlineSolo) {
                        return;
                    }
                    if (ev === "connect" || ev === "disconnect" || ev === "connect_error" || ev === "AUTHORIZED" || ev === "AUTH_ERROR") return;
                    var outData = data;
                    if (self._reactUserId && self.userId && self._reactUserId !== self.userId && data && typeof data === "object") {
                        var remapUid = function(val) {
                            if (val === self.userId) return self._reactUserId;
                            if (Array.isArray(val)) return val.map(remapUid);
                            if (val && typeof val === "object") {
                                var res = {};
                                for (var k in val) {
                                    if (Object.prototype.hasOwnProperty.call(val, k)) {
                                        var nk = (k === self.userId) ? self._reactUserId : k;
                                        res[nk] = remapUid(val[k]);
                                    }
                                }
                                return res;
                            }
                            return val;
                        };
                        try { outData = remapUid(data); } catch(e) { outData = data; }
                    }
                    self.emitLocal(ev, outData);
                });
            }
        } catch(e) {
            console.warn("Could not connect live socket:", e);
            this.liveSocket = null;
        }
    };

    OfflineCricketSocket.prototype.on = function(event, callback) {

        if (!this.listeners[event]) {

            this.listeners[event] = [];

        }

        this.listeners[event].push(callback);

        if (event === "connect" && this.connected) {

            setTimeout(function() {

                try { callback(); } catch(e) {}

            }, 50);

        }

    };



    OfflineCricketSocket.prototype.off = function(event, callback) {

        if (!this.listeners[event]) return;

        if (!callback) {

            delete this.listeners[event];

        } else {

            this.listeners[event] = this.listeners[event].filter(function(cb) { return cb !== callback; });

        }

    };



    OfflineCricketSocket.prototype.enterOfflineSolo = function() {
        this.offlineSolo = true;
        this.isOnline = false;
        this.isLiveMatch = false;
        this.matchMode = "OFFLINE_SOLO";
        if (typeof window !== "undefined") {
            window.__FORCE_OFFLINE_SOLO = true;
            window.__ONLINE_OPPONENT = null;
            if (window.reconnectInterval) { clearInterval(window.reconnectInterval); window.reconnectInterval = null; }
        }
        if (this.liveSocket) { try { this.liveSocket.disconnect(); } catch(e) {} this.liveSocket = null; }
    };



    OfflineCricketSocket.prototype.disconnect = function() {
        if (this.matchMode === "OFFLINE_SOLO" || this.offlineSolo) {
            // Keep local socket alive for offline solo play
            return;
        }
        this.connected = false;
        if (this.liveSocket) {
            try { this.liveSocket.disconnect(); } catch(e) {}
        }
        this.emitLocal("disconnect");
    };



    OfflineCricketSocket.prototype.emitLocal = function(event, data) {
        if (this.offlineSolo || this.matchMode === "OFFLINE_SOLO" || !this.isLiveMatch) {
            if (event === "disconnect" || event === "connect_error" || event === "OPP_DISCONNECTED" || event === "PAUSE_GAME") {
                console.log("🛡️ [OfflineEngine] Suppressed network event during solo match:", event);
                return;
            }
        }

        if (data && typeof data === "object" && !Array.isArray(data) && data.eventID === undefined) {
            if (typeof window !== "undefined") {
                window._offlineEventSeq = ((window._offlineEventSeq || 0) + 1) % 1000;
                data.eventID = (Date.now() * 1000) + window._offlineEventSeq;
            } else {
                data.eventID = Date.now() * 1000 + Math.floor(Math.random() * 1000);
            }
        }

        try { if (typeof window !== "undefined" && this.room) { window.room = this.room; window.scorecard = this.room.scorecard; window._offlineRoom = this.room; } } catch(e){}

        var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }

        var fns = this.listeners[event];

        if (fns) {

            fns.forEach(function(fn) {

                try { fn(data); } catch(e) { console.error("Socket handler error:", event, e); }

            });

        }

        if (event === "START_BALL") {

            self.isOverTransition = false;



            if (self.room && self.room.bowlingUserId !== self.userId) {

                setTimeout(function() {

                    var cIdx = Math.floor(Math.random() * 6);

                    // Bowling sound completely removed

                    self.emitLocal("ON_BOWL", { cardIndex: cIdx, eventID: Date.now() });

                }, 450);

            }

            if (self.room && self.room.bowlingUserId === self.userId) {

                if (self._autoBowlTimer) { clearTimeout(self._autoBowlTimer); self._autoBowlTimer = null; }

                // Auto-bowl disabled: Accessible engine waits indefinitely for visually impaired user

            }

        }

    };



    
    
    OfflineCricketSocket.prototype.setManagedTimeout = function(fn, ms) {
        var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }
        var t = setTimeout(function() {
            if (self.roomTimers) {
                self.roomTimers = self.roomTimers.filter(function(id) { return id !== t; });
            }
            fn();
        }, ms);
        if (!this.roomTimers) this.roomTimers = [];
        this.roomTimers.push(t);
        return t;
    };

    OfflineCricketSocket.prototype.clearAllTimers = function() {
        if (this._autoBowlTimer) { clearTimeout(this._autoBowlTimer); this._autoBowlTimer = null; }
        if (this.roomTimers && this.roomTimers.length) {
            for (var i = 0; i < this.roomTimers.length; i++) {
                clearTimeout(this.roomTimers[i]);
            }
            this.roomTimers = [];
        }
    };

    OfflineCricketSocket.prototype.resetMatch = function(preserveMode) {

        if (!preserveMode) {
            this.matchMode = "OFFLINE_SOLO";
            this.isLiveMatch = false;
        }
        this.clearAllTimers();
        if (typeof window !== "undefined" && window.__clearPendingBallAnnounce) window.__clearPendingBallAnnounce();

        this.isMatchEnded = false;
        this.isOverTransition = false;
        if (this._inn1Timer) { clearTimeout(this._inn1Timer); this._inn1Timer = null; }
    if (this._inn2Timer) { clearTimeout(this._inn2Timer); this._inn2Timer = null; }
    if (this._overEndBwlTimer) { clearTimeout(this._overEndBwlTimer); this._overEndBwlTimer = null; }
    if (this._wktBatTimer) { clearTimeout(this._wktBatTimer); this._wktBatTimer = null; }
    if (this._bwlSeqTimers && this._bwlSeqTimers.length) { this._bwlSeqTimers.forEach(function(t){ clearTimeout(t); }); }
    this._bwlSeqTimers = [];
    if (this._openBatSeqTimers && this._openBatSeqTimers.length) { this._openBatSeqTimers.forEach(function(t){ clearTimeout(t); }); }
    this._openBatSeqTimers = [];
    if (this._selBatTimers && this._selBatTimers.length) { this._selBatTimers.forEach(function(t){ clearTimeout(t); }); }
    this._selBatTimers = [];
    if (this._aiSeqTimers && this._aiSeqTimers.length) { this._aiSeqTimers.forEach(function(t){ clearTimeout(t); }); }
    this._aiSeqTimers = [];
    this.isBallInProgress = false;
        this.matchEndedEmitted = false;
        this.targetReached = false;
        if (this.room) {
            this.room.isMatchEnded = false;
            this.room.currentInnings = 1;
            this.room.currentInningIndex = 0;
            this.room.inningsData = [];
            this.room.scorecard = null;
            this.room.target = null;
            this.room.lastOverBowlerId = null;
            this.room.selectedStriker = null;
            this.room.selectedNonStriker = null;
            this.room.selectedBowler = null;
            this.room.equation = null;
        }
        if (this._inn1Timer) { clearTimeout(this._inn1Timer); this._inn1Timer = null; }
        if (this._inn2Timer) { clearTimeout(this._inn2Timer); this._inn2Timer = null; }
        if (this._inn1BwlTimer) { clearTimeout(this._inn1BwlTimer); this._inn1BwlTimer = null; }
        if (this._overEndBwlTimer) { clearTimeout(this._overEndBwlTimer); this._overEndBwlTimer = null; }
        if (this._wktBatTimer) { clearTimeout(this._wktBatTimer); this._wktBatTimer = null; }
        if (this.autoTossTimer) { clearTimeout(this.autoTossTimer); this.autoTossTimer = null; }
        console.log("🔄 [OfflineEngine] Match state cleanly reset for fresh game!");
    };

OfflineCricketSocket.prototype.emit = function(event, data) {

        var self = this;

        if (typeof data !== "undefined" && data && typeof data === "object") {
            var reqUid = data.userId || (data.user && data.user.uid);
            if (reqUid && reqUid !== self.userId) {
                self._reactUserId = String(reqUid);
            }
        }



        if (event === "PLAY_SOLO" || (data && (data.modeKey === 3 || data.isSoloMode))) {
            this.enterOfflineSolo();
        } else if (event === "JOIN_ANY_ROOM" || event === "JOIN_ROOM" || event === "JOIN_FRIEND" || (event === "CREATE_ROOM" && !(typeof localStorage !== "undefined" && localStorage.getItem("selectedGameMode") === "3") && !(typeof window !== "undefined" && window.__FORCE_OFFLINE_SOLO)) || (data && (data.modeKey === 2 || data.modeKey === 1 || data.isOnlineMode || data.isFriendsMode))) {
            if (typeof window !== "undefined") window.__FORCE_OFFLINE_SOLO = false;
            this.offlineSolo = false;
            this.isLiveMatch = true;
            this.matchMode = "ONLINE_IN_MATCH";
            this.connectLiveServer();
        }

        if (event === "authenticate") {
            var storedToken = null;
            try { storedToken = localStorage.getItem("userSessionToken"); } catch(e) {}
            var cUid = (data && data.user && data.user.uid) || (data && data.uid) || self.userId;

            if (!this.offlineSolo && (this.matchMode === "ONLINE_IN_MATCH" || (data && (data.modeKey === 2 || data.modeKey === 1)) || (typeof window !== "undefined" && window.location && /join-game|arcade-mode|gamecreated|select-team|select-players/i.test(window.location.hash || "")))) {
                this.isLiveMatch = true;
                this.matchMode = "ONLINE_IN_MATCH";
                this.connectLiveServer();
                var buildAuthPayload = function() {
                    var authPayload = {};
                    var uName = "";
                    try {
                        uName = localStorage.getItem("userCustomName") || "";
                        if (!uName) {
                            var rawC = localStorage.getItem("DMCRK_RAW");
                            if (rawC) {
                                var pC = JSON.parse(decodeURIComponent(rawC));
                                if (pC && pC.userName) uName = pC.userName;
                            }
                        }
                    } catch(e) {}
                    if (storedToken && typeof storedToken === "string") {
                        var tokenUid = storedToken.split('.')[0];
                        if (tokenUid) {
                            self.userId = tokenUid;
                            if (self.room && self.room.players && self.room.players[0]) self.room.players[0].id = self.userId;
                            authPayload = { uid: self.userId, sessionToken: storedToken };
                        }
                    }
                    if (uName) authPayload.userName = uName;
                    return authPayload;
                };
                var doEmitAuth = function() {
                    if (self.liveAuthenticated) {
                        self.emitLocal("AUTHORIZED", { status: true, uid: self.userId });
                        return;
                    }
                    if (self._authInFlight) return;
                    self._authInFlight = true;
                    try { self.liveSocket.emit("authenticate", buildAuthPayload()); } catch(e) { self._authInFlight = false; }
                };
                if (this.liveSocket && this.isOnline) {
                    doEmitAuth();
                } else if (this.liveSocket) {
                    this.liveSocket.once("connect", doEmitAuth);
                }
                return;
            }

            if (cUid) {
                self.userId = cUid;
                if (self.room && self.room.players && self.room.players[0]) self.room.players[0].id = self.userId;
            }
            setTimeout(function() {
                self.emitLocal("AUTHORIZED", { status: "OK", userId: self.userId, uid: self.userId, sessionToken: storedToken });
            }, 100);
            return;
        }



        if (event === "JOIN_ANY_ROOM" || event === "CREATE_ROOM" || event === "JOIN_ROOM" || event === "JOIN_FRIEND") {
            if (event === "JOIN_ROOM") { self._reactUserId = null; }
            var keepOnline = (!this.offlineSolo && this.matchMode === "ONLINE_IN_MATCH");
            self.resetMatch(keepOnline);

            if (keepOnline) {
                this.isLiveMatch = true;
                this.connectLiveServer();
                var sendRoomEvent = function() {
                    if (self.matchMode !== "ONLINE_IN_MATCH" || self.offlineSolo || !self.liveSocket) return;
                    if (self.liveAuthenticated) {
                        self.liveSocket.emit(event, data);
                    } else {
                        var storedTok = null;
                        try { storedTok = localStorage.getItem("userSessionToken"); } catch(e) {}
                        var aPayload = {};
                        try {
                            var uN = localStorage.getItem("userCustomName") || "";
                            if (!uN) {
                                var rC = localStorage.getItem("DMCRK_RAW");
                                if (rC) { var pObj = JSON.parse(decodeURIComponent(rC)); if (pObj && pObj.userName) uN = pObj.userName; }
                            }
                            if (uN) aPayload.userName = uN;
                        } catch(e) {}
                        if (storedTok && typeof storedTok === "string") {
                            var tUid = storedTok.split('.')[0];
                            if (tUid) aPayload.uid = tUid, aPayload.sessionToken = storedTok;
                        }
                        self.liveSocket.once("AUTHORIZED", function() {
                            if (self.matchMode === "ONLINE_IN_MATCH" && !self.offlineSolo) {
                                self.liveSocket.emit(event, data);
                            }
                        });
                        if (!self._authInFlight) {
                            self._authInFlight = true;
                            try { self.liveSocket.emit("authenticate", aPayload); } catch(e) { self._authInFlight = false; }
                        }
                    }
                };
                if (this.liveSocket && this.isOnline) {
                    sendRoomEvent();
                } else if (this.liveSocket) {
                    this.liveSocket.once("connect", sendRoomEvent);
                }
                return;
            } else {
                this.isLiveMatch = false;
            }

        }



        if (this.isLiveMatch && !this.offlineSolo && this.matchMode === "ONLINE_IN_MATCH") {
            if (this.liveSocket && this.isOnline) {
                this.liveSocket.emit(event, data);
            } else if (this.liveSocket) {
                this.liveSocket.once("connect", function() {
                    if (self.matchMode === "ONLINE_IN_MATCH" && !self.offlineSolo) {
                        self.liveSocket.emit(event, data);
                    }
                });
            }
            return;
        }



        // ================= OFFLINE MATCH SIMULATION =================

        if (self.isOverTransition && (event === "PLAY_SHOT" || event === "BOWL" || event === "AUTOPLAY" || event === "TIME_UP")) {

            console.log("⚠️ Over transition active! Blocked delivery/shot event:", event);

            return;

        }

        if (self.isMatchEnded && (event === "PLAY_SHOT" || event === "BOWL" || event === "START_BALL" || event === "AUTOPLAY" || event === "TIME_UP")) {

            console.log("⚠️ Match is already completed! Suppressed delivery event:", event);

            return;

        }

        if (event === "CONFIRM_TEAM" && this.offlineSolo && self.room && self.room.players && self.room.players[0] && self.room.players[0].teamId && self.room.players[0].playing11 && self.room.players[0].playing11.length >= 2) {
            if (data && data.teamId) self.room.players[0].teamId = data.teamId;
            if (data && data.playerList && data.playerList.length) self.room.players[0].playing11 = data.playerList;
            return;
        }

        if (event === "CREATE_ROOM" || event === "JOIN_ROOM" || event === "CONFIRM_TEAM" || event === "PLAY_SOLO" || event === "JOIN_ANY_ROOM" || event === "CONFIRM_NEW_TEAM") {
            self.resetMatch();

            if (event === "PLAY_SOLO") {
                try { if (typeof window !== "undefined") window.__ONLINE_OPPONENT = null; } catch(e) {}

                var chosenOvers = (data && (data.overs || data.userSelectedOver || data.overCount)) ||

                    (typeof window !== "undefined" && (window.__SELECTED_OVERS || (window.localStorage && Number(window.localStorage.getItem("userSelectedOver"))) || (window.localStorage && Number(window.localStorage.getItem("selectedOvers"))))) ||

                    5;

                self.room.overCount = Number(chosenOvers);

                var uT = (data && data.teamId) || 1;

                var oT = (data && data.oppTeamId) || ((uT == 1) ? 2 : 1);

                if (oT == uT) oT = (uT == 1) ? 2 : 1;

                userTeam = uT;

                oppTeam = oT;

                self.room.players[0].teamId = uT;

                self.room.players[1].teamId = oT;

                if (data && data.playerList) self.room.players[0].playing11 = data.playerList;

                if (data && data.oppPlayerList) self.room.players[1].playing11 = data.oppPlayerList;

                var uSquad = getSquadPlayers(uT);

                var oSquad = getSquadPlayers(oT);

                var rawUser11 = (self.room.players[0].playing11 && self.room.players[0].playing11.length) ? self.room.players[0].playing11 : (uSquad.slice(0, 11).map(function(p){ return p.id; }));

                var rawOpp11 = (self.room.players[1].playing11 && self.room.players[1].playing11.length) ? self.room.players[1].playing11 : (oSquad.slice(0, 11).map(function(p){ return p.id; }));

                // Strict squad sanitization: user gets strictly uSquad players, opponent gets strictly oSquad players

                self.room.players[0].playing11 = rawUser11.filter(function(pid){ return uSquad.some(function(sp){ return String(sp.id) === String(pid); }); });

                if (self.room.players[0].playing11.length < 11) {

                    var uFallbacks = uSquad.map(function(p){ return p.id; });

                    uFallbacks.forEach(function(pid){ if (self.room.players[0].playing11.indexOf(pid) === -1 && self.room.players[0].playing11.length < 11) self.room.players[0].playing11.push(pid); });

                }

                self.room.players[1].playing11 = rawOpp11.filter(function(pid){ return oSquad.some(function(sp){ return String(sp.id) === String(pid); }); });

                if (self.room.players[1].playing11.length < 11) {

                    var oFallbacks = oSquad.map(function(p){ return p.id; });

                    oFallbacks.forEach(function(pid){ if (self.room.players[1].playing11.indexOf(pid) === -1 && self.room.players[1].playing11.length < 11) self.room.players[1].playing11.push(pid); });

                }

            } else if (self.room.players[0].teamId && data && data.teamId && data.teamId != self.room.players[0].teamId) {

                // Second team confirmation in solo mode is the OPPONENT squad

                self.room.players[1].teamId = data.teamId;

                if (data.playerList) self.room.players[1].playing11 = data.playerList;

            } else {

                // First team confirmation is the USER'S selected team

                var userTeam = (data && data.teamId) || self.room.players[0].teamId || 1;

                var oppTeam = (data && data.oppTeamId) || ((userTeam == 1) ? 2 : 1);

                if (oppTeam == userTeam) oppTeam = (userTeam == 1) ? 2 : 1;

                self.room.players[0].teamId = userTeam;

                self.room.players[1].teamId = oppTeam;

                if (data && data.playerList) self.room.players[0].playing11 = data.playerList;

                if (data && data.oppPlayerList) self.room.players[1].playing11 = data.oppPlayerList;

            }

            var globalOver = (typeof window !== "undefined") && ((window.__GLOBAL_GAME_DATA && (window.__GLOBAL_GAME_DATA.userSelectedOver || window.__GLOBAL_GAME_DATA.overs)) || (window.__LAST_TOSS_DATA && (window.__LAST_TOSS_DATA.userSelectedOver || window.__LAST_TOSS_DATA.overs)));

            if (globalOver) {

                self.room.overCount = Number(globalOver);

            } else if (data && (data.overs || data.userSelectedOver || data.overCount)) {

                self.room.overCount = Number(data.overs || data.userSelectedOver || data.overCount);

            }

            if (!self.room.overCount) self.room.overCount = 5;

            if (data && data.venueId) self.room.venueId = data.venueId;



            // Generate squad 11 for both teams

            var uSquad = getSquadPlayers(userTeam);

            var oSquad = getSquadPlayers(oppTeam);

            self.room.players[0].playing11 = (self.room.players[0].playing11 && self.room.players[0].playing11.length) ? self.room.players[0].playing11 : uSquad.slice(0, 11).map(function(p){ return p.id; });

            self.room.players[1].playing11 = (self.room.players[1].playing11 && self.room.players[1].playing11.length) ? self.room.players[1].playing11 : oSquad.slice(0, 11).map(function(p){ return p.id; });



            setTimeout(function() {
                self.emitLocal("ANY_ROOM_SUCCESS", { gID: self.roomId, gameID: self.roomId });
                self.emitLocal("CREATE_SUCCESS", { gID: self.roomId });
                setTimeout(function() {
                    var realUserName = (typeof window !== "undefined" && window.getPlayerName && window.getPlayerName()) ||
                        (typeof localStorage !== "undefined" && (localStorage.getItem("userCustomName") || (function(){
                            try { return JSON.parse(localStorage.getItem("DMCRK_RAW")).userName; } catch(e){ return ""; }
                        })())) || "Player";
                    var realOpp = (!self.offlineSolo && typeof window !== "undefined" && window.__ONLINE_OPPONENT) || null;
                    var oppName = realOpp ? realOpp.name : (self.offlineSolo ? "Computer" : "Opponent");
                    var effOppTeam = realOpp ? realOpp.teamId : oppTeam;
                    var effOppAvatar = realOpp ? realOpp.avatar : "./images/avatar/1.png";

                    self.room.players[0].userName = realUserName;
                    self.room.players[1].userName = oppName;
                    self.room.players[1].teamId = effOppTeam;
                    self.room.players[1].profilePic = effOppAvatar;

                    self.emitLocal("JOIN_SUCCESS", {
                        gameID: self.roomId,
                        overs: self.room.overCount,
                        players: {
                            player1Info: {
                                id: self.userId,
                                userName: realUserName,
                                teamId: userTeam,
                                profilePic: "./images/avatar/0.png"
                            },
                            player2Info: {
                                id: "AI_BOT",
                                userName: oppName,
                                teamId: effOppTeam,
                                profilePic: effOppAvatar
                            }
                        }
                    });
                    setTimeout(function() {
                        self.emitLocal("CALL_FOR_TOSS", {
                            caller: self.userId,
                            venueId: self.room.venueId,
                            gameID: self.roomId
                        });
                    }, self.offlineSolo ? 10 : 400);
                }, self.offlineSolo ? 10 : 200);
            }, self.offlineSolo ? 10 : 100);

        }

        else if (event === "FORFEIT" || event === "LEAVE_ROOM") {
            self.resetMatch();
            self.emitLocal("MATCH_ABANDONED", { reason: "Player left or forfeited match" });
        }
        else if (event === "REMATCH") {
            self.resetMatch();

            setTimeout(function() {

                self.emitLocal("CALL_FOR_TOSS", {

                    caller: self.userId,

                    venueId: self.room.venueId,

                    gameID: self.roomId

                });

            }, 300);

        }

        else if (event === "COIN_SIDE_SELECTION") {

            var chosenSide = (data && data.selectedSide) ? String(data.selectedSide).toUpperCase() : "HEADS";

            // 100% Fair 50/50 coin flip

            var flippedSide = (Math.random() < 0.5) ? "HEADS" : "TAILS";

            var userWonToss = (chosenSide === flippedSide);

            var winnerId = userWonToss ? self.userId : "AI_BOT";

            var loserId = userWonToss ? "AI_BOT" : self.userId;



            if (self.autoTossTimer) { clearTimeout(self.autoTossTimer); self.autoTossTimer = null; }



            if (userWonToss) {

                try {

                    var tossMsg = "Coin landed on " + flippedSide + "! You called " + chosenSide + " and WON the toss! Choose whether to Bat or Bowl.";

                    if (window.announceLive) window.announceLive(tossMsg);

                    if (window.__GameAudioManager) window.__GameAudioManager.playSFX("crowd_cheer_4s", false);

                } catch(e) {}

                setTimeout(function() {

                    self.emitLocal("CHOOSE_BAT_OR_BOWL", {

                        tossWinner: self.userId,

                        tossWinnerId: self.userId,

                        tossLoser: null,

                        winningSide: flippedSide,

                        flippedSide: flippedSide

                    });

                }, 400);

            } else {

                var aiChoice = (Math.random() < 0.5) ? "bat" : "bowl";

                var userBatting = (aiChoice === "bowl");

                try {

                    var tossMsg = "Coin landed on " + flippedSide + "! You called " + chosenSide + ". Opponent won the toss and elected to " + (aiChoice === "bat" ? "Bat" : "Bowl") + " first.";

                    if (window.announceLive) window.announceLive(tossMsg);

                } catch(e) {}

                setTimeout(function() {

                    self.emitLocal("CHOOSE_BAT_OR_BOWL", {

                        tossWinner: "AI_BOT",

                        tossWinnerId: "AI_BOT",

                        tossLoser: self.userId,

                        winningSide: flippedSide,

                        flippedSide: flippedSide

                    });

                }, 400);



                setTimeout(function() {

                    self.room.battingUserId = userBatting ? self.userId : "AI_BOT";

                    self.room.bowlingUserId = userBatting ? "AI_BOT" : self.userId;

                    self.room.firstInningsBattingUserId = self.room.battingUserId;

                    var batTeam = userBatting ? self.room.players[0].teamId : self.room.players[1].teamId;

                    var bowlTeam = userBatting ? self.room.players[1].teamId : self.room.players[0].teamId;



                    self.emitLocal("START_INNINGS", {

                        innings: 1,

                        BattingPlayerId: self.room.battingUserId,

                        battingUserId: self.room.battingUserId,

                        BowlingPlayerId: self.room.bowlingUserId,

                        bowlingUserId: self.room.bowlingUserId,

                        Battingteam: batTeam,

                        battingTeamId: batTeam,

                        Bowlingteam: bowlTeam,

                        bowlingTeamId: bowlTeam,

                        isUserBatting: userBatting,

                        userBatting: userBatting,

                        userTeamId: self.room.players[0].teamId,

                        oppTeamId: self.room.players[1].teamId,

                        opponentTeamId: self.room.players[1].teamId,

                        tossWinner: "AI_BOT",

                        soundId: "toss_loss",

                        overCount: self.room.overCount

                    });



                    if (self._inn1Timer) { clearTimeout(self._inn1Timer); self._inn1Timer = null; }
                    if (!userBatting) {
                        self._inn1Timer = setTimeout(function() {
                            if (!self.room.scorecard || !self.room.scorecard.inningsInfo || self.room.scorecard.inningsInfo.Balls === 0) {
                                self.emit("OPENING_BATSMAN_SELECTION", { gameID: "SOLO", selectedBatsman: [] });
                            }
                        }, 500);
                    }
                }, 4200);

            }

        }

        else if (event === "ON_CHOOSE_BAT_OR_BOWL") {

            var globalOver = (typeof window !== "undefined") && ((window.__GLOBAL_GAME_DATA && (window.__GLOBAL_GAME_DATA.userSelectedOver || window.__GLOBAL_GAME_DATA.overs)) || (window.__LAST_TOSS_DATA && (window.__LAST_TOSS_DATA.userSelectedOver || window.__LAST_TOSS_DATA.overs)));

            if (globalOver) { self.room.overCount = Number(globalOver); }

            if (self.autoTossTimer) clearTimeout(self.autoTossTimer);

            var sel = (data && data.selection) || "bat";

            var userBatting = (sel !== "bowl");

            try { if (window.announceLive) { var decMsg = userBatting ? "You elected to Bat first. Starting first innings." : "You elected to Bowl first. Starting first innings."; window.announceLive(decMsg); } } catch(e) {}

            self.room.battingUserId = userBatting ? self.userId : "AI_BOT";

            self.room.bowlingUserId = userBatting ? "AI_BOT" : self.userId;

            self.room.firstInningsBattingUserId = self.room.battingUserId;

            var batTeam = userBatting ? self.room.players[0].teamId : self.room.players[1].teamId;

            var bowlTeam = userBatting ? self.room.players[1].teamId : self.room.players[0].teamId;



            setTimeout(function() {

                self.emitLocal("START_INNINGS", {

                    innings: 1,

                    BattingPlayerId: self.room.battingUserId,

                    battingUserId: self.room.battingUserId,

                    BowlingPlayerId: self.room.bowlingUserId,

                    bowlingUserId: self.room.bowlingUserId,

                    Battingteam: batTeam,

                    battingTeamId: batTeam,

                    Bowlingteam: bowlTeam,

                    bowlingTeamId: bowlTeam,

                    isUserBatting: userBatting,

                    userBatting: userBatting,

                    userTeamId: self.room.players[0].teamId,

                    oppTeamId: self.room.players[1].teamId,

                    opponentTeamId: self.room.players[1].teamId,

                    tossWinner: self.userId,

                    soundId: "toss_won",

                    overCount: self.room.overCount

                });

                if (self._inn1Timer) { clearTimeout(self._inn1Timer); self._inn1Timer = null; }
                if (self.room.battingUserId !== self.userId) {
                    self._inn1Timer = setTimeout(function() {
                        if (!self.room.scorecard || !self.room.scorecard.inningsInfo || self.room.scorecard.inningsInfo.Balls === 0) {
                            self.emit("OPENING_BATSMAN_SELECTION", { gameID: "SOLO", selectedBatsman: [] });
                        }
                    }, 400);
                }

            }, 300);

        }

        else if (event === "OPENING_BATSMAN_SELECTION") {
            self.isBallInProgress = false;
            if (self._inn1Timer) { clearTimeout(self._inn1Timer); self._inn1Timer = null; }
            if (self._inn2Timer) { clearTimeout(self._inn2Timer); self._inn2Timer = null; }
            if (self.room && self.room.battingUserId === self.userId) { if (self._bwlSeqTimers && self._bwlSeqTimers.length) { self._bwlSeqTimers.forEach(function(t){ clearTimeout(t); }); self._bwlSeqTimers = []; } }
            if (self._openBatSeqTimers && self._openBatSeqTimers.length) { self._openBatSeqTimers.forEach(function(t){ clearTimeout(t); }); self._openBatSeqTimers = []; }
            if (self._openBatSeqTimers && self._openBatSeqTimers.length) { self._openBatSeqTimers.forEach(function(t){ clearTimeout(t); }); self._openBatSeqTimers = []; }
            var battingPlayers = self.room.battingUserId === self.userId
                ? self.room.players[0].playing11
                : self.room.players[1].playing11;
            var bowlingPlayers = self.room.bowlingUserId === self.userId
                ? self.room.players[0].playing11
                : self.room.players[1].playing11;

            var battingTeamId = self.room.battingUserId === self.userId ? self.room.players[0].teamId : self.room.players[1].teamId;
            var bowlingTeamId = self.room.bowlingUserId === self.userId ? self.room.players[0].teamId : self.room.players[1].teamId;
            var battingSquad = getSquadPlayers(battingTeamId);
            var bowlingSquad = getSquadPlayers(bowlingTeamId);
            if (!battingPlayers || !battingPlayers.length) {
                battingPlayers = battingSquad.slice(0, 11).map(function(p){ return p.id; });
            }
            if (!bowlingPlayers || !bowlingPlayers.length) {
                bowlingPlayers = bowlingSquad.slice(0, 11).map(function(p){ return p.id; });
            }

            var requestedBatsmen = [];
            if (data && Array.isArray(data.selectedBatsman)) {
                requestedBatsmen = data.selectedBatsman;
            } else if (data && data.selectedBatsman) {
                requestedBatsmen = [data.selectedBatsman];
            }
            var cleanReq = requestedBatsmen.map(getCleanPlayerId).filter(Boolean);

            var b1 = null, b2 = null;
            if (cleanReq.length > 0) {
                b1 = cleanReq[0];
                if (cleanReq.length > 1 && cleanReq[1] && cleanReq[1] !== b1) {
                    b2 = cleanReq[1];
                }
            }
            if (!b1) {
                b1 = getCleanPlayerId(battingPlayers[0]);
            }
            if (!b2) {
                for (var bi = 0; bi < battingPlayers.length; bi++) {
                    var cid = getCleanPlayerId(battingPlayers[bi]);
                    if (cid && cid !== b1) {
                        b2 = cid;
                        break;
                    }
                }
            }
            self.room.selectedStriker = String(b1);
            self.room.selectedNonStriker = String(b2);

            var batscList = []; [b1, b2].forEach(function(pid) {
                if (!batscList.some(function(player) { return player.id == pid; })) {
                    batscList.push({ id: String(pid), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" });
                }
            });

            self.room.lastOverBowlerId = null;
            var bowlerId = self.room.selectedBowler || getCleanPlayerId(bowlingPlayers[10]) || getCleanPlayerId(bowlingPlayers[bowlingPlayers.length - 1]) || getCleanPlayerId(bowlingPlayers[0]);

            self.room.scorecard = {
                onStrikeBatsman: { player_id: String(b1), Runs: 0, Balls: 0 },
                nonStriker: { player_id: String(b2), Runs: 0, Balls: 0 },
                activeStrikerId: String(b1),
                currentBowler: { player_id: String(bowlerId), Overs: "0.0", Runs: 0, Wickets: 0 },
                batsc: batscList,
                bowlsc: [{ id: String(bowlerId), O: "0.0", R: 0, W: 0, B: 0 }],
                inningsInfo: {
                    Total: 0,
                    Wickets: 0,
                    Balls: 0,
                    last6: [],
                    Overs: "0.0",
                    maxOvers: self.room.overCount
                },
                equation: getEquation(self.room, { inningsInfo: { Total: 0, Balls: 0 } }),
                isPP: true
            };

            if (self.room.bowlingUserId === self.userId) {
                setTimeout(function() {
                    if (self.isMatchEnded || !self.room) return;
                    self.emitLocal("BATSMAN_SELECTED", { scorecard: self.room.scorecard });
                    if (!self.room.selectedBowler) {
                        self.emitLocal("BAT_BOWL_SELECTION", { bowlerSelected: false, isOverEnded: false, scorecard: self.room.scorecard });
                    }
                }, 300);
            } else {
                self._openBatSeqTimers = self._openBatSeqTimers || [];
                var obInnings = self.room.currentInnings;
                self._openBatSeqTimers.push(setTimeout(function() {
                    if (self.isMatchEnded || !self.room || self.room.currentInnings !== obInnings) return;
                    self.emitLocal("BATSMAN_SELECTED", { scorecard: self.room.scorecard });
                    self.emitLocal("BOWLER_SELECTED", { bowlerId: bowlerId, scorecard: self.room.scorecard });
                    self._openBatSeqTimers.push(setTimeout(function() {
                        if (self.isMatchEnded || !self.room || self.room.currentInnings !== obInnings) return;
                        self.emitLocal("START_OVER", {
                            OD: standardDeliveryCards,
                            BD: standardDeliveryCards,
                            grid: standardFieldGrid,
                            scorecard: self.room.scorecard
                        });
                        self._openBatSeqTimers.push(setTimeout(function() {
                            if (self.isMatchEnded || !self.room || self.room.currentInnings !== obInnings) return;
                            self.emitLocal("START_BALL", {
                                bowlerId: bowlerId,
                                strikeBatsman: String(b1),
                                nonStrikeBatsman: String(b2),
                                target: self.room.target || null,
                                grid: standardFieldGrid,
                                eventID: Date.now(),
                                scorecard: self.room.scorecard
                            });
                        }, 500));
                    }, 400));
                }, 200));
            }
        }
        else if (event === "BOWLER_SELECTION") {
            self.isBallInProgress = false;
            if (self._overEndBwlTimer) { clearTimeout(self._overEndBwlTimer); self._overEndBwlTimer = null; }
            if (self._inn1BwlTimer) { clearTimeout(self._inn1BwlTimer); self._inn1BwlTimer = null; }
            if (self._inn2Timer) { clearTimeout(self._inn2Timer); self._inn2Timer = null; }
            if (self._bwlSeqTimers && self._bwlSeqTimers.length) { self._bwlSeqTimers.forEach(function(t){ clearTimeout(t); }); self._bwlSeqTimers = []; }
            self.isOverTransition = false;

            var battingPlayers = self.room.battingUserId === self.userId
                ? self.room.players[0].playing11
                : self.room.players[1].playing11;
            var bowlingPlayers = self.room.bowlingUserId === self.userId
                ? self.room.players[0].playing11
                : self.room.players[1].playing11;

            var battingTeamId = self.room.battingUserId === self.userId ? self.room.players[0].teamId : self.room.players[1].teamId;
            var bowlingTeamId = self.room.bowlingUserId === self.userId ? self.room.players[0].teamId : self.room.players[1].teamId;
            var battingSquad = getSquadPlayers(battingTeamId);
            var bowlingSquad = getSquadPlayers(bowlingTeamId);
            if (!battingPlayers || !battingPlayers.length) {
                battingPlayers = battingSquad.slice(0, 11).map(function(p){ return p.id; });
            }
            if (!bowlingPlayers || !bowlingPlayers.length) {
                bowlingPlayers = bowlingSquad.slice(0, 11).map(function(p){ return p.id; });
            }

            var reqBwlRaw = (data && (data.selectedBowler || data.bowlerId || data.id)) || data;
            var reqBwlId = getCleanPlayerId(reqBwlRaw);
            var prevBwlId = self.room.lastOverBowlerId ? getCleanPlayerId(self.room.lastOverBowlerId) : null;
            if (!self.room.scorecard || !self.room.scorecard.inningsInfo || self.room.scorecard.inningsInfo.Balls === 0) {
                prevBwlId = null;
                self.room.lastOverBowlerId = null;
            }

            var bowlerId = null;
            if (reqBwlId) {
                var isPrev = prevBwlId && (String(prevBwlId) === String(reqBwlId));
                if (!isPrev || (bowlingPlayers.length <= 1)) {
                    bowlerId = String(reqBwlId);
                }
            }
            if (!bowlerId) {
                bowlerId = String(getEligibleBowler(bowlingPlayers, prevBwlId, self.room.scorecard, self.room.overCount));
            }

            self.room.selectedBowler = String(bowlerId);
            console.log("🎯 BOWLER_SELECTION processed: req=" + reqBwlId + ", assigned=" + bowlerId);

            if (!self.room.scorecard || (self.room.currentInnings === 2 && (!self.room.scorecard.inningsInfo || self.room.scorecard.inningsInfo.Balls === 0))) {
                var batsmen11 = battingPlayers;
                var strikerId = self.room.selectedStriker || getCleanPlayerId(batsmen11[0]);
                var nonStrikerId = self.room.selectedNonStriker || getCleanPlayerId(batsmen11[1]);
                var oppBatsc = [];
                [strikerId, nonStrikerId].forEach(function(pid) {
                    var cid = getCleanPlayerId(pid);
                    if (cid && !oppBatsc.some(function(player) { return player.id == String(cid); })) {
                        oppBatsc.push({ id: String(cid), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" });
                    }
                });

                self.room.scorecard = {
                    onStrikeBatsman: { player_id: String(strikerId), Runs: 0, Balls: 0 },
                    nonStriker: { player_id: String(nonStrikerId), Runs: 0, Balls: 0 },
                    activeStrikerId: String(strikerId),
                    currentBowler: { player_id: String(bowlerId), Overs: "0.0", Runs: 0, Wickets: 0 },
                    batsc: oppBatsc,
                    bowlsc: [{ id: String(bowlerId), O: "0.0", R: 0, W: 0, B: 0, Maidens: 0, ER: "0.0" }],
                    inningsInfo: { Total: 0, runs: 0, Wickets: 0, wickets: 0, Balls: 0, last6: [], Overs: "0.0", overs: "0.0", maxOvers: self.room.overCount },
                    equation: getEquation(self.room, { inningsInfo: { Total: 0, Balls: 0 } }),
                    isPP: false
                };
            } else {
                var curBwlRec = self.room.scorecard.bowlsc && self.room.scorecard.bowlsc.filter(function(b){ return String(b.id) === String(bowlerId); })[0];
                if (!curBwlRec) {
                    curBwlRec = { id: String(bowlerId), O: "0.0", R: 0, W: 0, B: 0, Maidens: 0, ER: "0.0" };
                    if (!self.room.scorecard.bowlsc) self.room.scorecard.bowlsc = [];
                    self.room.scorecard.bowlsc.push(curBwlRec);
                }
                self.room.scorecard.currentBowler = { player_id: String(bowlerId), Overs: curBwlRec.O || "0.0", Runs: curBwlRec.R || 0, Wickets: curBwlRec.W || 0 };
            }

            self._bwlSeqTimers = self._bwlSeqTimers || [];
            var bwlInnings = self.room.currentInnings;
            self._bwlSeqTimers.push(setTimeout(function() {
                if (self.isMatchEnded || !self.room || self.room.currentInnings !== bwlInnings) return;
                self.emitLocal("BATSMAN_SELECTED", { scorecard: self.room.scorecard });
                self.emitLocal("BOWLER_SELECTED", { bowlerId: bowlerId, scorecard: self.room.scorecard });
                self._bwlSeqTimers.push(setTimeout(function() {
                    if (self.isMatchEnded || !self.room || self.room.currentInnings !== bwlInnings) return;
                    self.emitLocal("START_OVER", {
                        OD: standardDeliveryCards,
                        BD: standardDeliveryCards,
                        grid: standardFieldGrid,
                        scorecard: self.room.scorecard
                    });
                    self._bwlSeqTimers.push(setTimeout(function() {
                        if (self.isMatchEnded || !self.room || self.room.currentInnings !== bwlInnings) return;
                        self.emitLocal("START_BALL", {
                            bowlerId: bowlerId,
                            strikeBatsman: self.room.scorecard.onStrikeBatsman.player_id,
                            nonStrikeBatsman: self.room.scorecard.nonStriker.player_id,
                            target: self.room.target || null,
                            grid: standardFieldGrid,
                            eventID: Date.now(),
                            scorecard: self.room.scorecard
                        });
                    }, 500));
                }, 400));
            }, 200));
        }
        else if (event === "BOWL") {
            if (self.isBallInProgress) {
                console.log("⚠️ Ball already in progress! Blocked BOWL");
                return;
            }

            if (self._autoBowlTimer) {

                clearTimeout(self._autoBowlTimer);

                self._autoBowlTimer = null;

            }

            var cIdx = (data && data.cardIndex) !== undefined ? data.cardIndex : 0;

            self.currentDeliveryCard = cIdx;

            self.lastDeliveryTime = Date.now();

            var cardObj = standardDeliveryCards[cIdx % standardDeliveryCards.length] || { bN: "Good Length" }; var bowlName = (cardObj.bN || cardObj.name || "Delivery") + " bowled.";

            try { if (window.announceLive) window.announceLive(bowlName); } catch(e) {}

            // Bowling sound completely removed

            setTimeout(function() {

                self.emitLocal("ON_BOWL", { cardIndex: cIdx, eventID: Date.now() });

                if (self.room.bowlingUserId === self.userId || self.room.battingUserId !== self.userId) {

                    setTimeout(function() {

                        self.emit("PLAY_SHOT", {});

                    }, 600);

                }

            }, 200);

        }

        else if (event === "PLAY_SHOT" || event === "AUTOPLAY" || event === "TIME_UP") {
            if (self.isBallInProgress) {
                console.log("⚠️ Ball already in progress! Blocked:", event);
                return;
            }
            if (self.room && self.room.scorecard && self.room.scorecard.inningsInfo) {
                var preInfo = self.room.scorecard.inningsInfo;
                var preEffOvers = self.room.overCount || (typeof window !== "undefined" && (window.__SELECTED_OVERS || (window.localStorage && Number(window.localStorage.getItem("userSelectedOver"))) || (window.localStorage && Number(window.localStorage.getItem("selectedOvers"))))) || 5;
                var preMaxWkts = (Number(preEffOvers) === 1 ? 2 : 10);
                var preTargetChased = (self.room.currentInnings === 2 && self.room.target && preInfo.Total >= self.room.target);
                if (preInfo.Balls >= preEffOvers * 6 || preInfo.Wickets >= preMaxWkts || preTargetChased) {
                    console.log("⚠️ Innings already complete! Blocked:", event, preInfo.Balls);
                    return;
                }
            }
            var shotInnings = self.room ? self.room.currentInnings : 1;

            if ((event === "AUTOPLAY" || event === "TIME_UP") && self.room && self.room.bowlingUserId === self.userId) {

                // Human player is bowling: STRICTLY NEVER auto-bowl! Wait for user input.

                return;

            }

            var sc = self.room.scorecard;
            self.isBallInProgress = true;

            if (!sc) {

                var p1_team = self.room.players[0].teamId;

                var p2_team = self.room.players[1].teamId;

                var p1_squad = getSquadPlayers(p1_team);

                var p2_squad = getSquadPlayers(p2_team);

                var p1_11 = (self.room.players[0].playing11 && self.room.players[0].playing11.length) ? self.room.players[0].playing11 : p1_squad.slice(0, 11).map(function(p){ return p.id; });

                var p2_11 = (self.room.players[1].playing11 && self.room.players[1].playing11.length) ? self.room.players[1].playing11 : p2_squad.slice(0, 11).map(function(p){ return p.id; });

                var batTeam11 = (self.room.battingUserId === self.userId) ? p1_11 : p2_11;

                var bwlTeam11 = (self.room.bowlingUserId === self.userId) ? p1_11 : p2_11;

                sc = {

                    onStrikeBatsman: { player_id: String(batTeam11[0]), Runs: 0, Balls: 0 },

                    nonStriker: { player_id: String(batTeam11[1]), Runs: 0, Balls: 0 },

                    currentBowler: { player_id: String(getEligibleBowler(bwlTeam11, null, null, self.room.overCount) || bwlTeam11[0]), Overs: "0.0", Runs: 0, Wickets: 0 },

                    batsc: [String(batTeam11[0]), String(batTeam11[1])].filter(function(v, i, a) { return v && v !== "undefined" && a.indexOf(v) === i; }).map(function(pid) { return { id: String(pid), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" }; }),

                    bowlsc: [{ id: String(bwlTeam11[10] || bwlTeam11[0]), O: "0.0", R: 0, W: 0, B: 0 }],

                    inningsInfo: { Total: 0, runs: 0, Wickets: 0, wickets: 0, Balls: 0, last6: [], Overs: "0.0", overs: "0.0", maxOvers: self.room.overCount },

                    isPP: false

                };

                self.room.scorecard = sc;

            }



            // 100% Fair, Realistic, Unbiased Outcome Physics Engine

            var isUserBatting = (self.room.battingUserId === self.userId);

            var shotIntent = (data && data.action);

            if (!shotIntent) {

                if (isUserBatting) {

                    shotIntent = (Math.random() < 0.60) ? "attack" : "defend";

                } else {

                    // AI Batting Strategy based on match situation

                    var reqRate = 0;

                    if (self.room.currentInnings === 2 && self.room.target) {

                        var bLeft = Math.max(1, (self.room.overCount * 6) - sc.inningsInfo.Balls);

                        var rLeft = Math.max(0, self.room.target - sc.inningsInfo.Total);

                        reqRate = (rLeft / bLeft) * 6;

                    }

                    var aChance = (reqRate > 9.5) ? 0.70 : (reqRate > 6 ? 0.55 : 0.45);

                    if (sc.inningsInfo.Wickets >= 8) aChance = 0.35;

                    shotIntent = (Math.random() < aChance) ? "attack" : "defend";

                }

            }



            var delivCard = (self.currentDeliveryCard !== undefined) ? Math.abs(Number(self.currentDeliveryCard) || 0) : (Math.random() < 0.5 ? 0 : 1);
            var delivCardObj = standardDeliveryCards[delivCard % standardDeliveryCards.length] || { bS: 1, bN: "Good Length" };
            var delivCardName = delivCardObj.bN || delivCardObj.name || "Good Length";

            var isBouncer = (delivCard % 2 === 1);

            var roll = Math.random();

            var outcome;



            if (shotIntent === "defend") {

                if (!isBouncer) {

                    // Yorker defended

                    if (roll < 0.05 && sc.inningsInfo.Wickets < 10) {

                        outcome = { runs: 0, isWicket: true, msg: "OUT! " + delivCardName + " sneaks through the defense!", sfxSound: "wicket_crowd_ohh" };

                    } else if (roll < 0.15) {

                        outcome = { runs: 2, isWicket: false, msg: "Driven nicely down the ground for two", sfxSound: "cricket_bat_hit_1" };

                    } else if (roll < 0.55) {

                        outcome = { runs: 1, isWicket: false, msg: "Tapped towards mid-off for a quick single", sfxSound: "cricket_bat_hit_1" };

                    } else {

                        outcome = { runs: 0, isWicket: false, msg: "Solid defensive block back to bowler", sfxSound: "cricket_bat_hit_1" };

                    }

                } else {

                    // Bouncer defended / ducked

                    if (roll < 0.03 && sc.inningsInfo.Wickets < 10) {

                        outcome = { runs: 0, isWicket: true, msg: "OUT! Fended off awkwardly, caught behind!", sfxSound: "wicket_crowd_ohh" };

                    } else if (roll < 0.14) {

                        outcome = { runs: 2, isWicket: false, msg: "Steered past backward point for two", sfxSound: "cricket_bat_hit_1" };

                    } else if (roll < 0.45) {

                        outcome = { runs: 1, isWicket: false, msg: "Guided down to third man for a single", sfxSound: "cricket_bat_hit_1" };

                    } else {

                        outcome = { runs: 0, isWicket: false, msg: "Watched the " + delivCardName + " safely, dot ball", sfxSound: "bowling_pitch" };

                    }

                }

            } else {

                // Attacking Shot

                if (!isBouncer) {

                    // Attacking Yorker

                    if (roll < 0.12 && sc.inningsInfo.Wickets < 10) {

                        outcome = { runs: 0, isWicket: true, msg: "OUT! Bowled! Smashed the base of middle stump!", sfxSound: "wicket_crowd_ohh" };

                    } else if (roll < 0.28) {

                        outcome = { runs: 6, isWicket: false, msg: "MAXIMUM! Smashed high and handsome over long-on!", sfxSound: "crowd_cheer_6s" };

                    } else if (roll < 0.58) {

                        outcome = { runs: 4, isWicket: false, msg: "FOUR! Bludgeoned through the covers!", sfxSound: "crowd_cheer_4s" };

                    } else if (roll < 0.70) {

                        outcome = { runs: 2, isWicket: false, msg: "Driven hard down the ground, hurried two", sfxSound: "cricket_bat_hit_1" };

                    } else if (roll < 0.88) {

                        outcome = { runs: 1, isWicket: false, msg: "Squeezed out into the deep for a single", sfxSound: "cricket_bat_hit_1" };

                    } else {

                        outcome = { runs: 0, isWicket: false, msg: "Swung hard and missed the " + delivCardName, sfxSound: "bowling_pitch" };

                    }

                } else {

                    // Attacking Bouncer

                    if (roll < 0.11 && sc.inningsInfo.Wickets < 10) {

                        outcome = { runs: 0, isWicket: true, msg: "OUT! Top edged high in the air, caught!", sfxSound: "wicket_crowd_ohh" };

                    } else if (roll < 0.32) {

                        outcome = { runs: 6, isWicket: false, msg: "SIX! Hooked imperiously into the top tier!", sfxSound: "crowd_cheer_6s" };

                    } else if (roll < 0.60) {

                        outcome = { runs: 4, isWicket: false, msg: "FOUR! Upper cut over the slips to the boundary!", sfxSound: "crowd_cheer_4s" };

                    } else if (roll < 0.72) {

                        outcome = { runs: 2, isWicket: false, msg: "Pulled away into the deep square leg gap", sfxSound: "cricket_bat_hit_1" };

                    } else if (roll < 0.88) {

                        outcome = { runs: 1, isWicket: false, msg: "Rode the bounce and guided to third man", sfxSound: "cricket_bat_hit_1" };

                    } else {

                        outcome = { runs: 0, isWicket: false, msg: "Beaten by the " + delivCardName + ", dot ball", sfxSound: "bowling_pitch" };

                    }

                }

            }



            // Snap non-wicket outcome runs to a real cell present in this delivery's standardFieldGrid row
            // so dice, pitch plot, commentary, and scoreboard ALWAYS 100% agree.
            var _snapRowIdx = (delivCardObj && delivCardObj.bS ? (delivCardObj.bS - 1) : (delivCard % 6)) % standardFieldGrid.length;
            var _snapRow = standardFieldGrid[_snapRowIdx] || standardFieldGrid[0];
            if (!outcome.isWicket) {
                var _hasExact = false;
                for (var _si = 0; _si < _snapRow.length; _si++) {
                    if (String(_snapRow[_si]) === String(outcome.runs)) { _hasExact = true; break; }
                }
                if (!_hasExact) {
                    var _bestRun = 0, _bestDist = 999;
                    for (var _sj = 0; _sj < _snapRow.length; _sj++) {
                        if (typeof _snapRow[_sj] === "number" && _snapRow[_sj] >= 0) {
                            var _d = Math.abs(_snapRow[_sj] - outcome.runs);
                            if (_d < _bestDist) { _bestDist = _d; _bestRun = _snapRow[_sj]; }
                        }
                    }
                    outcome.runs = _bestRun;
                    if (_bestRun === 0) { outcome.msg = "Solid dot ball off the " + delivCardName; outcome.sfxSound = "bowling_pitch"; }
                    else if (_bestRun === 1) { outcome.msg = "Worked away off the " + delivCardName + " for a single"; outcome.sfxSound = "cricket_bat_hit_1"; }
                    else if (_bestRun === 2) { outcome.msg = "Placed in the gap off the " + delivCardName + " for two"; outcome.sfxSound = "cricket_bat_hit_1"; }
                    else if (_bestRun === 3) { outcome.msg = "Timed into the deep off the " + delivCardName + " for three"; outcome.sfxSound = "cricket_bat_hit_1"; }
                    else if (_bestRun === 4) { outcome.msg = "FOUR! Cracked off the " + delivCardName + " to the boundary!"; outcome.sfxSound = "crowd_cheer_4s"; }
                    else if (_bestRun === 6) { outcome.msg = "SIX! Launched the " + delivCardName + " over the rope!"; outcome.sfxSound = "crowd_cheer_6s"; }
                }
            }

            var commVoice = (typeof localStorage !== "undefined" && localStorage.getItem("selectedCommentary")) || "1";

            var commPfx = (commVoice === "2") ? "h_" : (commVoice === "3" ? "tg_" : "rs_");



            if (outcome.isWicket) {

                var wktComm = commPfx + "cb_wicket_op" + (Math.floor(Math.random() * 3) + 1);

                outcome.commSound = wktComm;

                outcome.sound = wktComm;

                outcome.bId = sc.onStrikeBatsman.player_id;

            } else if (outcome.runs === 6) {

                var sixOpt = (Math.floor(Math.random() * 6) + 1);

                outcome.commSound = commPfx + "six_op" + sixOpt;

                outcome.sound = outcome.commSound;

            } else if (outcome.runs === 4) {

                var fourOpt = (Math.floor(Math.random() * 10) + 1);

                outcome.commSound = commPfx + "four_op" + fourOpt;

                outcome.sound = outcome.commSound;

            } else if (outcome.runs > 0) {

                outcome.commSound = null;

                outcome.sound = null;

            } else {

                outcome.commSound = null;

                outcome.sound = null;

            }



            // Audio Sequence: Pitch bounce -> Bat-ball hit click -> [700ms clean delay] -> Pre-recorded MP3 commentary

            try {

                if (window.__GameAudioManager) {

                    if (outcome.sfxSound) {

                        window.__GameAudioManager.playSFX(outcome.sfxSound, false);

                    }

                    if (outcome.runs === 4) {

                        try { window.__GameAudioManager.playSFX("crowd_cheer_4s", false); } catch(e) {}

                    } else if (outcome.runs === 6) {

                        try { window.__GameAudioManager.playSFX("crowd_cheer_6s", false); } catch(e) {}

                    }

                    if (outcome.commSound) {

                        setTimeout(function() {

                            try {

                                if (window.__GameAudioManager) {

                                    if (window.__GameAudioManager.playCommentary) {

                                        window.__GameAudioManager.playCommentary(outcome.commSound);

                                    } else if (window.__GameAudioManager.playSFX) {

                                        window.__GameAudioManager.playSFX(outcome.commSound, true);

                                    }

                                } else if (window.appInterface && window.appInterface.playSounds) {

                                    window.appInterface.playSounds(outcome.commSound, false, true);

                                }

                            } catch(e) {}

                        }, 700);

                    } else {
                        // Ball result is announced once below in sync with ON_PLAY_SHOT score update
                    }

                }

            } catch(e) {}



            // Update on-strike batsman stats in sc.batsc

            if (!sc.batsc) sc.batsc = [];

            var curBat = sc.batsc.filter(function(b) { return String(b.id) === String(sc.onStrikeBatsman.player_id); })[0];

            if (!curBat) {

                curBat = { id: String(sc.onStrikeBatsman.player_id), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" };

                sc.batsc.push(curBat);

            }

            curBat.B = (curBat.B || 0) + 1;

            curBat.R = (curBat.R || 0) + outcome.runs;

            if (outcome.runs === 4) curBat[4] = (curBat[4] || 0) + 1;

            if (outcome.runs === 6) curBat[6] = (curBat[6] || 0) + 1;

            curBat.SR = curBat.B > 0 ? ((curBat.R / curBat.B) * 100).toFixed(1) : "0.0";

            if (outcome.isWicket) {

                curBat.isOut = true;

                curBat.Howout = "b";

                curBat.Bowler = sc.currentBowler.player_id;

            }

            outcome.batsc = sc.batsc;



            // Update current bowler stats in sc.bowlsc

            if (!sc.bowlsc) sc.bowlsc = [];

            var curBwl = sc.bowlsc.filter(function(b) { return String(b.id) === String(sc.currentBowler.player_id); })[0];

            if (!curBwl) {

                curBwl = { id: String(sc.currentBowler.player_id), O: "0.0", R: 0, W: 0, B: 0, Maidens: 0, ER: "0.0" };

                sc.bowlsc.push(curBwl);

            }

            curBwl.B = (curBwl.B || 0) + 1;

            curBwl.R = (curBwl.R || 0) + outcome.runs;

            if (outcome.isWicket) curBwl.W = (curBwl.W || 0) + 1;

            curBwl.O = Math.floor(curBwl.B / 6) + "." + (curBwl.B % 6);

            var bwlOversNum = (Math.floor(curBwl.B / 6) + (curBwl.B % 6) / 6);

            curBwl.ER = bwlOversNum > 0 ? (curBwl.R / bwlOversNum).toFixed(2) : "0.00";

            outcome.bowlsc = sc.bowlsc;



            // Update match innings scorecard

            sc.inningsInfo.Total += outcome.runs;

            sc.inningsInfo.runs = sc.inningsInfo.Total;

            if (!Array.isArray(sc.inningsInfo.last6) || sc.inningsInfo.Balls % 6 === 0) sc.inningsInfo.last6 = [];

            sc.inningsInfo.Balls += 1;

            sc.inningsInfo.last6.push(outcome.isWicket ? "W" : String(outcome.runs));

            if (sc.inningsInfo.last6.length > 6) sc.inningsInfo.last6.shift();



            var bTotal = sc.inningsInfo.Balls;

            sc.inningsInfo.Overs = Math.floor(bTotal / 6) + "." + (bTotal % 6);

            sc.inningsInfo.overs = sc.inningsInfo.Overs;

            var outBatsmanId = String(sc.onStrikeBatsman.player_id);

            if (outcome.isWicket) {

                sc.inningsInfo.Wickets += 1;

            }

            sc.inningsInfo.wickets = sc.inningsInfo.Wickets;



            // Sync currentBowler live display object

            sc.currentBowler.Runs = curBwl.R;

            sc.currentBowler.Wickets = curBwl.W;

            sc.currentBowler.Overs = curBwl.O;



            var effMatchOvers = self.room.overCount || (typeof window !== "undefined" && (window.__SELECTED_OVERS || (window.localStorage && Number(window.localStorage.getItem("userSelectedOver"))) || (window.localStorage && Number(window.localStorage.getItem("selectedOvers"))))) || 5;

            self.room.overCount = effMatchOvers;

            var targetChased = (self.room.currentInnings === 2 && self.room.target && sc.inningsInfo.Total >= self.room.target);

            var effMaxWickets = (Number(effMatchOvers) === 1 ? 2 : 10);

            var inningsOver = (bTotal >= effMatchOvers * 6 || sc.inningsInfo.Wickets >= effMaxWickets || targetChased);

            var isOverComplete = (bTotal % 6 === 0);



            // Batsman Lifecycle & Striker Advancement (Single Source of Truth)

            if (outcome.isWicket) {

                var battingPlayerIdx = (self.room.battingUserId === self.userId) ? 0 : 1;

                var batTeamId = self.room.players[battingPlayerIdx].teamId;

                var batSquad = getSquadPlayers(batTeamId);

                var bat11 = (self.room.players[battingPlayerIdx].playing11 && self.room.players[battingPlayerIdx].playing11.length)

                    ? self.room.players[battingPlayerIdx].playing11

                    : batSquad.slice(0, 11).map(function(p){ return p.id; });



                var outBatObj = batSquad.filter(function(p){ return String(p.id) === String(outBatsmanId); })[0];

                var outBatName = (outBatObj && outBatObj.dispName) || ("Batsman " + outBatsmanId);



                var nonStrikerId = sc.nonStriker ? String(sc.nonStriker.player_id) : null;

                var unavailableIds = {};

                if (nonStrikerId) unavailableIds[nonStrikerId] = true;

                unavailableIds[outBatsmanId] = true;

                (sc.batsc || []).forEach(function(b) {

                    if (b.isOut || b.Howout) {

                        unavailableIds[String(b.id)] = true;

                    }

                });



                var nextBatsmanId = null;

                for (var i = 0; i < bat11.length; i++) {

                    var pid = String(bat11[i]);

                    if (!unavailableIds[pid]) {

                        nextBatsmanId = pid;

                        break;

                    }

                }



                if (nextBatsmanId && sc.inningsInfo.Wickets < 10) {

                    var nextBatRecord = sc.batsc.filter(function(b) { return String(b.id) === String(nextBatsmanId); })[0];

                    if (!nextBatRecord) {

                        nextBatRecord = { id: String(nextBatsmanId), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", isOut: false, Bowler: "", Fielder: "" };

                        sc.batsc.push(nextBatRecord);

                    }



                    // Only auto-advance striker immediately when AI is batting; human picks via SELECT_NEW_BATSMAN

                    if (self.room.battingUserId !== self.userId) {

                        sc.onStrikeBatsman = {

                            player_id: String(nextBatsmanId),

                            Runs: nextBatRecord.R || 0,

                            Balls: nextBatRecord.B || 0

                        };

                        sc.activeStrikerId = String(nextBatsmanId);

                    }



                    var nextBatObj = batSquad.filter(function(p){ return String(p.id) === String(nextBatsmanId); })[0];

                    var nextBatName = (nextBatObj && nextBatObj.dispName) || ("Batsman " + nextBatsmanId);



                    // Required TalkBack announcement: "[Player Name] Out! New batsman [Next Player Name] on strike."

                    try {
                        var wktA11yMsg = outBatName + " Out! New batsman " + nextBatName + " on strike.";
                        if (typeof window !== "undefined" && window.__queueBallAnnounce) {
                            window.__queueBallAnnounce(wktA11yMsg, shotInnings, self);
                        }
                    } catch(e) {}

                } else {

                    sc.activeStrikerId = null;

                    sc.onStrikeBatsman = null;

                    try {
                        var allOutMsg = outBatName + " Out! All wickets fallen.";
                        if (typeof window !== "undefined" && window.__queueBallAnnounce) {
                            window.__queueBallAnnounce(allOutMsg, shotInnings, self);
                        }
                    } catch(e) {}

                }

            } else {

                sc.onStrikeBatsman.Runs = curBat.R;

                sc.onStrikeBatsman.Balls = curBat.B;

                sc.activeStrikerId = String(sc.onStrikeBatsman.player_id);



                // Strike rotation on odd runs (if wicket did NOT fall)

                if (outcome.runs === 1 || outcome.runs === 3) {

                    var tmp = sc.onStrikeBatsman;

                    sc.onStrikeBatsman = sc.nonStriker;

                    sc.nonStriker = tmp;

                    sc.activeStrikerId = String(sc.onStrikeBatsman.player_id);

                }

            }



            // Over completion check & strike rotation at end of over (defer if user must pick new batsman first)

            if (isOverComplete && !inningsOver && !(outcome.isWicket && self.room.battingUserId === self.userId)) {

                var tmpEndOver = sc.onStrikeBatsman;

                sc.onStrikeBatsman = sc.nonStriker;

                sc.nonStriker = tmpEndOver;

                sc.activeStrikerId = String(sc.onStrikeBatsman.player_id);

            }

            setTimeout(function() {

                try {

                    var runDesc = "";

                    if (outcome.isWicket) {

                        runDesc = "Out! Wicket! ";

                    } else if (outcome.runs === 0) {

                        runDesc = "Dot ball. ";

                    } else if (outcome.runs === 1) {

                        runDesc = "Single, 1 run. ";

                    } else if (outcome.runs === 2) {

                        runDesc = "Two runs. ";

                    } else if (outcome.runs === 3) {

                        runDesc = "Three runs. ";

                    } else if (outcome.runs === 4) {

                        runDesc = "Four runs! Boundary! ";

                    } else if (outcome.runs === 6) {

                        runDesc = "Six runs! Maximum! ";

                    } else {

                        runDesc = outcome.runs + " runs! ";

                    }

                    var txt = runDesc + "Score is " + sc.inningsInfo.Total + " for " + sc.inningsInfo.Wickets + ".";

                    if (self.room.currentInnings === 2 && self.room.target && !inningsOver) {

                        var reqRuns = Math.max(0, self.room.target - sc.inningsInfo.Total);

                        var ballsLeft = Math.max(0, (self.room.overCount * 6) - bTotal);

                        if (reqRuns > 0 && ballsLeft > 0) {
                            txt += " Need " + reqRuns + " " + (reqRuns === 1 ? "run" : "runs") + " from " + ballsLeft + " " + (ballsLeft === 1 ? "ball" : "balls") + ".";
                        }

                    }

                    if (typeof window !== "undefined" && window.__queueBallAnnounce) {
                        window.__queueBallAnnounce(txt, shotInnings, self);
                    }

                } catch(e) {}

                // Pick dice values that genuinely match this ball's outcome in standardFieldGrid
                var gridRowIdx = (delivCardObj && delivCardObj.bS ? (delivCardObj.bS - 1) : (delivCard % 6)) % standardFieldGrid.length;
                var gridRow = standardFieldGrid[gridRowIdx] || standardFieldGrid[0];
                var wantedCell = outcome.isWicket ? "-2" : outcome.runs;
                var matchedIdx = -1;
                for (var gi = 0; gi < gridRow.length; gi++) {
                    if (String(gridRow[gi]) === String(wantedCell)) { matchedIdx = gi; break; }
                }
                var outD1 = 1, outD2 = 0;
                if (matchedIdx >= 0) {
                    var targetSum = matchedIdx + 1;
                    if (targetSum <= 6 && shotIntent === "defend") {
                        outD1 = targetSum; outD2 = 0;
                    } else if (targetSum === 1) {
                        outD1 = 1; outD2 = 0;
                    } else {
                        outD1 = Math.max(1, Math.min(6, Math.floor(targetSum / 2)));
                        outD2 = targetSum - outD1;
                        if (outD2 > 6) { outD1 = targetSum - 6; outD2 = 6; }
                    }
                } else if (outcome.runs > 0) {
                    outD1 = Math.min(6, outcome.runs); outD2 = 0;
                }

                self.emitLocal("ON_PLAY_SHOT", {

                    dices: { dice1: outD1, dice2: outD2 },

                    runs: outcome.runs,

                    isWicket: outcome.isWicket,

                    isPP: false,

                    eventID: Date.now(),

                    ledClass: outcome.isWicket ? "si-wicket" : "si-lifeline",

                    ledMsg: outcome.msg,

                    LEDMsg: outcome.msg,

                    aC: delivCardObj,

                    soundId: outcome.sound,

                    scorecard: JSON.parse(JSON.stringify(sc))

                });



                setTimeout(function() {

                    self.isBallInProgress = false;
                    if (self.isMatchEnded || (self.room && self.room.currentInnings !== shotInnings)) {
                        return;
                    }
                    if (inningsOver) {

                        if (self.room.currentInnings === 1) {

                            self.isOverTransition = true;

                            self.room.lastOverBowlerId = null;

                            self.room.inn1Scorecard = JSON.parse(JSON.stringify(sc));

                            var target = sc.inningsInfo.Total + 1;

                            self.room.target = target;

                            self.room.currentInnings = 2;
            self.room.selectedStriker = null;
            self.room.selectedNonStriker = null;
            self.room.selectedBowler = null;
            self.room.lastOverBowlerId = null; self.room.scorecard = null;

                            var userBatFirst = (self.room.firstInningsBattingUserId === self.userId);

                            var batTeamName = userBatFirst ? (self.room.players[0].userName || "Your team") : (self.room.players[1].userName || "Opponent");

                            var bowlTeamName = userBatFirst ? (self.room.players[1].userName || "Opponent") : (self.room.players[0].userName || "Your team");

                            var inn1EndMsg = "First innings finished. " + batTeamName + " scored " + sc.inningsInfo.Total + " runs for " + sc.inningsInfo.Wickets + " wickets in " + sc.inningsInfo.Overs + " overs. " + bowlTeamName + " needs " + target + " runs to win from " + self.room.overCount + " overs.";

                            try {

                                if (window.announceLive) window.announceLive(inn1EndMsg);

                            } catch(e) {}

                            self.room.battingUserId = self.room.firstInningsBattingUserId === self.userId ? "AI_BOT" : self.userId;

                            self.room.bowlingUserId = self.room.battingUserId === self.userId ? "AI_BOT" : self.userId;

                            var chasingPlayerIdx = (self.room.battingUserId === self.userId) ? 0 : 1;
                            var defendingPlayerIdx = (self.room.bowlingUserId === self.userId) ? 0 : 1;
                            var batTeam = (self.room.players && self.room.players[chasingPlayerIdx]) ? self.room.players[chasingPlayerIdx].teamId : "";
                            var bowlTeam = (self.room.players && self.room.players[defendingPlayerIdx]) ? self.room.players[defendingPlayerIdx].teamId : "";

                            var inn1BatUserId = self.room.firstInningsBattingUserId || self.userId;
                            var inn1BowlUserId = (inn1BatUserId === self.userId) ? "AI_BOT" : self.userId;
                            var topBat = (sc.batsc || []).slice().sort(function(a, b) { return (b.R || 0) - (a.R || 0); }).slice(0, 3).map(function(p){ return Object.assign({}, p, { userId: inn1BatUserId }); });
                            var topBowl = (sc.bowlsc || []).filter(function(p){ return (p.B > 0 || Number(p.O) > 0 || p.W > 0); }).sort(function(a, b) { return ((b.W || 0) - (a.W || 0)) || ((a.R || 0) - (b.R || 0)); }).map(function(p){ return Object.assign({}, p, { userId: inn1BowlUserId }); });

                            self.emitLocal("SWITCH_INNINGS", {

                                newInnings: { AllottedOvers: self.room.overCount || 1 },

                                summary: (function() { var s = {}; s[inn1BatUserId] = sc.inningsInfo; s[inn1BowlUserId] = { Total: 0, Wickets: 0, Overs: "0.0" }; return s; })(),

                                target: target,

                                runs: sc.inningsInfo.Total,

                                overs: sc.inningsInfo.Overs,

                                wickets: sc.inningsInfo.Wickets,

                                inn1: self.room.inn1Scorecard,

                                scorecard: Object.assign({}, sc, sc.inningsInfo),

                                topPerformers: { bat: topBat, bowl: topBowl },

                                battingUserId: self.room.battingUserId,

                                BattingPlayerId: self.room.battingUserId,

                                bowlingUserId: self.room.bowlingUserId,

                                BowlingPlayerId: self.room.bowlingUserId,

                                Battingteam: batTeam,

                                battingTeamId: batTeam,

                                Bowlingteam: bowlTeam,

                                bowlingTeamId: bowlTeam,

                                isUserBatting: (self.room.battingUserId === self.userId)

                            });

                            self._openBatSeqTimers = self._openBatSeqTimers || [];
                            self._openBatSeqTimers.push(setTimeout(function() {
                                if (self.isMatchEnded || !self.room) return;
                                if (self.room.currentInnings === 2 && !self.room.selectedStriker && !self.room.selectedBowler && !self.room.scorecard) {
                                    console.log("🔄 Auto-triggering START_2ND_INNINGS for offline match...");
                                    self.emit("START_2ND_INNINGS", {});
                                }
                            }, 3500));

                        } else {

                            var inn1Sc = self.room.inn1Scorecard || { inningsInfo: { Total: 0, Wickets: 0, Overs: "0.0" } };

                            var inn2Sc = sc || { inningsInfo: { Total: 0, Wickets: 0, Overs: "0.0" } };

                            var inn1Total = inn1Sc.inningsInfo ? (Number(inn1Sc.inningsInfo.Total) || 0) : 0;

                            var inn2Total = inn2Sc.inningsInfo ? (Number(inn2Sc.inningsInfo.Total) || 0) : 0;

                            var userBatFirst = (self.room.firstInningsBattingUserId === self.userId);



                            var userScInfo = userBatFirst ? (inn1Sc.inningsInfo || {}) : (inn2Sc.inningsInfo || {});

                            var oppScInfo = userBatFirst ? (inn2Sc.inningsInfo || {}) : (inn1Sc.inningsInfo || {});

                            var userScore = Number(userScInfo.Total) || 0;

                            var oppScore = Number(oppScInfo.Total) || 0;



                            var isTie = (userScore === oppScore);

                            var target = self.room.target || (inn1Total + 1);

                            var targetChased = (inn2Total >= target);



                            var userWon = false;

                            var winningEq = { runs: 0, wickets: 0, balls: 0 };



                            if (isTie) {

                                userWon = false;

                                winningEq = { runs: 0, wickets: 0, balls: 0 };

                            } else if (targetChased) {

                                // 2nd innings batting team won by chasing target (won by wickets)

                                var chasingUserWon = !userBatFirst;

                                userWon = chasingUserWon;

                                var chasingSc = inn2Sc.inningsInfo || {};

                                var wktLost = Number(chasingSc.Wickets) || 0;

                                var wktLeft = Math.max(1, (Number(self.room.overCount) === 1 ? 2 : 10) - wktLost);

                                var ballsLeft = Math.max(0, (self.room.overCount * 6) - bTotal);

                                winningEq = { runs: 0, wickets: wktLeft, balls: ballsLeft };

                            } else {

                                // 1st innings batting team successfully defended target (won by runs)

                                var defendingUserWon = userBatFirst;

                                userWon = defendingUserWon;

                                var runDiff = Math.abs(inn1Total - inn2Total);

                                winningEq = { runs: runDiff, wickets: 0, balls: 0 };

                            }



                            var clientUId = (typeof window !== "undefined" && ((window.__LAST_TOSS_DATA && window.__LAST_TOSS_DATA.userPlayerId) || (window.__GLOBAL_GAME_DATA && window.__GLOBAL_GAME_DATA.userPlayerId))) || self.userId || "USER_SOLO";

                            var winnerId = userWon ? clientUId : "AI_BOT";

                            var winTeam = userWon ? self.room.players[0].teamId : self.room.players[1].teamId;



                            self.isMatchEnded = true;

                            try {

                                var endMsg = isTie ? "Match tied! Good game." : (userWon ? "Match won by your team! Congratulations!" : "Match finished. Opponent won the match.");

                                if (window.announceLive) window.announceLive(endMsg);

                            } catch(e) {}



                            

                            if (inn1Sc && inn1Sc.inningsInfo) {

                                inn1Sc.Total = inn1Sc.inningsInfo.Total;

                                inn1Sc.Wickets = inn1Sc.inningsInfo.Wickets;

                                inn1Sc.Overs = inn1Sc.inningsInfo.Overs;

                            }

                            if (inn2Sc && inn2Sc.inningsInfo) {

                                inn2Sc.Total = inn2Sc.inningsInfo.Total;

                                inn2Sc.Wickets = inn2Sc.inningsInfo.Wickets;

                                inn2Sc.Overs = inn2Sc.inningsInfo.Overs;

                            }

                            var summaryMap = {};
                            var summaryUserKey = clientUId || self.userId || "USER_SOLO";
                            var summaryOppKey = (self.room && self.room.players && self.room.players[1] && self.room.players[1].id && self.room.players[1].id !== summaryUserKey) ? self.room.players[1].id : "AI_BOT";
                            summaryMap[summaryUserKey] = userScInfo;
                            summaryMap[summaryOppKey] = oppScInfo;



                            self.emitLocal("MATCH_END", {

                                isTie: isTie,

                                userWon: userWon,

                                didUserWin: userWon,

                                winningEq: winningEq,

                                summary: summaryMap,

                                topPerformers: (function() {

                                    var inn1Bat = (inn1Sc.batsc || []).filter(function(p){ return (p.B > 0 || p.R > 0); }).sort(function(a,b){ return (b.R || 0) - (a.R || 0); }).slice(0, 3);

                                    var inn2Bat = (inn2Sc.batsc || []).filter(function(p){ return (p.B > 0 || p.R > 0); }).sort(function(a,b){ return (b.R || 0) - (a.R || 0); }).slice(0, 3);

                                    var inn1Bowl = (inn1Sc.bowlsc || []).filter(function(p){ return (p.B > 0 || Number(p.O) > 0 || p.W > 0); }).sort(function(a,b){ return ((b.W || 0) - (a.W || 0)) || ((a.R || 0) - (b.R || 0)); });

                                    var inn2Bowl = (inn2Sc.bowlsc || []).filter(function(p){ return (p.B > 0 || Number(p.O) > 0 || p.W > 0); }).sort(function(a,b){ return ((b.W || 0) - (a.W || 0)) || ((a.R || 0) - (b.R || 0)); });



                                    var b1List = inn1Bat.map(function(p){ return Object.assign({}, p, { userId: (self.room.firstInningsBattingUserId === self.userId ? clientUId : "AI_BOT") }); });

                                    var b2List = inn2Bat.map(function(p){ return Object.assign({}, p, { userId: (self.room.firstInningsBattingUserId === self.userId ? "AI_BOT" : clientUId) }); });

                                    var bw1List = inn1Bowl.map(function(p){ return Object.assign({}, p, { userId: (self.room.firstInningsBattingUserId === self.userId ? "AI_BOT" : clientUId) }); });

                                    var bw2List = inn2Bowl.map(function(p){ return Object.assign({}, p, { userId: (self.room.firstInningsBattingUserId === self.userId ? clientUId : "AI_BOT") }); });



                                    return {

                                        bat: b1List.concat(b2List),

                                        bowl: bw1List.concat(bw2List)

                                    };

                                })(),

                                winner: winnerId,

                                winningUserId: winnerId,

                                winningTeam: winTeam,

                                coinsWon: userWon ? 500 : 0,

                                coinsLost: userWon ? 0 : 250,

                                inn1: inn1Sc,

                                inn2: inn2Sc,

                                scorecard: inn2Sc

                            });

                        }

                    } else {

                        var _skipPostBall = false;
                        if (outcome.isWicket) {

                            var _isUserBat = (self.room.battingUserId === self.userId);

                            console.log("⚡ Wicket fell! isUserBatting: " + _isUserBat + ", wickets: " + sc.inningsInfo.Wickets);

                            if (_isUserBat) {

                                // User is batting: prompt user to select their replacement batsman before any next ball/over!
                                _skipPostBall = true;

                                self.emitLocal("BATSMAN_SELECTED", { scorecard: sc, isWicket: true });

                                var _wktScClone = JSON.parse(JSON.stringify(sc));
                                _wktScClone.activeStrikerId = null;
                                _wktScClone.onStrikeBatsman = { player_id: "", Runs: 0, Balls: 0 };
                                self.emitLocal("BAT_BOWL_SELECTION", { batsmanSelected: false, isWicket: true, scorecard: _wktScClone });

                                if (isOverComplete && !inningsOver) {
                                    self.isOverTransition = true;
                                }

                            } else {

                                // Opponent (AI) is batting: AI already selected next batsman, continue play

                                self.emitLocal("BATSMAN_SELECTED", { scorecard: sc, activeStrikerId: sc.activeStrikerId, isWicket: true });

                                if (!isOverComplete) {
                                    _skipPostBall = true;
                                    self._aiSeqTimers = self._aiSeqTimers || [];
                                    self._aiSeqTimers.push(setTimeout(function() {
                                        if (self.isMatchEnded || !self.room || self.room.currentInnings !== shotInnings) return;
                                        self.emitLocal("START_BALL", {

                                            bowlerId: sc.currentBowler.player_id,

                                            strikeBatsman: sc.onStrikeBatsman.player_id,

                                            nonStrikeBatsman: sc.nonStriker.player_id,

                                            target: self.room.target || null,

                                            grid: standardFieldGrid,

                                            eventID: Date.now(),

                                            scorecard: sc

                                        });

                                    }, 800));

                                }

                            }

                        }

                        if (!_skipPostBall) {
                        if (isOverComplete && !inningsOver) {

                        console.log("⚡ Over complete! Switching bowler...");

                        self.isOverTransition = true;

                        var prevBwlId = (sc && sc.currentBowler) ? String(sc.currentBowler.player_id) : null;

                        self.room.lastOverBowlerId = prevBwlId;



                        var bowlingPlayerIdx = (self.room.bowlingUserId === self.userId) ? 0 : 1;

                        var bwl11 = (self.room.players[bowlingPlayerIdx].playing11 && self.room.players[bowlingPlayerIdx].playing11.length)

                            ? self.room.players[bowlingPlayerIdx].playing11

                            : getSquadPlayers(self.room.players[bowlingPlayerIdx].teamId).slice(0, 11).map(function(p){ return p.id; });

                        var nextBwlId = getEligibleBowler(bwl11, prevBwlId, sc, self.room.overCount);



                        self.emitLocal("END_OVER", { scorecard: JSON.parse(JSON.stringify(sc)), bowlsc: sc.bowlsc, pOBId: prevBwlId });
                        if (sc.inningsInfo) sc.inningsInfo.last6 = [];

                        try {

    var eoCommVoice = (typeof localStorage !== "undefined" && localStorage.getItem("selectedCommentary")) || "1";

    var eoPfx = (eoCommVoice === "2") ? "h_" : (eoCommVoice === "3" ? "tg_" : "rs_");

    var eoOpt = (Math.floor(Math.random() * 5) + 1);

    if (window.__GameAudioManager && window.__GameAudioManager.playCommentary) {

        window.__GameAudioManager.playCommentary(eoPfx + "eo_bc_op" + eoOpt);

    } else if (window.__GameAudioManager) {

        window.__GameAudioManager.playSFX(eoPfx + "eo_bc_op" + eoOpt, true);

    }

} catch(e) {}

                        try {

                            var overTxt = "Over finished. Current score is " + sc.inningsInfo.Total + " runs for " + sc.inningsInfo.Wickets + " wickets.";

                            if (window.announceLive) window.announceLive(overTxt);

                        } catch(e) {}

                        if (self.room.bowlingUserId === self.userId) {

                            self.emitLocal("BAT_BOWL_SELECTION", { bowlerSelected: false, batsmanSelected: true, isOverEnded: true, scorecard: sc });

                            if (self._overEndBwlTimer) clearTimeout(self._overEndBwlTimer);

                            self._overEndBwlTimer = setTimeout(function() {

                                if (self.room && !self.isMatchEnded && self.room.scorecard && self.room.scorecard.inningsInfo && self.room.scorecard.inningsInfo.Balls % 6 === 0) {

                                    console.log("⏱️ Auto-confirming bowler for over transition in Solo Mode...");

                                    self.emit("BOWLER_SELECTION", { gameID: "solo_room", selectedBowler: nextBwlId });

                                }

                            }, 60000);

                        } else {
                            var nextBwlRecord = sc.bowlsc && sc.bowlsc.filter(function(b) { return String(b.id) === String(nextBwlId); })[0];
                            if (!nextBwlRecord) {
                                nextBwlRecord = { id: String(nextBwlId), O: "0.0", R: 0, W: 0, B: 0, Maidens: 0, ER: "0.0" };
                                if (!sc.bowlsc) sc.bowlsc = [];
                                sc.bowlsc.push(nextBwlRecord);
                            }
                            sc.currentBowler = { player_id: String(nextBwlId), Overs: nextBwlRecord.O || "0.0", Runs: nextBwlRecord.R || 0, Wickets: nextBwlRecord.W || 0 };
                            self.room.selectedBowler = String(nextBwlId);
                            self._aiSeqTimers = self._aiSeqTimers || [];
                            self._aiSeqTimers.push(setTimeout(function() {
                                if (self.isMatchEnded || !self.room || self.room.currentInnings !== shotInnings) return;
                                self.isOverTransition = false;
                                self.emitLocal("BOWLER_SELECTED", { bowlerId: nextBwlId, scorecard: sc });

                                self._aiSeqTimers.push(setTimeout(function() {
                                    if (self.isMatchEnded || !self.room || self.room.currentInnings !== shotInnings) return;
                                    self.emitLocal("START_OVER", {

                                        OD: standardDeliveryCards,

                                        BD: standardDeliveryCards,

                                        grid: standardFieldGrid,

                                        scorecard: sc

                                    });

                                    self._aiSeqTimers.push(setTimeout(function() {

                                        if (self.isMatchEnded || !self.room || self.room.currentInnings !== shotInnings) return;
                                        self.emitLocal("START_BALL", {
                                            bowlerId: nextBwlId,
                                            strikeBatsman: sc.onStrikeBatsman.player_id,
                                            nonStrikeBatsman: sc.nonStriker.player_id,
                                            target: self.room.target || null,
                                            grid: standardFieldGrid,
                                            eventID: Date.now(),
                                            scorecard: sc,
                                            isPP: false
                                        });

                                    }, 600));

                                }, 500));

                            }, 400));

                        }

                    } else {

                        self.emitLocal("START_BALL", {

                            bowlerId: sc.currentBowler.player_id,

                            strikeBatsman: sc.onStrikeBatsman.player_id,

                            nonStrikeBatsman: sc.nonStriker.player_id,

                            target: self.room.target || null,

                            grid: standardFieldGrid,

                            eventID: Date.now(),

                            scorecard: sc

                        });

/* redundant on_bowl timeout removed */

                        }
                        }
                    }

                }, (outcome && (outcome.runs === 4 || outcome.runs === 6 || outcome.isWicket || outcome.msg)) ? 8500 : 6500);

            }, 300);

        }

        else if (event === "SELECT_NEW_BATSMAN") {
            self.isBallInProgress = false;
            var sc = self.room.scorecard;
            if (!sc) {
                console.error("Cannot select a replacement batsman without a scorecard.");
                return;
            }
            var battingPlayers = self.room.battingUserId === self.userId
                ? self.room.players[0].playing11
                : self.room.players[1].playing11;

            var reqBatRaw = (data && (data.selectedBatsman || data.batsmanId || data.id)) || data;
            var reqBatId = getCleanPlayerId(reqBatRaw);

            var outPlayerIds = {};
            (sc.batsc || []).forEach(function(batsman) {
                if (batsman.Howout || batsman.isOut) outPlayerIds[String(batsman.id)] = true;
            });
            var currentNonStriker = sc.nonStriker ? String(sc.nonStriker.player_id) : null;

            var newBatId = null;
            if (reqBatId && !outPlayerIds[reqBatId] && reqBatId !== currentNonStriker) {
                newBatId = reqBatId;
            }
            if (!newBatId) {
                for (var pi = 0; pi < battingPlayers.length; pi++) {
                    var cid = getCleanPlayerId(battingPlayers[pi]);
                    if (cid && !outPlayerIds[cid] && cid !== currentNonStriker) {
                        newBatId = cid;
                        break;
                    }
                }
            }
            if (!newBatId) {
                console.error("Cannot continue innings: no eligible replacement batsman remains.");
                return;
            }

            var newBatRecord = (sc.batsc || []).filter(function(batsman) {
                return String(batsman.id) === String(newBatId);
            })[0];
            if (!newBatRecord) {
                sc.batsc = sc.batsc || [];
                newBatRecord = { id: String(newBatId), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", isOut: false, Bowler: "", Fielder: "" };
                sc.batsc.push(newBatRecord);
            }
            if (self._wktBatTimer) { clearTimeout(self._wktBatTimer); self._wktBatTimer = null; }
            if (self._selBatTimers && self._selBatTimers.length) { self._selBatTimers.forEach(function(t){ clearTimeout(t); }); }
            self._selBatTimers = [];
            var selInnings = self.room.currentInnings;
            sc.onStrikeBatsman = {
                player_id: String(newBatId),
                Runs: newBatRecord.R || 0,
                Balls: newBatRecord.B || 0
            };
            sc.activeStrikerId = String(newBatId);
            self.room.selectedStriker = String(newBatId);

            try {
                var newBatName = "";
                var batTeamId = self.room.battingUserId === self.userId ? self.room.players[0].teamId : self.room.players[1].teamId;
                var sq = getSquadPlayers(batTeamId);
                var pObj = sq.filter(function(p){ return String(p.id) === String(newBatId); })[0];
                if (pObj && pObj.dispName) newBatName = pObj.dispName;
                if (window.announceLive) window.announceLive("New batsman: " + (newBatName || "Batsman") + " on strike.");
            } catch(e) {}

            var bTotal = sc.inningsInfo.Balls;
            if (bTotal > 0 && bTotal % 6 === 0) {
                // Rotate strike on over completion after new batsman is placed
                var tmpWktOver = sc.onStrikeBatsman;
                sc.onStrikeBatsman = sc.nonStriker;
                sc.nonStriker = tmpWktOver;
                sc.activeStrikerId = String(sc.onStrikeBatsman.player_id);
                self.room.selectedStriker = String(sc.onStrikeBatsman.player_id);

                var prevBwlIdWkt = (sc && sc.currentBowler) ? String(sc.currentBowler.player_id) : null;
                self.room.lastOverBowlerId = prevBwlIdWkt;

                var bowlingPlayerIdx = (self.room.bowlingUserId === self.userId) ? 0 : 1;
                var bwl11 = (self.room.players[bowlingPlayerIdx].playing11 && self.room.players[bowlingPlayerIdx].playing11.length)
                    ? self.room.players[bowlingPlayerIdx].playing11
                    : getSquadPlayers(self.room.players[bowlingPlayerIdx].teamId).slice(0, 11).map(function(p){ return p.id; });
                var nextBwlId = getEligibleBowler(bwl11, prevBwlIdWkt, sc, self.room.overCount);
                var nextBwlRecord = sc.bowlsc.filter(function(b) { return String(b.id) === String(nextBwlId); })[0];
                if (!nextBwlRecord) {
                    nextBwlRecord = { id: String(nextBwlId), O: "0.0", R: 0, W: 0, B: 0, Maidens: 0, ER: "0.0" };
                    sc.bowlsc.push(nextBwlRecord);
                }
                sc.currentBowler = { player_id: String(nextBwlId), Overs: nextBwlRecord.O || "0.0", Runs: nextBwlRecord.R || 0, Wickets: nextBwlRecord.W || 0 };
                self.room.selectedBowler = String(nextBwlId);
                self._selBatTimers.push(setTimeout(function() {
                    if (self.isMatchEnded || !self.room || !self.room.scorecard || self.room.currentInnings !== selInnings) return;
                    self.emitLocal("BATSMAN_SELECTED", { scorecard: self.room.scorecard });
                    self.emitLocal("END_OVER", { scorecard: JSON.parse(JSON.stringify(self.room.scorecard)), bowlsc: self.room.scorecard.bowlsc, pOBId: prevBwlIdWkt });
                    if (self.room.scorecard && self.room.scorecard.inningsInfo) self.room.scorecard.inningsInfo.last6 = [];
                    self._selBatTimers.push(setTimeout(function() {
                        if (self.isMatchEnded || !self.room || !self.room.scorecard || self.room.currentInnings !== selInnings) return;
                        self.isOverTransition = false;
                        self.emitLocal("BOWLER_SELECTED", { bowlerId: nextBwlId, scorecard: self.room.scorecard });
                        self.emitLocal("START_OVER", { OD: standardDeliveryCards, BD: standardDeliveryCards, grid: standardFieldGrid, scorecard: self.room.scorecard });
                        self._selBatTimers.push(setTimeout(function() {
                            if (self.isMatchEnded || !self.room || !self.room.scorecard || self.room.currentInnings !== selInnings) return;
                            self.emitLocal("START_BALL", { bowlerId: nextBwlId, strikeBatsman: String(self.room.scorecard.onStrikeBatsman.player_id), nonStrikeBatsman: self.room.scorecard.nonStriker.player_id, target: self.room.target || null, grid: standardFieldGrid, eventID: Date.now(), scorecard: self.room.scorecard });
                        }, 500));
                    }, 400));
                }, 200));
            } else {
                self._selBatTimers.push(setTimeout(function() {
                    if (self.isMatchEnded || !self.room || !self.room.scorecard || self.room.currentInnings !== selInnings) return;
                    self.emitLocal("BATSMAN_SELECTED", { scorecard: self.room.scorecard });
                    self._selBatTimers.push(setTimeout(function() {
                        if (self.isMatchEnded || !self.room || !self.room.scorecard || self.room.currentInnings !== selInnings) return;
                        self.emitLocal("START_BALL", {
                            bowlerId: self.room.scorecard.currentBowler.player_id,
                            strikeBatsman: String(newBatId),
                            nonStrikeBatsman: self.room.scorecard.nonStriker.player_id,
                            target: self.room.target || null,
                            grid: standardFieldGrid,
                            eventID: Date.now(),
                            scorecard: self.room.scorecard
                        });
                    }, 500));
                }, 200));
            }
        }
        else if (event === "START_2ND_INNINGS") {
            self.isBallInProgress = false;
            self.isOverTransition = false;

            var firstInningsBatUser = self.room.firstInningsBattingUserId || self.room.battingUserId;

            self.room.firstInningsBattingUserId = firstInningsBatUser;

            // 2nd Innings: Explicitly flip roles cleanly

            self.room.battingUserId = (firstInningsBatUser === self.userId) ? "AI_BOT" : self.userId;

            self.room.bowlingUserId = (self.room.battingUserId === self.userId) ? "AI_BOT" : self.userId;

            self.room.currentInnings = 2;
            self.room.selectedStriker = null;
            self.room.selectedNonStriker = null;
            self.room.selectedBowler = null;
            self.room.lastOverBowlerId = null;

            if (!self.room.target && self.room.inn1Scorecard) {

                self.room.target = self.room.inn1Scorecard.inningsInfo.Total + 1;

            }



            var chasingPlayerIdx = (self.room.battingUserId === self.userId) ? 0 : 1;

            var defendingPlayerIdx = (self.room.bowlingUserId === self.userId) ? 0 : 1;

            var batTeam = self.room.players[chasingPlayerIdx].teamId;

            var bowlTeam = self.room.players[defendingPlayerIdx].teamId;



            // Load confirmed squad 11 strictly from Chasing Team

            var chasingSquad = getSquadPlayers(batTeam);

            var defendingSquad = getSquadPlayers(bowlTeam);

            var bat11 = (self.room.players[chasingPlayerIdx].playing11 && self.room.players[chasingPlayerIdx].playing11.length >= 2)

                ? self.room.players[chasingPlayerIdx].playing11

                : chasingSquad.slice(0, 11).map(function(p){ return p.id; });

            var bowl11 = (self.room.players[defendingPlayerIdx].playing11 && self.room.players[defendingPlayerIdx].playing11.length)

                ? self.room.players[defendingPlayerIdx].playing11

                : defendingSquad.slice(0, 11).map(function(p){ return p.id; });

            self.room.players[chasingPlayerIdx].playing11 = bat11;

            self.room.players[defendingPlayerIdx].playing11 = bowl11;



            // Reset batsman stats (runs = 0, balls = 0) and bowler state cleanly

            var inn2Batsc = [];
            [bat11[0], bat11[1]].forEach(function(pid) {
                var cid = getCleanPlayerId(pid);
                if (cid && !inn2Batsc.some(function(player) { return player.id == String(cid); })) {
                    inn2Batsc.push({ id: String(cid), R: 0, B: 0, 4: 0, 6: 0, SR: "0.0", Howout: "", Bowler: "", Fielder: "" });
                }
            });

            var bowler2Id = bowl11[10] || bowl11[bowl11.length - 1] || bowl11[0];



            self.room.scorecard = {

                onStrikeBatsman: { player_id: String(bat11[0]), Runs: 0, Balls: 0 },

                nonStriker: { player_id: String(bat11[1]), Runs: 0, Balls: 0 },
                activeStrikerId: String(bat11[0]),
                currentBowler: { player_id: String(bowler2Id), Overs: "0.0", Runs: 0, Wickets: 0 },
                batsc: inn2Batsc,
                bowlsc: [{ id: String(bowler2Id), O: "0.0", R: 0, W: 0, B: 0, Maidens: 0, ER: "0.0" }],
                inningsInfo: { Total: 0, runs: 0, Wickets: 0, wickets: 0, Balls: 0, last6: [], Overs: "0.0", overs: "0.0", maxOvers: self.room.overCount },

                equation: getEquation(self.room, { inningsInfo: { Total: 0, Balls: 0 } }),

                isPP: true

            };



            setTimeout(function() {

                self.emitLocal("START_INNINGS", {

                    innings: 2,

                    target: self.room.target,
                    isUserBatting: (self.room.battingUserId === self.userId),

                    BattingPlayerId: self.room.battingUserId,

                    battingUserId: self.room.battingUserId,

                    BowlingPlayerId: self.room.bowlingUserId,

                    bowlingUserId: self.room.bowlingUserId,

                    Battingteam: batTeam,

                    battingTeamId: batTeam,

                    Bowlingteam: bowlTeam,

                    bowlingTeamId: bowlTeam,

                    scorecard: self.room.scorecard

                });

                if (self._inn2Timer) clearTimeout(self._inn2Timer);

                // Both user and AI auto-schedule bowler if needed (generous fallback if user is bowling)
                if (true) {

                    var bwlDelay = (self.room.bowlingUserId === self.userId) ? 60000 : 1200;
                    self._inn2Timer = setTimeout(function() {

                        if (self.room && self.room.currentInnings === 2 && !self.room.selectedBowler && !self.room.selectedStriker && (!self.room.scorecard || !self.room.scorecard.inningsInfo || self.room.scorecard.inningsInfo.Balls === 0)) {

                            console.log("⏱️ Auto-confirming bowler for 2nd innings in Solo Mode...");
                            self.emit("BOWLER_SELECTION", { gameID: "SOLO", selectedBowler: bowler2Id });

                        }

                    }, bwlDelay);

                }

            }, 300);

        }

        else if (event === "SCORE_CARD") {

            var teamsObj = {};

            var p1 = self.room.players[0];

            var p2 = self.room.players[1];

            var u1 = p1.id || self.userId || '1';

            var u2 = p2.id || '2';

            teamsObj[u1] = { players: (p1.playing11 || []).map(function(id) { return Number(id); }) };

            teamsObj[u2] = { players: (p2.playing11 || []).map(function(id) { return Number(id); }) };

            teamsObj[self.userId] = teamsObj[u1];

            teamsObj['AI_BOT'] = teamsObj[u2];

            if (self.userId) teamsObj[self.userId] = teamsObj[u1];

            if (self.room.firstInningsBattingUserId) teamsObj[self.room.firstInningsBattingUserId] = teamsObj[u1];

            if (self.room.battingUserId) teamsObj[self.room.battingUserId] = (self.room.battingUserId === self.userId ? teamsObj[u1] : teamsObj[u2]);

            if (self.room.bowlingUserId) teamsObj[self.room.bowlingUserId] = (self.room.bowlingUserId === self.userId ? teamsObj[u1] : teamsObj[u2]);



            var inningsArr = [];

            // Innings 1

            var inn1Sc = self.room.inn1Scorecard || (self.room.currentInnings === 1 ? self.room.scorecard : null);

            if (inn1Sc) {

                var firstBatUser = self.room.firstInningsBattingUserId || self.userId;

                var firstBowlUser = (firstBatUser === self.userId) ? (p2.id || "AI_BOT") : self.userId;

                var firstBatTeam = (firstBatUser === (p1.id || self.userId)) ? p1.teamId : p2.teamId;

                var firstBowlTeam = (firstBatUser === (p1.id || self.userId)) ? p2.teamId : p1.teamId;

                var inn1Batsmen = (inn1Sc.batsc || []).map(function(b) {

                    return {

                        player_id: Number(b.id),

                        Runs: b.R || 0,

                        Balls: b.B || 0,

                        Fours: b[4] || 0,

                        Sixes: b[6] || 0,

                        SR: b.SR || "0.0",

                        Howout: b.Howout || "",

                        Bowler: b.Bowler || "",

                        Fielder: b.Fielder || ""

                    };

                });

                var inn1Bowlers = (inn1Sc.bowlsc || []).map(function(bwl) {

                    return {

                        player_id: Number(bwl.id),

                        Overs: bwl.O || "0.0",

                        Maidens: bwl.Maidens || 0,

                        Runs: bwl.R || 0,

                        Wickets: bwl.W || 0,

                        ER: bwl.ER || "0.00"

                    };

                });

                inningsArr.push({

                    BattingPlayerId: firstBatUser,

                    BowlingPlayerId: firstBowlUser,

                    Battingteam: firstBatTeam,

                    Bowlingteam: firstBowlTeam,

                    Total: inn1Sc.inningsInfo ? inn1Sc.inningsInfo.Total : 0,

                    Wickets: inn1Sc.inningsInfo ? inn1Sc.inningsInfo.Wickets : 0,

                    Balls: inn1Sc.inningsInfo ? inn1Sc.inningsInfo.Balls : 0,

                    Byes: 0,

                    Legbyes: 0,

                    Noballs: 0,

                    Wides: 0,

                    Batsmen: inn1Batsmen,

                    Bowlers: inn1Bowlers

                });

            }



            // Innings 2 (if in progress or completed)

            if (self.room.currentInnings === 2 && self.room.scorecard) {

                var inn2Sc = self.room.scorecard;

                var secBatUser = self.room.battingUserId;

                var secBowlUser = self.room.bowlingUserId;

                var secBatTeam = (secBatUser === (p1.id || self.userId)) ? p1.teamId : p2.teamId;

                var secBowlTeam = (secBatUser === (p1.id || self.userId)) ? p2.teamId : p1.teamId;

                var inn2Batsmen = (inn2Sc.batsc || []).map(function(b) {

                    return {

                        player_id: Number(b.id),

                        Runs: b.R || 0,

                        Balls: b.B || 0,

                        Fours: b[4] || 0,

                        Sixes: b[6] || 0,

                        SR: b.SR || "0.0",

                        Howout: b.Howout || "",

                        Bowler: b.Bowler || "",

                        Fielder: b.Fielder || ""

                    };

                });

                var inn2Bowlers = (inn2Sc.bowlsc || []).map(function(bwl) {

                    return {

                        player_id: Number(bwl.id),

                        Overs: bwl.O || "0.0",

                        Maidens: bwl.Maidens || 0,

                        Runs: bwl.R || 0,

                        Wickets: bwl.W || 0,

                        ER: bwl.ER || "0.00"

                    };

                });

                inningsArr.push({

                    BattingPlayerId: secBatUser,

                    BowlingPlayerId: secBowlUser,

                    Battingteam: secBatTeam,

                    Bowlingteam: secBowlTeam,

                    Total: inn2Sc.inningsInfo ? inn2Sc.inningsInfo.Total : 0,

                    Wickets: inn2Sc.inningsInfo ? inn2Sc.inningsInfo.Wickets : 0,

                    Balls: inn2Sc.inningsInfo ? inn2Sc.inningsInfo.Balls : 0,

                    Byes: 0,

                    Legbyes: 0,

                    Noballs: 0,

                    Wides: 0,

                    Batsmen: inn2Batsmen,

                    Bowlers: inn2Bowlers

                });

            }



            var scorecardPayload = {

                Teams: teamsObj,

                Innings: inningsArr,

                Matchdetail: {

                    overs: self.room.overCount || 1,

                    target: self.room.target || null

                }

            };

            setTimeout(function() {
                self.emitLocal("ON_SCORE_CARD", scorecardPayload);
            }, 25);

        }

        else if (event === "EMOJI") {

            setTimeout(function() {

                self.emitLocal("EMOJI", data);

            }, 100);

        }

    };



        window.__offlineSocketInstance = null;

    window.__getGlobalOfflineSocket = function() {

        if (!window.__offlineSocketInstance) {

            window.__offlineSocketInstance = new OfflineCricketSocket();

        }

        return window.__offlineSocketInstance;

    };

    window.__createOfflineSocket = window.__getGlobalOfflineSocket;

    window._offlineSocket = window.__getGlobalOfflineSocket();

    window.bowlBall = function(cIdx) { var idx = (cIdx !== undefined) ? cIdx : 0; var sock = window._offlineSocket || (window.__getGlobalOfflineSocket ? window.__getGlobalOfflineSocket() : null); if (sock && sock.emit) sock.emit('BOWL', { cardIndex: idx }); };


    window.__resetOfflineMatchState = function() {
        if (window.__offlineSocketInstance) {
            window.__offlineSocketInstance.resetMatch();
        }
    };
    if (typeof window !== "undefined") {
        function checkAndReset() {
            var h = String(window.location.hash || "").toLowerCase().split("?")[0];
            var isReturningToMenu = (h === "#/" || h === "#" || h.indexOf("/home") !== -1 || h.indexOf("/solo") !== -1 || h.indexOf("/online") !== -1);
            var isInMatchFlow = (h.indexOf("gameplay") !== -1 || h.indexOf("gamecreated") !== -1 || h.indexOf("waiting") !== -1 || h.indexOf("toss") !== -1);
            if (isReturningToMenu && !isInMatchFlow) {
                if (window.__resetOfflineMatchState) window.__resetOfflineMatchState();
            }
        }
        window.addEventListener("hashchange", checkAndReset);
        window.addEventListener("popstate", checkAndReset);
    }

})();