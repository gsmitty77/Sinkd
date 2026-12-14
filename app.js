const statFields = [
  ["sinks", "Sinks"],
  ["tinks", "Tinks"],
];

document.documentElement.dataset.sinkdApp = "loaded";

const bigGameStatFields = [
  ["points", "Score"],
  ["tableHits", "Table Hits"],
  ["sinks", "Sinks"],
  ["tinks", "Tinks"],
  ["fgOffense", "Field Goal (Offense)"],
  ["fgDefense", "Field Goal (Defense)"],
  ["fifas", "FIFAs"],
  ["selfSinks", "Self Sinks"],
];

const bigGameCounterFields = bigGameStatFields.filter(([key]) => !["points", "selfSinks"].includes(key));
const allStatFields = [...new Map([...statFields, ...bigGameStatFields])];
const leaguePlayerStatFields = [
  ["tableHits", "Table Hits"],
  ["sinks", "Sinks"],
  ["tinks", "Tinks"],
  ["fgOffense", "Field Goal (Offense)"],
  ["fgDefense", "Field Goal (Defense)"],
  ["fifas", "FIFAs"],
];
const leagueCustomStatKeys = ["custom1", "custom2"];
const leagueAggregateStatFields = [...allStatFields, ...leagueCustomStatKeys.map((key) => [key, key])];
const genericLeagueExampleNames = ["Alex", "Jordan", "Casey", "Taylor", "Morgan", "Riley", "Drew", "Quinn"];
const genericLeagueTeamNames = ["Gold Team", "Navy Team", "White Team", "Black Team"];
const scoringPointValues = {
  tableHits: 1,
  sinks: 3,
  tinks: 2,
  fgOffense: 2,
  fgDefense: 2,
  fifas: 1,
};
const leagueScoringSettingFields = [
  ["tableHits", "Table Hit"],
  ["sinks", "Sink"],
  ["tinks", "Tink"],
  ["fgOffense", "Field Goal Offense"],
  ["fgDefense", "Field Goal Defense"],
  ["fifas", "FIFA"],
];
const achievementDefinitions = [
  { key: "sinks", label: "Cup Hunter", statLabel: "sinks", thresholds: [10, 15, 30, 50] },
  { key: "tinks", label: "Rim Rattler", statLabel: "tinks", thresholds: [15, 30, 60, 100] },
  { key: "fgOffense", label: "Field General", statLabel: "FG offense", thresholds: [15, 40, 80, 150] },
  { key: "fgDefense", label: "Return to Sender", statLabel: "FG defense", thresholds: [10, 25, 50, 90] },
  { key: "fifas", label: "Soccer Player", statLabel: "FIFAs", thresholds: [25, 75, 150, 300] },
  { key: "tableHits", label: "Table Setter", statLabel: "table hits", thresholds: [50, 100, 150, 300] },
];
const secretAchievementDefinitions = [
  { key: "selfSinks", label: "L Teammate", threshold: 10, tierClass: "diamond" },
];
const achievementTiers = ["Copper", "Silver", "Gold", "Diamond"];
const customBadgeTierMap = {
  1: ["Diamond"],
  2: ["Gold", "Diamond"],
  3: ["Silver", "Gold", "Diamond"],
  4: ["Copper", "Silver", "Gold", "Diamond"],
};
const customBadgeStatOptions = {
  sinks: "sinks",
  tinks: "tinks",
  tableHits: "table hits",
  fgOffense: "FG offense",
  fgDefense: "FG defense",
  fifas: "FIFAs",
  selfSinks: "self sinks",
  wins: "wins",
  points: "points",
};

const playerRosterKey = "beerDiePlayers";
const themeStorageKey = "sinkdTheme";
const defaultTheme = {
  background: "#111827",
  panel: "#1f2937",
  accent: "#93c5fd",
  text: "#ffffff",
};
const themePresets = [
  { name: "Sinkd Classic", background: "#111827", panel: "#1f2937", accent: "#93c5fd", text: "#ffffff" },
  { name: "Sandstone", background: "#2b241c", panel: "#4a3827", accent: "#e7c27a", text: "#ffffff" },
  { name: "Stadium Lights", background: "#07111f", panel: "#10243d", accent: "#35d0ff", text: "#ffffff" },
  { name: "Chalkboard", background: "#10231d", panel: "#18382d", accent: "#f4d35e", text: "#ffffff" },
  { name: "Maroon Night", background: "#2a0712", panel: "#3a0d1b", accent: "#ffc857", text: "#ffffff" },
  { name: "Plum Gold", background: "#241124", panel: "#341a34", accent: "#f5c542", text: "#ffffff" },
  { name: "Forest Gold", background: "#071b14", panel: "#123527", accent: "#d4af37", text: "#ffffff" },
  { name: "Royal", background: "#002147", panel: "#002147", accent: "#efbf04", text: "#ffffff" },
  { name: "Redline", background: "#2a0508", panel: "#4a0b10", accent: "#ffffff", text: "#ffffff" },
  { name: "Blacktop", background: "#050505", panel: "#171717", accent: "#efbf04", text: "#ffffff" },
];
const supabaseUrl = "https://cmjruqcuqwalitvqdhkm.supabase.co";
const supabaseKey = "sb_publishable_j-OTlOg3kvkG5CNHqHB0OQ_wx6dWOEC";
const vapidPublicKey = "BKu6165rw3XPcgaASzQ2lfauLSALUx9NP6I5Q718K45iCkDLoix74gylYXYr_saA8NwzKbSOZS0NrsCZb_YyBzc";
let authClient = window.supabase?.createClient(supabaseUrl, supabaseKey) || null;
const authDisabledForPreview = false;
let currentUser = null;
let activeLeagueId = "";
let activeLeagueTournamentId = "";
let selectedLeagueRosterMemberId = "";
let selectedLeagueAchievementsMemberId = "";
let activeRosterProfileMemberId = "";
let activeLeagueGameDetailId = "";
let selectedFriendRequestId = "";
let confirmingUnfriendRequestId = "";
let confirmingLeaveLeague = false;
let editingLeagueGameId = "";
let rosterActionFeedback = null;
let passwordRecoveryMode = false;
let pendingLeagueInviteId = "";
let showingLeagueQr = false;
let leagueDetailTab = "games";
let leagueSearchQuery = "";
let editingLeagueScheduleEventId = "";
let showLeagueSeasonStats = false;
let showingTransferOwnership = false;
let editingMyProfile = false;
let authBusy = false;
let gamePointDraft = 11;
let gamePointContext = "local";
let leagueCache = [];
let leagueMemberCache = [];
let leagueGameCache = [];
let leagueTournamentCache = [];
let leagueChatCache = [];
let leagueSeasonCache = [];
let leaguePollVoteCache = [];
let leaguePlusCache = new Map();
let leaguePlanCache = new Map();
let leagueSubscriptionCache = new Map();
let leagueRealtimeChannel = null;
let friendRequestCache = [];
let friendRealtimeChannel = null;
let notificationCache = [];
let notificationRealtimeChannel = null;
let knownNotificationIds = new Set();
let notificationsInitialized = false;
let showingFriendQr = false;
let sentFriendLeagueInviteKeys = new Set();
const sentFriendLeagueInviteTimers = new Map();
let chatPinPressTimer = null;
let pendingConfirmAction = null;
let pendingCancelAction = null;
let lastPlayerProfileLookupSyncKey = "";
let pullRefreshStartX = 0;
let pullRefreshStartY = 0;
let pullRefreshDistance = 0;
let pullRefreshTracking = false;
let pullRefreshReady = false;
let pullRefreshRunning = false;

window.setTimeout(() => {
  document.querySelector("#splashScreen")?.classList.add("is-hidden");
}, 2400);

const state = loadState();

const els = {
  splashScreen: document.querySelector("#splashScreen"),
  introModal: document.querySelector("#introModal"),
  closeIntroBtn: document.querySelector("#closeIntroBtn"),
  confirmModal: document.querySelector("#confirmModal"),
  confirmTitle: document.querySelector("#confirmTitle"),
  confirmMessage: document.querySelector("#confirmMessage"),
  confirmInput: document.querySelector("#confirmInput"),
  confirmChoiceList: document.querySelector("#confirmChoiceList"),
  confirmYesBtn: document.querySelector("#confirmYesBtn"),
  confirmCancelBtn: document.querySelector("#confirmCancelBtn"),
  gamePointModal: document.querySelector("#gamePointModal"),
  gamePointValue: document.querySelector("#gamePointValue"),
  localGamePointText: document.querySelector("#localGamePointText"),
  bigGamePointText: document.querySelector("#bigGamePointText"),
  leagueGamePointText: document.querySelector("#leagueGamePointText"),
  decreaseGamePointBtn: document.querySelector("#decreaseGamePointBtn"),
  increaseGamePointBtn: document.querySelector("#increaseGamePointBtn"),
  saveGamePointBtn: document.querySelector("#saveGamePointBtn"),
  authShell: document.querySelector("#authShell"),
  appShell: document.querySelector("#appShell"),
  authForm: document.querySelector("#authForm"),
  authEmail: document.querySelector("#authEmail"),
  authPassword: document.querySelector("#authPassword"),
  signInBtn: document.querySelector("#signInBtn"),
  signUpBtn: document.querySelector("#signUpBtn"),
  forgotPasswordBtn: document.querySelector("#forgotPasswordBtn"),
  googleBtn: document.querySelector("#googleBtn"),
  signOutBtn: document.querySelector("#signOutBtn"),
  settingsSignOutBtn: document.querySelector("#settingsSignOutBtn"),
  authMessage: document.querySelector("#authMessage"),
  userEmail: document.querySelector("#userEmail"),
  tabs: document.querySelectorAll(".tab"),
  views: document.querySelectorAll(".view"),
  regularForm: document.querySelector("#regularGameForm"),
  regularPlayerGrid: document.querySelector("#regularPlayerGrid"),
  bigGameForm: document.querySelector("#bigGameForm"),
  bigGamePlayerGrid: document.querySelector("#bigGamePlayerGrid"),
  tournamentForm: document.querySelector("#tournamentForm"),
  tournamentSelect: document.querySelector("#tournamentSelect"),
  bracket: document.querySelector("#bracket"),
  showNotificationsBtn: document.querySelector("#showNotificationsBtn"),
  backToLeaguesFromNotificationsBtn: document.querySelector("#backToLeaguesFromNotificationsBtn"),
  notificationsBadge: document.querySelector("#notificationsBadge"),
  notificationList: document.querySelector("#notificationList"),
  notificationToastWrap: document.querySelector("#notificationToastWrap"),
  enablePushBtn: document.querySelector("#enablePushBtn"),
  markNotificationsReadBtn: document.querySelector("#markNotificationsReadBtn"),
  deleteAllNotificationsBtn: document.querySelector("#deleteAllNotificationsBtn"),
  showFriendsBtn: document.querySelector("#showFriendsBtn"),
  backToLeaguesFromFriendsBtn: document.querySelector("#backToLeaguesFromFriendsBtn"),
  friendsBadge: document.querySelector("#friendsBadge"),
  friendInviteForm: document.querySelector("#friendInviteForm"),
  toggleFriendQrBtn: document.querySelector("#toggleFriendQrBtn"),
  friendQrBox: document.querySelector("#friendQrBox"),
  leagueInviteList: document.querySelector("#leagueInviteList"),
  friendRequestList: document.querySelector("#friendRequestList"),
  friendsList: document.querySelector("#friendsList"),
  preferredPartnerAlert: document.querySelector("#preferredPartnerAlert"),
  showLeagueCreateBtn: document.querySelector("#showLeagueCreateBtn"),
  leagueForm: document.querySelector("#leagueForm"),
  leagueTabInviteForm: document.querySelector("#leagueTabInviteForm"),
  leagueSearchInput: document.querySelector("#leagueSearchInput"),
  leagueList: document.querySelector("#leagueList"),
  backToLeaguesBtn: document.querySelector("#backToLeaguesBtn"),
  backToLeagueGamesBtn: document.querySelector("#backToLeagueGamesBtn"),
  leagueDetailHero: document.querySelector("#leagueDetailHero"),
  leagueGameDetail: document.querySelector("#leagueGameDetail"),
  leagueDetailTabs: document.querySelectorAll("[data-league-detail-tab]"),
  leagueDetailPanels: document.querySelectorAll(".league-detail-panel"),
  leagueGameForm: document.querySelector("#leagueGameForm"),
  leagueGameFormTitle: document.querySelector("#leagueGameFormTitle"),
  leagueGameSubmitBtn: document.querySelector("#leagueGameSubmitBtn"),
  leagueGamePointBtn: document.querySelector("#leagueGamePointBtn"),
  leagueQuickRematchBtn: document.querySelector("#leagueQuickRematchBtn"),
  cancelLeagueGameEditBtn: document.querySelector("#cancelLeagueGameEditBtn"),
  leagueGamePlayerGrid: document.querySelector("#leagueGamePlayerGrid"),
  leagueGameHistory: document.querySelector("#leagueGameHistory"),
  leagueSeasonLock: document.querySelector("#leagueSeasonLock"),
  leagueSeasonTools: document.querySelector("#leagueSeasonTools"),
  leagueSeasonStatus: document.querySelector("#leagueSeasonStatus"),
  leagueSeasonOwnerControls: document.querySelector("#leagueSeasonOwnerControls"),
  startLeagueSeasonBtn: document.querySelector("#startLeagueSeasonBtn"),
  endLeagueSeasonBtn: document.querySelector("#endLeagueSeasonBtn"),
  leagueSeasonScheduleForm: document.querySelector("#leagueSeasonScheduleForm"),
  leagueScheduleForm: document.querySelector("#leagueScheduleForm"),
  saveLeagueScheduleBtn: document.querySelector("#saveLeagueScheduleBtn"),
  cancelLeagueScheduleEditBtn: document.querySelector("#cancelLeagueScheduleEditBtn"),
  leagueScheduledList: document.querySelector("#leagueScheduledList"),
  openPastSeasonsBtn: document.querySelector("#openPastSeasonsBtn"),
  pastSeasonsModal: document.querySelector("#pastSeasonsModal"),
  closePastSeasonsBtn: document.querySelector("#closePastSeasonsBtn"),
  pastSeasonsList: document.querySelector("#pastSeasonsList"),
  leagueTournamentForm: document.querySelector("#leagueTournamentForm"),
  leagueTournamentTeamBuilder: document.querySelector("#leagueTournamentTeamBuilder"),
  addLeagueTournamentTeamBtn: document.querySelector("#addLeagueTournamentTeamBtn"),
  leagueTournamentSelect: document.querySelector("#leagueTournamentSelect"),
  deleteLeagueTournamentBtn: document.querySelector("#deleteLeagueTournamentBtn"),
  leagueTournamentSummary: document.querySelector("#leagueTournamentSummary"),
  leagueTournamentBracket: document.querySelector("#leagueTournamentBracket"),
  leagueTournamentMatchesList: document.querySelector("#leagueTournamentMatchesList"),
  leagueCompareForm: document.querySelector("#leagueCompareForm"),
  leagueCompareResult: document.querySelector("#leagueCompareResult"),
  leaguePlayerStats: document.querySelector("#leaguePlayerStats"),
  leagueRosterDetail: document.querySelector("#leagueRosterDetail"),
  leagueOverallRankings: document.querySelector("#leagueOverallRankings"),
  leaguePlayerRankings: document.querySelector("#leaguePlayerRankings"),
  leagueTeamRankings: document.querySelector("#leagueTeamRankings"),
  leagueWinRankings: document.querySelector("#leagueWinRankings"),
  leagueSinkRankings: document.querySelector("#leagueSinkRankings"),
  leagueLiabilitiesPanel: document.querySelector("#leagueLiabilitiesPanel"),
  leagueLiabilityRankings: document.querySelector("#leagueLiabilityRankings"),
  leagueChatBadge: document.querySelector("#leagueChatBadge"),
  clearLeagueChatBtn: document.querySelector("#clearLeagueChatBtn"),
  createLeaguePollBtn: document.querySelector("#createLeaguePollBtn"),
  pinnedChatBox: document.querySelector("#pinnedChatBox"),
  leagueChatList: document.querySelector("#leagueChatList"),
  leagueChatForm: document.querySelector("#leagueChatForm"),
  leaguePollModal: document.querySelector("#leaguePollModal"),
  leaguePollForm: document.querySelector("#leaguePollForm"),
  closeLeaguePollBtn: document.querySelector("#closeLeaguePollBtn"),
  addPollAnswerBtn: document.querySelector("#addPollAnswerBtn"),
  leagueStatsTable: document.querySelector("#leagueStatsTable"),
  leagueStatsHeadRow: document.querySelector("#leagueStatsHeadRow"),
  leagueExportBtn: document.querySelector("#leagueExportBtn"),
  leagueSeasonStatsToggle: document.querySelector("#leagueSeasonStatsToggle"),
  leagueWeeklyReportBtn: document.querySelector("#leagueWeeklyReportBtn"),
  openLeagueRulesBtn: document.querySelector("#openLeagueRulesBtn"),
  editLeagueRulesBtn: document.querySelector("#editLeagueRulesBtn"),
  leagueRulesEditForm: document.querySelector("#leagueRulesEditForm"),
  leagueCustomStatEditor: document.querySelector("#leagueCustomStatEditor"),
  disableAppRulesBtn: document.querySelector("#disableAppRulesBtn"),
  backToLeagueSettingsBtn: document.querySelector("#backToLeagueSettingsBtn"),
  closeLeagueRulesBtn: document.querySelector("#closeLeagueRulesBtn"),
  leagueRulesModal: document.querySelector("#leagueRulesModal"),
  leagueRulesTitle: document.querySelector("#leagueRulesTitle"),
  leagueRulesContent: document.querySelector("#leagueRulesContent"),
  leagueRulesSummary: document.querySelector("#leagueRulesSummary"),
  rosterProfileModal: document.querySelector("#rosterProfileModal"),
  closeRosterProfileBtn: document.querySelector("#closeRosterProfileBtn"),
  rosterProfileTitle: document.querySelector("#rosterProfileTitle"),
  rosterProfileContent: document.querySelector("#rosterProfileContent"),
  leagueSettingsForm: document.querySelector("#leagueSettingsForm"),
  saveLeagueSettingsBtn: document.querySelector("#saveLeagueSettingsBtn"),
  leaguePlusSetting: document.querySelector("#leaguePlusSetting"),
  leaguePlusTitle: document.querySelector("#leaguePlusTitle"),
  leaguePlusStatus: document.querySelector("#leaguePlusStatus"),
  leaguePlusBtn: document.querySelector("#leaguePlusBtn"),
  leagueMaxBtn: document.querySelector("#leagueMaxBtn"),
  ownerTransferControls: document.querySelector("#ownerTransferControls"),
  transferOwnershipPicker: document.querySelector("#transferOwnershipPicker"),
  transferOwnershipSelect: document.querySelector("#transferOwnershipSelect"),
  transferOwnershipBtn: document.querySelector("#transferOwnershipBtn"),
  confirmTransferOwnershipBtn: document.querySelector("#confirmTransferOwnershipBtn"),
  cancelTransferOwnershipBtn: document.querySelector("#cancelTransferOwnershipBtn"),
  commissionerTools: document.querySelector("#commissionerTools"),
  commissionerToolsStatus: document.querySelector("#commissionerToolsStatus"),
  customBadgesForm: document.querySelector("#customBadgesForm"),
  customBadgeList: document.querySelector("#customBadgeList"),
  customBadgeTiersSelect: document.querySelector("#customBadgeTiersSelect"),
  customBadgeThresholds: document.querySelector("#customBadgeThresholds"),
  saveCustomBadgesBtn: document.querySelector("#saveCustomBadgesBtn"),
  leagueEventForm: document.querySelector("#leagueEventForm"),
  postLeagueEventBtn: document.querySelector("#postLeagueEventBtn"),
  leaveLeagueBtn: document.querySelector("#leaveLeagueBtn"),
  leaveLeagueConfirm: document.querySelector("#leaveLeagueConfirm"),
  confirmLeaveLeagueBtn: document.querySelector("#confirmLeaveLeagueBtn"),
  cancelLeaveLeagueBtn: document.querySelector("#cancelLeaveLeagueBtn"),
  deleteLeagueBtn: document.querySelector("#deleteLeagueBtn"),
  leagueInviteForm: document.querySelector("#leagueInviteForm"),
  leagueInviteLink: document.querySelector("#leagueInviteLink"),
  copyLeagueInviteBtn: document.querySelector("#copyLeagueInviteBtn"),
  toggleLeagueQrBtn: document.querySelector("#toggleLeagueQrBtn"),
  leagueQrBox: document.querySelector("#leagueQrBox"),
  leagueMemberList: document.querySelector("#leagueMemberList"),
  regularGamesList: document.querySelector("#regularGamesList"),
  bigGamesList: document.querySelector("#bigGamesList"),
  bigGameLeaders: document.querySelector("#bigGameLeaders"),
  tournamentMatchesList: document.querySelector("#tournamentMatchesList"),
  tournamentSummary: document.querySelector("#tournamentSummary"),
  overallLeaders: document.querySelector("#overallLeaders"),
  tournamentStats: document.querySelector("#tournamentStats"),
  playerStatsTable: document.querySelector("#playerStatsTable"),
  profileForm: document.querySelector("#profileForm"),
  profileList: document.querySelector("#profileList"),
  settingsPlayersList: document.querySelector("#settingsPlayersList"),
  openRulesBtn: document.querySelector("#openRulesBtn"),
  closeRulesBtn: document.querySelector("#closeRulesBtn"),
  rulesModal: document.querySelector("#rulesModal"),
  openPrivacyBtn: document.querySelector("#openPrivacyBtn"),
  closePrivacyBtn: document.querySelector("#closePrivacyBtn"),
  privacyModal: document.querySelector("#privacyModal"),
  openFeedbackBtn: document.querySelector("#openFeedbackBtn"),
  closeFeedbackBtn: document.querySelector("#closeFeedbackBtn"),
  feedbackModal: document.querySelector("#feedbackModal"),
  feedbackForm: document.querySelector("#feedbackForm"),
  feedbackMessage: document.querySelector("#feedbackMessage"),
  openAboutBtn: document.querySelector("#openAboutBtn"),
  closeAboutBtn: document.querySelector("#closeAboutBtn"),
  aboutModal: document.querySelector("#aboutModal"),
  openThemeBtn: document.querySelector("#openThemeBtn"),
  backToSettingsBtn: document.querySelector("#backToSettingsBtn"),
  themeForm: document.querySelector("#themeForm"),
  themePresetGrid: document.querySelector("#themePresetGrid"),
  deleteTournamentBtn: document.querySelector("#deleteTournamentBtn"),
  quickRematchBtn: document.querySelector("#quickRematchBtn"),
  openBigGameBtn: document.querySelector("#openBigGameBtn"),
  localGamePointBtn: document.querySelector("#localGamePointBtn"),
  backToRegularBtn: document.querySelector("#backToRegularBtn"),
  exportBtn: document.querySelector("#exportBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  deleteAccountBtn: document.querySelector("#deleteAccountBtn"),
  pullRefreshIndicator: document.querySelector("#pullRefreshIndicator"),
  pullRefreshText: document.querySelector("#pullRefreshText"),
};

applyTheme();

function hideSplashScreen() {
  els.splashScreen?.classList.add("is-hidden");
}

window.setTimeout(hideSplashScreen, 1800);

window.addEventListener("DOMContentLoaded", () => {
  window.setTimeout(hideSplashScreen, 1150);
});

window.addEventListener("load", () => {
  window.setTimeout(() => {
    hideSplashScreen();
  }, 650);
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data?.type === "sinkd-notification-target") openNotificationTarget(event.data.target);
  });
}

bootApp();

async function bootApp() {
  try {
    buildRegularPlayerCards();
    buildBigGamePlayerCards();
    buildLeagueGamePlayerCards();
    bindEvents();
    setupPullToRefresh();
    await setupAuth();
    registerServiceWorker();
    render();
  } catch (error) {
    console.error("Sinkd startup failed", error);
    hideSplashScreen();
    els.authShell?.classList.remove("hidden");
    els.appShell?.classList.add("auth-locked");
    showAuthMessage(`Startup failed: ${error?.message || "Unknown error"}`);
  }
}

function setupPullToRefresh() {
  if (!els.pullRefreshIndicator || !els.pullRefreshText) return;

  document.addEventListener(
    "touchstart",
    (event) => {
      if (pullRefreshRunning || !currentUser || window.scrollY > 1 || document.body.classList.contains("modal-open")) return;
      if (event.touches.length !== 1 || event.target.closest("input, textarea, select, [contenteditable], .table-scroll")) return;
      const touch = event.touches[0];
      pullRefreshStartX = touch.clientX;
      pullRefreshStartY = touch.clientY;
      pullRefreshDistance = 0;
      pullRefreshReady = false;
      pullRefreshTracking = true;
    },
    { passive: true },
  );

  document.addEventListener(
    "touchmove",
    (event) => {
      if (!pullRefreshTracking || pullRefreshRunning || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const verticalDelta = touch.clientY - pullRefreshStartY;
      const horizontalDelta = Math.abs(touch.clientX - pullRefreshStartX);
      if (verticalDelta <= 0 || horizontalDelta > verticalDelta) {
        resetPullRefreshIndicator();
        return;
      }

      event.preventDefault();
      pullRefreshDistance = Math.min(88, verticalDelta * 0.52);
      const wasReady = pullRefreshReady;
      pullRefreshReady = pullRefreshDistance >= 62;
      els.pullRefreshIndicator.style.setProperty("--pull-distance", `${pullRefreshDistance}px`);
      els.pullRefreshIndicator.style.setProperty("--pull-rotation", `${Math.min(260, (pullRefreshDistance / 62) * 260)}deg`);
      els.pullRefreshIndicator.classList.add("visible");
      els.pullRefreshIndicator.classList.toggle("ready", pullRefreshReady);
      els.pullRefreshIndicator.setAttribute("aria-hidden", "false");
      els.pullRefreshText.textContent = pullRefreshReady ? "Release to refresh" : "Pull to refresh";
      if (!wasReady && pullRefreshReady) navigator.vibrate?.(10);
    },
    { passive: false },
  );

  document.addEventListener("touchend", finishPullRefreshGesture, { passive: true });
  document.addEventListener("touchcancel", resetPullRefreshIndicator, { passive: true });
}

function finishPullRefreshGesture() {
  if (!pullRefreshTracking) return;
  const shouldRefresh = pullRefreshReady;
  pullRefreshTracking = false;
  if (shouldRefresh) {
    refreshSinkdData();
  } else {
    resetPullRefreshIndicator();
  }
}

function resetPullRefreshIndicator() {
  pullRefreshTracking = false;
  pullRefreshDistance = 0;
  pullRefreshReady = false;
  if (!els.pullRefreshIndicator || pullRefreshRunning) return;
  els.pullRefreshIndicator.classList.remove("visible", "ready", "refreshing", "complete");
  els.pullRefreshIndicator.style.setProperty("--pull-distance", "0px");
  els.pullRefreshIndicator.style.setProperty("--pull-rotation", "0deg");
  els.pullRefreshIndicator.setAttribute("aria-hidden", "true");
  els.pullRefreshText.textContent = "Pull to refresh";
}

async function refreshSinkdData() {
  if (pullRefreshRunning || !currentUser) return;
  pullRefreshRunning = true;
  els.pullRefreshIndicator.classList.remove("ready");
  els.pullRefreshIndicator.classList.add("refreshing");
  els.pullRefreshIndicator.setAttribute("aria-hidden", "false");
  els.pullRefreshText.textContent = "Refreshing...";

  try {
    await Promise.all([loadLeagueData(), loadFriendData(), loadNotificationData()]);
    render();
    els.pullRefreshIndicator.classList.remove("refreshing");
    els.pullRefreshIndicator.classList.add("complete");
    els.pullRefreshText.textContent = "Updated";
  } catch (error) {
    console.warn("Pull to refresh failed", error);
    els.pullRefreshIndicator.classList.remove("refreshing");
    els.pullRefreshIndicator.classList.add("complete");
    els.pullRefreshText.textContent = "Could not refresh";
  }

  window.setTimeout(() => {
    pullRefreshRunning = false;
    resetPullRefreshIndicator();
  }, 700);
}

function loadState() {
  let saved = null;
  const savedRoster = loadSavedPlayerRoster();
  const savedTheme = loadSavedTheme();
  try {
    saved = localStorage.getItem("beerDieTracker");
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        regularGames: [],
        bigGames: [],
        tournaments: [],
        activeTournamentId: "",
        playerProfiles: {},
        myProfile: null,
        legacyMyProfile: parsed.myProfile || null,
        accountProfiles: parsed.accountProfiles || {},
        players: mergePlayerNames([...(parsed.players || []), ...savedRoster]),
        ...parsed,
        bigGames: parsed.bigGames || [],
        playerProfiles: parsed.playerProfiles || {},
        legacyMyProfile: parsed.legacyMyProfile || parsed.myProfile || null,
        accountProfiles: parsed.accountProfiles || {},
        localGamePoint: validGamePoint(parsed.localGamePoint),
        leagueGamePoints: parsed.leagueGamePoints || {},
        appTheme: normalizeTheme(savedTheme || parsed.appTheme),
        myProfile: null,
        players: mergePlayerNames([...(parsed.players || []), ...savedRoster]),
      };
    }
  } catch (error) {
    console.warn("Saved app data could not be loaded.", error);
  }

  return {
    regularGames: [],
    bigGames: [],
    tournaments: [],
    players: savedRoster,
    playerProfiles: {},
    myProfile: null,
    legacyMyProfile: null,
    accountProfiles: {},
    localGamePoint: 11,
    leagueGamePoints: {},
    appTheme: normalizeTheme(savedTheme),
    activeTournamentId: "",
  };
}

function saveState() {
  saveCurrentProfileForUser();
  state.players = collectLocalPlayerNames();
  try {
    localStorage.setItem(playerRosterKey, JSON.stringify(state.players));
    localStorage.setItem("beerDieTracker", JSON.stringify(state));
  } catch (error) {
    console.warn("App data could not be saved locally.", error);
  }
}

function loadSavedPlayerRoster() {
  try {
    return mergePlayerNames(JSON.parse(localStorage.getItem(playerRosterKey) || "[]"));
  } catch {
    return [];
  }
}

function loadSavedTheme() {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    return saved ? normalizeTheme(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

function saveThemeState() {
  localStorage.setItem(themeStorageKey, JSON.stringify(normalizeTheme(state.appTheme)));
}

function normalizeTheme(theme = {}) {
  const source = theme && typeof theme === "object" ? theme : {};
  return {
    background: cleanHexColor(source.background, defaultTheme.background),
    panel: cleanHexColor(source.panel, defaultTheme.panel),
    accent: cleanHexColor(source.accent, defaultTheme.accent),
    text: cleanHexColor(source.text, defaultTheme.text),
  };
}

function cleanHexColor(value, fallback) {
  const color = String(value || "").trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? color.toLowerCase() : fallback;
}

function applyTheme(theme = state.appTheme) {
  const nextTheme = normalizeTheme(theme);
  const root = document.documentElement;
  root.style.setProperty("--bg", nextTheme.background);
  root.style.setProperty("--panel", nextTheme.panel);
  root.style.setProperty("--accent", nextTheme.accent);
  root.style.setProperty("--accent-strong", nextTheme.accent);
  root.style.setProperty("--gold", nextTheme.accent);
  root.style.setProperty("--ink", nextTheme.text);
  root.style.setProperty("--theme-button-bg", `linear-gradient(90deg, ${nextTheme.background}, ${nextTheme.panel})`);
  root.style.setProperty("--theme-button-border", nextTheme.accent);
  root.style.setProperty("--theme-button-text", nextTheme.text);
  root.style.background = nextTheme.background;
  root.style.backgroundColor = nextTheme.background;
  document.body.style.background = nextTheme.background;
  document.body.style.backgroundColor = nextTheme.background;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", nextTheme.background);
}

function themeFromForm() {
  return normalizeTheme(state.appTheme);
}

function syncThemeForm() {
  renderThemePresets();
}

function renderThemePresets() {
  if (!els.themePresetGrid) return;
  const activeTheme = normalizeTheme(state.appTheme);
  els.themePresetGrid.innerHTML = themePresets
    .map((theme, index) => {
      const normalized = normalizeTheme(theme);
      const active = themesMatch(activeTheme, normalized);
      return `
        <button class="theme-preset-card ${active ? "active" : ""}" type="button" data-theme-preset="${index}">
          <span class="theme-preset-name">${escapeHtml(theme.name)}</span>
          <span class="theme-preset-swatches">
            <i style="background:${normalized.background}"></i>
            <i style="background:${normalized.panel}"></i>
            <i style="background:${normalized.accent}"></i>
            <i style="background:${normalized.text}"></i>
          </span>
        </button>
      `;
    })
    .join("");
}

function themesMatch(a, b) {
  const first = normalizeTheme(a);
  const second = normalizeTheme(b);
  return first.background === second.background && first.panel === second.panel && first.accent === second.accent && first.text === second.text;
}

async function setupAuth() {
  pendingLeagueInviteId = pendingLeagueInviteId || cleanText(new URL(window.location.href).searchParams.get("leagueInvite"));
  if (authDisabledForPreview) {
    setAuthView({
      id: "preview-user",
      email: "preview@local",
    });
    return;
  }

  await ensureAuthClient();
  if (!authClient) {
    showAuthMessage("Login could not load. Check your internet connection and refresh.");
    setAuthView(null);
    return;
  }

  try {
    handleAuthRedirectError();
    await finishOAuthRedirect();

    const { data, error } = await authClient.auth.getSession();
    if (error) showAuthMessage(error.message);
    setAuthView(data.session?.user || null);
    if (data.session?.user && window.location.hash.includes("type=recovery")) {
      showPasswordRecoveryForm(data.session.user);
    }
  } catch (error) {
    console.error("Auth startup failed", error);
    setAuthView(null);
    showAuthMessage("Login could not load. Check the link, refresh, or try again in a minute.");
  }

  authClient.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      showPasswordRecoveryForm(session?.user || null);
      return;
    }
    setAuthView(session?.user || null);
  });
}

async function ensureAuthClient(timeoutMs = 5000) {
  if (authClient) return authClient;
  const started = Date.now();
  while (!window.supabase && Date.now() - started < timeoutMs) {
    await new Promise((resolve) => window.setTimeout(resolve, 100));
  }
  authClient = window.supabase?.createClient(supabaseUrl, supabaseKey) || null;
  return authClient;
}

async function finishOAuthRedirect() {
  const url = new URL(window.location.href);
  const authCode = url.searchParams.get("code");
  pendingLeagueInviteId = cleanText(url.searchParams.get("leagueInvite"));
  if (!authCode) return;

  showAuthMessage("Finishing sign in...");
  const { error } = await authClient.auth.exchangeCodeForSession(authCode);
  if (error) {
    showAuthMessage(error.message);
    return;
  }

  url.searchParams.delete("code");
  window.history.replaceState({}, document.title, `${url.pathname}${url.search}${url.hash}`);
}

function handleAuthRedirectError() {
  const url = new URL(window.location.href);
  const params = new URLSearchParams(url.search || window.location.hash.replace(/^#/, ""));
  const error = cleanText(params.get("error_description") || params.get("error"));
  if (!error) return;
  showAuthMessage(authFriendlyError(error));
  ["error", "error_code", "error_description"].forEach((key) => {
    url.searchParams.delete(key);
  });
  if (window.location.hash.includes("error")) url.hash = "";
  window.history.replaceState({}, document.title, `${url.pathname}${url.search}${url.hash}`);
}

function setAuthView(user) {
  if (currentUser && currentUser.id !== user?.id) {
    saveCurrentProfileForUser(currentUser);
    saveState();
  }
  currentUser = user;
  applyProfileForUser(user);
  hydrateMyProfileFromUser(user);
  const isSignedIn = Boolean(user);
  els.authShell.classList.toggle("hidden", isSignedIn);
  els.appShell.classList.toggle("auth-locked", !isSignedIn);
  if (els.signOutBtn) els.signOutBtn.hidden = !isSignedIn;
  if (els.settingsSignOutBtn) els.settingsSignOutBtn.hidden = !isSignedIn;
  updateAccountLabel();
  if (isSignedIn) showAuthMessage("");
  if (isSignedIn && !passwordRecoveryMode) restoreAuthButtons();
  if (isSignedIn) {
    consumePendingLeagueInvite();
    loadLeagueData();
    loadFriendData();
    loadNotificationData();
    consumePendingFriendInvite();
    ensureSavedPushSubscription();
    syncMyLeagueProfile();
    savePlayerProfileLookup();
    subscribeToLeagueChanges();
    subscribeToFriendChanges();
    subscribeToNotificationChanges();
  } else {
    clearLeagueCloudState();
    clearFriendCloudState();
    clearNotificationCloudState();
  }
  render();
  if (isSignedIn) consumeNotificationHashTarget();
  if (isSignedIn) window.setTimeout(maybeShowIntro, 250);
}

function introStorageKey(user = currentUser) {
  const key = profileStorageKey(user) || "guest";
  return `sinkdIntroSeen:${key}`;
}

function pushPromptStorageKey(user = currentUser) {
  const key = profileStorageKey(user) || "guest";
  return `sinkdPushPromptSeen:${key}`;
}

function hasSeenIntro() {
  try {
    const accountKey = introStorageKey();
    return localStorage.getItem(accountKey) === "true" || localStorage.getItem(`sinkdIntroSeen:tab-tour-v2:${profileStorageKey() || "guest"}`) === "true";
  } catch (error) {
    return false;
  }
}

function rememberIntroSeen() {
  try {
    localStorage.setItem(introStorageKey(), "true");
  } catch (error) {
    console.warn(error);
  }
}

function maybeShowIntro() {
  if (!els.introModal || hasSeenIntro()) {
    maybePromptForPushNotifications();
    return;
  }
  els.introModal.classList.remove("hidden");
  els.introModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeIntro() {
  rememberIntroSeen();
  els.introModal.classList.add("hidden");
  els.introModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  maybePromptForPushNotifications();
}

function hasSeenPushPrompt() {
  try {
    return localStorage.getItem(pushPromptStorageKey()) === "true";
  } catch (error) {
    return true;
  }
}

function rememberPushPromptSeen() {
  try {
    localStorage.setItem(pushPromptStorageKey(), "true");
  } catch (error) {
    console.warn(error);
  }
}

function maybePromptForPushNotifications() {
  if (!currentUser || hasSeenPushPrompt()) return;
  if (!("Notification" in window) || Notification.permission !== "default") {
    rememberPushPromptSeen();
    return;
  }
  window.setTimeout(() => {
    if (document.body.classList.contains("modal-open") || hasSeenPushPrompt()) return;
    showAppConfirm({
      title: "Enable notifications?",
      message: "Sinkd can send phone alerts for friend requests, league invites, achievements, and updates about you.",
      confirmLabel: "Enable",
      cancelLabel: "Don't Allow",
      onConfirm: async () => {
        rememberPushPromptSeen();
        await enablePushNotifications({ fromPrompt: true });
      },
      onCancel: rememberPushPromptSeen,
    });
  }, 450);
}

function showAppConfirm({ title = "Are you sure?", message = "", confirmLabel = "Yes", cancelLabel = "Cancel", onConfirm, onCancel = null }) {
  pendingConfirmAction = onConfirm;
  pendingCancelAction = onCancel;
  els.confirmTitle.textContent = title;
  els.confirmMessage.textContent = message;
  els.confirmInput.classList.add("hidden");
  els.confirmInput.value = "";
  els.confirmChoiceList.classList.add("hidden");
  els.confirmChoiceList.innerHTML = "";
  els.confirmYesBtn.classList.remove("hidden");
  els.confirmYesBtn.textContent = confirmLabel;
  els.confirmCancelBtn.textContent = cancelLabel;
  els.confirmModal.classList.remove("hidden");
  els.confirmModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function askAppText({ title = "Add", message = "", placeholder = "", onConfirm }) {
  pendingConfirmAction = () => onConfirm(cleanText(els.confirmInput.value));
  pendingCancelAction = null;
  els.confirmTitle.textContent = title;
  els.confirmMessage.textContent = message;
  els.confirmInput.value = "";
  els.confirmInput.placeholder = placeholder;
  els.confirmInput.classList.remove("hidden");
  els.confirmChoiceList.classList.add("hidden");
  els.confirmChoiceList.innerHTML = "";
  els.confirmYesBtn.classList.remove("hidden");
  els.confirmYesBtn.textContent = "Add";
  els.confirmCancelBtn.textContent = "Cancel";
  els.confirmModal.classList.remove("hidden");
  els.confirmModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  window.setTimeout(() => els.confirmInput.focus(), 0);
}

function askAppChoice({ title = "Choose", message = "", choices = [], onChoose }) {
  pendingConfirmAction = null;
  pendingCancelAction = null;
  els.confirmTitle.textContent = title;
  els.confirmMessage.textContent = message;
  els.confirmInput.classList.add("hidden");
  els.confirmInput.value = "";
  els.confirmYesBtn.classList.add("hidden");
  els.confirmCancelBtn.textContent = "Cancel";
  els.confirmChoiceList.classList.remove("hidden");
  els.confirmChoiceList.innerHTML = choices
    .map((choice, index) => `<button class="small-button secondary-button" type="button" data-confirm-choice="${index}">${escapeHtml(choice.label)}</button>`)
    .join("");
  els.confirmChoiceList.querySelectorAll("[data-confirm-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = choices[Number(button.dataset.confirmChoice)];
      closeAppConfirm();
      if (choice) onChoose(choice.value);
    });
  });
  els.confirmModal.classList.remove("hidden");
  els.confirmModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeAppConfirm() {
  pendingConfirmAction = null;
  pendingCancelAction = null;
  els.confirmInput.classList.add("hidden");
  els.confirmChoiceList.classList.add("hidden");
  els.confirmYesBtn.classList.remove("hidden");
  els.confirmModal.classList.add("hidden");
  els.confirmModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function consumeNotificationHashTarget() {
  const target = cleanText(window.location.hash.replace("#", ""));
  if (!target) return;
  window.history.replaceState({}, document.title, window.location.pathname + window.location.search);
  openNotificationTarget(target);
}

async function consumePendingFriendInvite() {
  if (!currentUser) return;
  const params = new URLSearchParams(window.location.search);
  const friendUserId = cleanText(params.get("friend"));
  if (!friendUserId) return;
  const friendName = cleanText(params.get("name")) || "Friend";
  params.delete("friend");
  params.delete("name");
  const nextUrl = `${window.location.pathname}${params.toString() ? `?${params}` : ""}${window.location.hash}`;
  window.history.replaceState({}, document.title, nextUrl);
  await sendFriendRequestByUserId(friendUserId, friendName);
  switchView("friends");
}

function showPasswordRecoveryForm(user) {
  passwordRecoveryMode = true;
  currentUser = user || currentUser;
  els.authShell.classList.remove("hidden");
  els.appShell.classList.add("auth-locked");
  if (els.signOutBtn) els.signOutBtn.hidden = true;
  els.signInBtn.textContent = "Save New Password";
  els.signUpBtn.classList.add("hidden");
  els.googleBtn.classList.add("hidden");
  els.forgotPasswordBtn.classList.add("hidden");
  els.authEmail.closest("label").classList.add("hidden");
  els.authPassword.value = "";
  els.authPassword.placeholder = "New password";
    showAuthMessage("Enter your new password, then save it.");
  els.authPassword.autocomplete = "new-password";
}

function restoreAuthButtons() {
  passwordRecoveryMode = false;
  els.signInBtn.textContent = "Sign In";
  els.signUpBtn.classList.remove("hidden");
  els.googleBtn.classList.remove("hidden");
  els.forgotPasswordBtn.classList.remove("hidden");
  els.authEmail.closest("label").classList.remove("hidden");
  els.authPassword.placeholder = "Password";
  els.authPassword.autocomplete = "current-password";
}

function profileStorageKey(user = currentUser) {
  return user?.id || user?.email?.toLowerCase() || "";
}

function normalizePlayerCode(code) {
  const value = cleanText(code).toUpperCase().replace(/[^A-Z0-9]/g, "");
  const body = value.startsWith("SINK") ? value.slice(4) : value;
  return body ? `SINK-${body.slice(0, 4)}` : "";
}

function generatePlayerCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i += 1) suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `SINK-${suffix}`;
}

function ensureMyPlayerCode() {
  state.myProfile ||= {};
  const normalized = normalizePlayerCode(state.myProfile.playerCode);
  if (!normalized) {
    state.myProfile.playerCode = generatePlayerCode();
    state.myProfile.updatedAt = new Date().toISOString();
  } else {
    state.myProfile.playerCode = normalized;
  }
  return state.myProfile.playerCode;
}

function applyProfileForUser(user) {
  const key = profileStorageKey(user);
  state.accountProfiles ||= {};
  state.myProfile = key ? state.accountProfiles[key] || null : null;

  const legacyProfile = state.legacyMyProfile;
  const legacyEmail = cleanText(legacyProfile?.email).toLowerCase();
  if (!state.myProfile && legacyProfile?.nickname && legacyEmail && legacyEmail === user?.email?.toLowerCase()) {
    state.myProfile = { ...legacyProfile };
    ensureMyPlayerCode();
    state.accountProfiles[key] = { ...state.myProfile };
    state.legacyMyProfile = null;
    saveState();
  }
  if (state.myProfile?.nickname && !state.myProfile.playerCode) {
    ensureMyPlayerCode();
    saveCurrentProfileForUser(user);
    saveState();
  }
}

function saveCurrentProfileForUser(user = currentUser) {
  const key = profileStorageKey(user);
  if (!key || !state.myProfile?.nickname) return;
  state.accountProfiles ||= {};
  state.accountProfiles[key] = { ...state.myProfile, email: user?.email || state.myProfile.email || "" };
}

function hydrateMyProfileFromUser(user) {
  const cloudProfile = user?.user_metadata?.sinkd_profile;
  if (!cloudProfile?.nickname) return;

  const localUpdated = Date.parse(state.myProfile?.updatedAt || "");
  const cloudUpdated = Date.parse(cloudProfile.updatedAt || "");
  const shouldUseCloud = !state.myProfile?.nickname || cloudUpdated > localUpdated;
  if (!shouldUseCloud) return;

  state.myProfile = {
    name: cleanText(cloudProfile.name || cloudProfile.nickname),
    nickname: cleanText(cloudProfile.nickname || cloudProfile.name),
    playerCode: normalizePlayerCode(cloudProfile.playerCode) || generatePlayerCode(),
    preferredPartnerUserId: cleanText(cloudProfile.preferredPartnerUserId),
    preferredPartner: cleanText(cloudProfile.preferredPartner),
    cupColor: cloudProfile.cupColor || "#d71920",
    notes: cleanText(cloudProfile.notes),
    email: user.email || cloudProfile.email || "",
    updatedAt: cloudProfile.updatedAt || new Date().toISOString(),
  };
  saveCurrentProfileForUser(user);
  saveState();
}

async function saveMyProfileToCloud() {
  if (!authClient || !currentUser || !state.myProfile?.nickname) return;
  ensureMyPlayerCode();
  const { error } = await authClient.auth.updateUser({
    data: {
      sinkd_profile: state.myProfile,
    },
  });
  if (error) console.warn(error);
  await savePlayerProfileLookup();
}

async function savePlayerProfileLookup() {
  if (!authClient || !currentUser || !state.myProfile?.nickname) return;
  ensureMyPlayerCode();
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const { error } = await authClient.from("player_profiles").upsert({
      user_id: currentUser.id,
      player_code: state.myProfile.playerCode,
      nickname: myProfileNickname(),
      cup_color: state.myProfile.cupColor || "#d71920",
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id" });
    if (!error) {
      lastPlayerProfileLookupSyncKey = `${currentUser.id}:${state.myProfile.playerCode}:${myProfileNickname()}:${state.myProfile.cupColor || ""}`;
      return;
    }
    if (error.code !== "23505") {
      console.warn(error);
      return;
    }
    state.myProfile.playerCode = generatePlayerCode();
    saveCurrentProfileForUser();
    saveState();
  }
}

async function findPlayerByCode(code) {
  if (!authClient) return null;
  const playerCode = normalizePlayerCode(code);
  if (!/^SINK-[A-Z0-9]{4}$/.test(playerCode)) {
    showAppConfirm({
      title: "Player code needed",
      message: "Enter a player code like SINK-1234.",
      confirmLabel: "OK",
      cancelLabel: "Close",
      onConfirm: () => {},
    });
    return null;
  }
  const rpcResult = await authClient.rpc("find_player_by_code", { target_player_code: playerCode });
  if (!rpcResult.error && rpcResult.data?.length) return rpcResult.data[0];
  if (rpcResult.error && rpcResult.error.code !== "42883") console.warn(rpcResult.error);
  const { data, error } = await authClient
    .from("player_profiles")
    .select("user_id, player_code, nickname, cup_color")
    .eq("player_code", playerCode)
    .limit(1);
  if (error) {
    const missingLookup =
      error.code === "42P01" ||
      /player_profiles|relation .* does not exist/i.test(error.message || "");
    showAppConfirm({
      title: missingLookup ? "Player codes need setup" : "Could not search player code",
      message: missingLookup
        ? "Run the latest Supabase SQL once, then have each player open My Profile so Sinkd can sync their code."
        : error.message,
      confirmLabel: "OK",
      cancelLabel: "Close",
      onConfirm: () => {},
    });
    return null;
  }
  const player = data?.[0];
  if (!player) {
    showAppConfirm({
      title: "No player found",
      message: "That code is not synced yet. Have them open Sinkd, go to My Profile once, then try again.",
      confirmLabel: "OK",
      cancelLabel: "Close",
      onConfirm: () => {},
    });
  }
  return player || null;
}

async function signInWithEmail() {
  if (authBusy) return;
  await ensureAuthClient();
  if (!authClient) {
    showAuthMessage("Login is not connected. Refresh and try again.");
    return;
  }
  if (passwordRecoveryMode) {
    await completePasswordReset();
    return;
  }

  const email = cleanText(els.authEmail.value);
  const password = els.authPassword.value;
  if (!email || !password) {
    showAuthMessage("Enter your email and password.");
    return;
  }

  setAuthBusy(true, "Signing in...");
  const { data, error } = await authClient.auth.signInWithPassword({ email, password });
  setAuthBusy(false);
  if (error) {
    showAuthMessage(authFriendlyError(error.message));
    return;
  }
  if (data.session?.user) setAuthView(data.session.user);
  else showAuthMessage("Signed in. Loading your account...");
}

async function completePasswordReset() {
  if (authBusy) return;
  await ensureAuthClient();
  if (!authClient) {
    showAuthMessage("Login is not connected. Refresh and try again.");
    return;
  }
  const password = els.authPassword.value;
  if (!password || password.length < 6) {
    showAuthMessage("Enter a new password with at least 6 characters.");
    return;
  }

  setAuthBusy(true, "Saving new password...");
  const { error } = await authClient.auth.updateUser({ password });
  setAuthBusy(false);
  if (error) {
    showAuthMessage(authFriendlyError(error.message));
    return;
  }

  restoreAuthButtons();
  showAuthMessage("Password updated. You can sign in now.");
  await authClient.auth.signOut();
  setAuthView(null);
}

async function signUpWithEmail() {
  if (authBusy) return;
  await ensureAuthClient();
  if (!authClient) {
    showAuthMessage("Login is not connected. Refresh and try again.");
    return;
  }
  const email = cleanText(els.authEmail.value);
  const password = els.authPassword.value;
  if (!email || !password) {
    showAuthMessage("Enter an email and password to create an account.");
    return;
  }

  if (password.length < 6) {
    showAuthMessage("Use a password with at least 6 characters.");
    return;
  }

  setAuthBusy(true, "Creating account...");
  const { data, error } = await authClient.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: authRedirectUrl(),
    },
  });
  setAuthBusy(false);
  if (error) {
    showAuthMessage(authFriendlyError(error.message));
    return;
  }
  if (data.session?.user) {
    setAuthView(data.session.user);
    showAuthMessage("");
    return;
  }
  showAuthMessage("Account created. If Supabase asks for email confirmation, open that email, then come back and sign in.");
}

async function sendPasswordReset() {
  if (authBusy) return;
  await ensureAuthClient();
  if (!authClient) {
    showAuthMessage("Login is not connected. Refresh and try again.");
    return;
  }
  const email = cleanText(els.authEmail.value);
  if (!email) {
    showAuthMessage("Enter your email first.");
    els.authEmail.focus();
    return;
  }

  setAuthBusy(true, "Sending reset email...");
  const options = window.location.protocol === "file:" ? {} : { redirectTo: authRedirectUrl() };
  const { error } = await authClient.auth.resetPasswordForEmail(email, options);
  setAuthBusy(false);
  showAuthMessage(error ? authFriendlyError(error.message) : "Password reset email sent. Check your inbox.");
}

async function signInWithGoogle() {
  if (authBusy) return;
  await ensureAuthClient();
  if (!authClient) {
    showAuthMessage("Google login is not connected. Refresh and try again.");
    return;
  }
  setAuthBusy(true, "Opening Google...");
  const { error } = await authClient.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: authRedirectUrl(),
      queryParams: {
        prompt: "select_account",
      },
    },
  });
  if (error) {
    setAuthBusy(false);
    showAuthMessage(authFriendlyError(error.message));
    return;
  }
  window.setTimeout(() => {
    if (!authBusy) return;
    setAuthBusy(false);
    showAuthMessage("If Google did not open, try again or create an account with email and password.");
  }, 5000);
}

async function signOut() {
  await authClient.auth.signOut();
  setAuthView(null);
}

async function deleteAccount() {
  if (!authClient || !currentUser) {
    showAuthMessage("Sign in before deleting your account.");
    return;
  }
  if (authBusy) return;

  if (els.deleteAccountBtn) els.deleteAccountBtn.disabled = true;
  setAuthBusy(true, "Deleting account...");
  try {
    const { error } = await authClient.functions.invoke("delete-account");
    if (error) {
      showAuthMessage("");
      alert(await deleteAccountErrorMessage(error));
      return;
    }

    const user = currentUser;
    localStorage.removeItem(introStorageKey(user));
    await authClient.auth.signOut().catch(() => {});
    setAuthView(null);
    showAuthMessage("Account deleted.");
  } finally {
    if (els.deleteAccountBtn) els.deleteAccountBtn.disabled = false;
    setAuthBusy(false);
  }
}

async function deleteAccountErrorMessage(error) {
  const notDeployed = "Account deletion needs the secure delete-account function added in Supabase first.";
  try {
    const response = error?.context;
    const status = Number(response?.status) || 0;
    if (response && typeof response.clone === "function") {
      const body = await response.clone().json();
      const message = cleanText(body?.error || body?.message || "");
      if (message) return message;
    }
    if (status === 404) return notDeployed;
  } catch {
    // The function can fail before it returns JSON, usually because it is not deployed yet.
  }
  if (/not found|404/i.test(String(error?.message || ""))) return notDeployed;
  return "Could not delete the account. Try again.";
}

function authRedirectUrl() {
  if (window.location.origin && window.location.origin !== "null") {
    return `${window.location.origin}${window.location.pathname}`;
  }
  return window.location.href.split(/[?#]/)[0];
}

function showAuthMessage(message) {
  els.authMessage.textContent = message;
}

function setAuthBusy(isBusy, message = "") {
  authBusy = isBusy;
  [els.signInBtn, els.signUpBtn, els.googleBtn, els.forgotPasswordBtn].forEach((button) => {
    if (button) button.disabled = isBusy;
  });
  els.authEmail.disabled = isBusy && !passwordRecoveryMode;
  els.authPassword.disabled = isBusy;
  if (message) showAuthMessage(message);
}

function authFriendlyError(message = "") {
  const text = String(message || "");
  if (/invalid login credentials/i.test(text)) return "Email or password is wrong. Try again or reset your password.";
  if (/email not confirmed/i.test(text)) return "Confirm your email first, then sign in.";
  if (/user already registered|already registered/i.test(text)) return "That email already has an account. Use Sign In or Forgot password.";
  if (/password should be at least/i.test(text)) return "Use a password with at least 6 characters.";
  if (/provider.*disabled|unsupported provider|google/i.test(text)) return "Google sign-in could not finish. Try again and choose the right Google account, or use email and password.";
  if (/signup.*disabled|signups.*disabled/i.test(text)) return "New account creation is paused in Supabase. Signups need to be turned back on.";
  return text || "Something went wrong. Try again.";
}

function bindEvents() {
  els.closeIntroBtn.addEventListener("click", closeIntro);
  els.introModal.addEventListener("click", (event) => {
    if (event.target === els.introModal) event.stopPropagation();
  });
  els.confirmYesBtn.addEventListener("click", async () => {
    const action = pendingConfirmAction;
    closeAppConfirm();
    if (action) await action();
  });
  els.confirmCancelBtn.addEventListener("click", async () => {
    const action = pendingCancelAction;
    closeAppConfirm();
    if (action) await action();
  });
  els.confirmModal.addEventListener("click", (event) => {
    if (event.target === els.confirmModal) {
      const action = pendingCancelAction;
      closeAppConfirm();
      if (action) action();
    }
  });
  els.localGamePointBtn?.addEventListener("click", () => openGamePointModal("local"));
  els.leagueGamePointBtn?.addEventListener("click", () => openGamePointModal("league"));
  els.decreaseGamePointBtn?.addEventListener("click", () => adjustGamePointDraft(-1));
  els.increaseGamePointBtn?.addEventListener("click", () => adjustGamePointDraft(1));
  els.saveGamePointBtn?.addEventListener("click", saveGamePointDraft);
  els.gamePointModal?.addEventListener("click", (event) => {
    if (event.target === els.gamePointModal) closeGamePointModal();
  });
  els.signInBtn.addEventListener("click", signInWithEmail);
  els.signUpBtn.addEventListener("click", signUpWithEmail);
  els.forgotPasswordBtn.addEventListener("click", sendPasswordReset);
  els.googleBtn.addEventListener("click", signInWithGoogle);
  els.signOutBtn?.addEventListener("click", signOut);
  els.settingsSignOutBtn?.addEventListener("click", signOut);
  els.authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    signInWithEmail();
  });

  els.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.view) switchView(tab.dataset.view);
    });
  });
  els.openBigGameBtn.addEventListener("click", openBigGamePage);
  els.backToRegularBtn.addEventListener("click", () => switchView("regular"));

  els.regularForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await runSubmitConfirmation(els.regularForm, () => {
      const game = readRegularGameForm(new FormData(els.regularForm));
      if (rejectDuplicatePlayers(game.teams.flatMap((team) => team.players))) return false;
      if (rejectUndecidedGame(game)) return false;
      rememberPlayers(game.teams.flatMap((team) => team.players));
      state.regularGames.unshift(game);
      saveState();
      els.regularForm.reset();
      resetCounters(els.regularForm);
      buildRegularPlayerCards();
      buildBigGamePlayerCards();
      render();
    }, { success: "Logged", restoreText: "Quick Log" });
  });

  els.bigGameForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await runSubmitConfirmation(els.bigGameForm, () => {
      const game = readBigGameForm(new FormData(els.bigGameForm));
      if (rejectDuplicatePlayers(game.teams.flatMap((team) => team.players))) return false;
      if (rejectUndecidedGame(game)) return false;
      rememberPlayers(game.teams.flatMap((team) => team.players));
      state.bigGames.unshift(game);
      saveState();
      els.bigGameForm.reset();
      resetCounters(els.bigGameForm);
      buildRegularPlayerCards();
      buildBigGamePlayerCards();
      render();
    }, { success: "Logged", restoreText: "Log Big Game" });
  });

  els.profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = event.submitter || els.profileForm.querySelector('button[type="submit"]');
    const submitLabel = submitButton?.textContent || "Save My Profile";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Saving...";
    }
    const form = new FormData(els.profileForm);
    const nickname = cleanText(form.get("nickname"));
    if (!nickname) {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = submitLabel;
      }
      return;
    }
    const previousProfile = state.myProfile ? { ...state.myProfile } : null;
    const previousNickname = myProfileNickname();
    const aliases = mergePlayerNames([...(previousProfile?.aliases || []), previousNickname].filter((name) => profileKey(name) !== profileKey(nickname)));
    if (previousNickname && profileKey(previousNickname) !== profileKey(nickname)) {
      migrateLocalPlayerName(previousNickname, nickname);
    }
    const requestedPartnerUserId = cleanText(form.get("preferredPartnerUserId"));
    const preferredPartner = preferredPartnerCandidates().find((member) => member.user_id === requestedPartnerUserId) || null;

    state.myProfile = {
      name: nickname,
      nickname,
      playerCode: normalizePlayerCode(previousProfile?.playerCode) || generatePlayerCode(),
      preferredPartnerUserId: preferredPartner?.user_id || "",
      preferredPartner: preferredPartner ? cleanText(preferredPartner.nickname || preferredPartner.display_name) : "",
      cupColor: form.get("cupColor") || "#d71920",
      notes: cleanText(form.get("notes")),
      aliases,
      email: currentUser?.email || previousProfile?.email || "",
      updatedAt: new Date().toISOString(),
    };
    editingMyProfile = false;
    saveState();
    try {
      await saveMyProfileToCloud();
      if (previousNickname && profileKey(previousNickname) !== profileKey(nickname)) {
        await migrateCloudPlayerName(previousNickname, nickname);
      }
      await syncMyLeagueProfile();
      buildRegularPlayerCards();
      buildBigGamePlayerCards();
      render();
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = submitLabel;
      }
    }
  });

  els.profileList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-profile]");
    if (!button) return;
    editingMyProfile = true;
    renderProfiles();
    els.profileForm.elements.nickname.focus();
  });

  els.tournamentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(els.tournamentForm);
    const teams = parseTeams(form.get("teams"));
    if (teams.length < 2) {
      alert("Add at least two teams.");
      return;
    }
    const selectedPlayers = teams.flatMap((team) => team.players);
    if (!selectedPlayersAreUnique(selectedPlayers)) {
      alert("Each player can only be selected once in the tournament.");
      return;
    }

    const tournament = createTournament(form.get("name").trim(), teams, form.get("gamesToWin"));
    rememberPlayers(teams.flatMap((team) => team.players));
    state.tournaments.unshift(tournament);
    state.activeTournamentId = tournament.id;
    els.tournamentForm.reset();
    saveState();
    buildRegularPlayerCards();
    buildBigGamePlayerCards();
    render();
  });

  els.tournamentSelect.addEventListener("change", () => {
    state.activeTournamentId = els.tournamentSelect.value;
    ensureActiveTournamentMatch(activeTournament());
    saveState();
    render();
  });

  els.bracket.addEventListener("change", (event) => {
    const select = event.target.closest("[data-tournament-match-select]");
    const tournament = activeTournament();
    if (!select || !tournament) return;
    tournament.activeMatchId = select.value;
    saveState();
    renderBracket();
  });

  els.showLeagueCreateBtn.addEventListener("click", () => {
    els.leagueForm.classList.toggle("hidden");
    toggleLeagueRulesFields(els.leagueForm);
  });
  els.leagueForm.addEventListener("change", (event) => {
    if (event.target.name === "useAppRules") toggleLeagueRulesFields(els.leagueForm);
  });
  els.leagueSearchInput?.addEventListener("input", () => {
    leagueSearchQuery = cleanText(els.leagueSearchInput.value);
    renderLeagues();
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("#showFriendsBtn")) switchView("friends");
    if (event.target.closest("#showNotificationsBtn")) {
      switchView("notifications");
      renderNotifications();
    }
    if (event.target.closest("[data-season-max-upgrade]")) openLeagueBilling("max");
    const startScheduledSeasonButton = event.target.closest("[data-start-scheduled-season]");
    if (startScheduledSeasonButton) startLeagueSeasonNow(startScheduledSeasonButton.dataset.startScheduledSeason);
    const cancelScheduledSeasonButton = event.target.closest("[data-cancel-scheduled-season]");
    if (cancelScheduledSeasonButton) {
      showAppConfirm({
        title: "Cancel scheduled season?",
        message: "Remove this season from the league schedule?",
        confirmLabel: "Cancel Season",
        onConfirm: () => cancelScheduledLeagueSeason(cancelScheduledSeasonButton.dataset.cancelScheduledSeason),
      });
    }
  });

  els.backToLeaguesFromFriendsBtn.addEventListener("click", () => switchView("profiles"));

  els.backToLeaguesFromNotificationsBtn.addEventListener("click", () => switchView("profiles"));

  els.markNotificationsReadBtn.addEventListener("click", () => markNotificationsRead());
  els.deleteAllNotificationsBtn.addEventListener("click", deleteAllNotifications);
  els.enablePushBtn?.addEventListener("click", enablePushNotifications);
  els.openRulesBtn.addEventListener("click", openRules);
  els.closeRulesBtn.addEventListener("click", closeRules);
  els.rulesModal.addEventListener("click", (event) => {
    if (event.target === els.rulesModal) closeRules();
  });
  els.openPrivacyBtn.addEventListener("click", openPrivacy);
  els.closePrivacyBtn.addEventListener("click", closePrivacy);
  els.privacyModal.addEventListener("click", (event) => {
    if (event.target === els.privacyModal) closePrivacy();
  });
  els.openFeedbackBtn.addEventListener("click", openFeedback);
  els.closeFeedbackBtn.addEventListener("click", closeFeedback);
  els.feedbackModal.addEventListener("click", (event) => {
    if (event.target === els.feedbackModal) closeFeedback();
  });
  els.feedbackForm.addEventListener("submit", submitFeedback);
  els.openAboutBtn.addEventListener("click", openAbout);
  els.closeAboutBtn.addEventListener("click", closeAbout);
  els.aboutModal.addEventListener("click", (event) => {
    if (event.target === els.aboutModal) closeAbout();
  });

  els.friendInviteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sent = await sendFriendRequest(new FormData(els.friendInviteForm));
    if (sent) flashSubmitButton(els.friendInviteForm, "Sent", 2300);
  });

  els.toggleFriendQrBtn?.addEventListener("click", () => {
    showingFriendQr = !showingFriendQr;
    renderFriendInviteTools();
  });

  els.notificationList.addEventListener("click", async (event) => {
    const friendAccept = event.target.closest("[data-friend-accept]");
    const friendDeny = event.target.closest("[data-friend-deny]");
    const accept = event.target.closest("[data-league-invite-accept]");
    const deny = event.target.closest("[data-league-invite-deny]");
    const notificationTarget = event.target.closest("[data-notification-target]");
    if (friendAccept) await dismissNotificationAction(friendAccept, () => updateFriendRequestStatus(friendAccept.dataset.friendAccept, "accepted"));
    if (friendDeny) await dismissNotificationAction(friendDeny, () => updateFriendRequestStatus(friendDeny.dataset.friendDeny, "denied"));
    if (accept) await dismissNotificationAction(accept, () => acceptLeagueInvite(accept.dataset.leagueInviteAccept));
    if (deny) {
      showAppConfirm({
        title: "Deny invite?",
        message: "This removes the league invite from your inbox.",
        onConfirm: () => dismissNotificationAction(deny, () => denyLeagueInvite(deny.dataset.leagueInviteDeny)),
      });
    }
    if (notificationTarget) openNotificationTarget(notificationTarget.dataset.notificationTarget);
  });

  els.friendsList.addEventListener("click", async (event) => {
    const inviteToLeague = event.target.closest("[data-invite-friend-league]");
    const seeProfile = event.target.closest("[data-friend-profile]");
    const unfriend = event.target.closest("[data-unfriend]");
    const confirmUnfriend = event.target.closest("[data-unfriend-confirm]");
    const cancelUnfriend = event.target.closest("[data-unfriend-cancel]");
    const card = event.target.closest("[data-friend-card]");
    if (inviteToLeague) {
      await inviteFriendToLeague(inviteToLeague.dataset.inviteFriendLeague);
      return;
    }
    if (seeProfile) {
      await openFriendProfile(seeProfile.dataset.friendProfile);
      return;
    }
    if (confirmUnfriend) {
      await unfriendRequest(confirmUnfriend.dataset.unfriendConfirm);
      return;
    }
    if (cancelUnfriend) {
      confirmingUnfriendRequestId = "";
      renderFriends();
      return;
    }
    if (unfriend) {
      confirmingUnfriendRequestId = unfriend.dataset.unfriend;
      selectedFriendRequestId = unfriend.dataset.unfriend;
      renderFriends();
      return;
    }
    if (!card) return;
    selectedFriendRequestId = selectedFriendRequestId === card.dataset.friendCard ? "" : card.dataset.friendCard;
    confirmingUnfriendRequestId = "";
    renderFriends();
  });

  els.leagueForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await createCloudLeague(new FormData(els.leagueForm));
  });
  els.leagueTabInviteForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await invitePlayerFromLeagueTab(new FormData(els.leagueTabInviteForm));
  });

  els.leagueList.addEventListener("click", (event) => {
    const join = event.target.closest("[data-join-league]");
    const request = event.target.closest("[data-request-league]");
    if (join) {
      joinOpenLeague(join.dataset.joinLeague);
      return;
    }
    if (request) {
      requestInviteOnlyLeague(request.dataset.requestLeague);
      return;
    }
    const button = event.target.closest("[data-open-league]");
    if (!button) return;
    openLeagueDetails(button.dataset.openLeague);
  });

  els.backToLeaguesBtn.addEventListener("click", () => {
    activeLeagueId = "";
    switchView("leagues");
  });

  els.backToLeagueGamesBtn.addEventListener("click", backToLeagueGames);
  els.openPastSeasonsBtn?.addEventListener("click", openPastSeasons);
  els.closePastSeasonsBtn?.addEventListener("click", closePastSeasons);
  els.pastSeasonsModal?.addEventListener("click", (event) => {
    if (event.target === els.pastSeasonsModal) closePastSeasons();
  });
  els.startLeagueSeasonBtn?.addEventListener("click", () => startLeagueSeasonNow());
  els.endLeagueSeasonBtn?.addEventListener("click", () => {
    const season = activeLeagueSeason();
    if (!season) return;
    const unfinishedCount = unfinishedLeagueTournamentsForSeason(season.id).length;
    showAppConfirm({
      title: "End season?",
      message: unfinishedCount
        ? `This season has ${unfinishedCount} unfinished tournament${unfinishedCount === 1 ? "" : "s"}. Completed games will remain saved. End and archive the season anyway?`
        : "End the active season and archive it? Season stats will be preserved in Past Seasons.",
      onConfirm: endActiveLeagueSeason,
    });
  });
  els.leagueSeasonScheduleForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await scheduleLeagueSeason(new FormData(els.leagueSeasonScheduleForm));
  });
  els.leagueScheduleForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await scheduleLeagueMatchOrTournament(new FormData(els.leagueScheduleForm));
  });
  els.cancelLeagueScheduleEditBtn?.addEventListener("click", resetLeagueScheduleEventForm);
  els.leagueScheduledList?.addEventListener("click", (event) => {
    const editEvent = event.target.closest("[data-edit-scheduled-event]");
    const cancelEvent = event.target.closest("[data-cancel-scheduled-event]");
    if (editEvent) editScheduledLeagueEvent(editEvent.dataset.editScheduledEvent);
    if (cancelEvent) {
      showAppConfirm({
        title: "Cancel scheduled event?",
        message: "Remove this event from the league schedule?",
        confirmLabel: "Yes",
        cancelLabel: "No",
        onConfirm: () => cancelScheduledLeagueEvent(cancelEvent.dataset.cancelScheduledEvent),
      });
    }
  });
  els.pastSeasonsList?.addEventListener("click", (event) => {
    const deleteSeason = event.target.closest("[data-delete-archived-season]");
    if (!deleteSeason) return;
    showAppConfirm({
      title: "Delete archived season?",
      message: "Delete this season archive? Its games and lifetime stats will remain saved.",
      confirmLabel: "Yes",
      cancelLabel: "No",
      onConfirm: () => deleteArchivedLeagueSeason(deleteSeason.dataset.deleteArchivedSeason),
    });
  });

  els.leagueDetailTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      leagueDetailTab = tab.dataset.leagueDetailTab;
      if (leagueDetailTab === "chat") rememberLeagueChatSeen();
      renderLeagueDetails();
      scrollAppToTop();
    });
  });

  els.leagueGameForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await runSubmitConfirmation(
      els.leagueGameForm,
      () => logCloudLeagueGame(new FormData(els.leagueGameForm)),
      { success: "Logged", restoreText: "Log League Game" },
    );
  });

  els.leagueQuickRematchBtn.addEventListener("click", loadLeagueQuickRematch);

  els.cancelLeagueGameEditBtn.addEventListener("click", () => {
    resetLeagueGameForm();
  });

  els.leagueGameHistory.addEventListener("click", (event) => {
    const gameCardButton = event.target.closest("[data-view-league-game]");
    if (!gameCardButton) return;
    openLeagueGameDetail(gameCardButton.dataset.viewLeagueGame);
  });

  els.leagueTournamentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await createCloudLeagueTournament(new FormData(els.leagueTournamentForm));
  });
  els.addLeagueTournamentTeamBtn?.addEventListener("click", () => addLeagueTournamentTeamRow());
  els.leagueTournamentTeamBuilder?.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove-league-tournament-team]");
    if (!remove) return;
    remove.closest(".league-tournament-team-row")?.remove();
    renumberLeagueTournamentTeams();
  });

  els.leagueTournamentSelect.addEventListener("change", async () => {
    activeLeagueTournamentId = els.leagueTournamentSelect.value;
    renderLeagueTournaments();
  });

  els.leagueTournamentBracket.addEventListener("change", async (event) => {
    const select = event.target.closest("[data-league-tournament-match-select]");
    const tournament = activeLeagueTournament();
    if (!select || !tournament) return;
    tournament.activeMatchId = select.value;
    await saveCloudLeagueTournament(tournament);
    renderLeagueTournaments();
  });

  els.leagueTournamentBracket.addEventListener("submit", async (event) => {
    const form = event.target.closest(".league-tournament-match-form");
    if (!form) return;
    event.preventDefault();
    await runSubmitConfirmation(
      form,
      () => logLeagueTournamentMatch(form.dataset.tournamentId, form.dataset.matchId, new FormData(form)),
      { success: "Logged", restoreText: "Log Tournament Game" },
    );
  });

  els.deleteLeagueTournamentBtn.addEventListener("click", async () => {
    const tournament = activeLeagueTournament();
    if (!tournament || !canManageActiveLeague()) return;
    showAppConfirm({
      title: "Delete tournament?",
      message: `Delete ${tournament.name}? This removes the bracket and logged matches.`,
      onConfirm: () => deleteCloudLeagueTournament(tournament.id),
    });
  });

  els.leagueGameDetail.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-detail-delete-league-game]");
    if (deleteButton) {
      showAppConfirm({
        title: "Delete league game?",
        message: "This removes the game from league history and updates league stats.",
        confirmLabel: "Delete",
        onConfirm: () => deleteCloudLeagueGame(deleteButton.dataset.detailDeleteLeagueGame),
      });
      return;
    }

    const editButton = event.target.closest("[data-detail-edit-league-game]");
    if (!editButton) return;
    backToLeagueGames("games");
    startLeagueGameEdit(editButton.dataset.detailEditLeagueGame);
  });

  els.leagueCompareForm.addEventListener("change", () => {
    const stats = computeLeagueStats();
    const players = leagueMembers()
      .map((member) => ({ ...member, stats: statsForLeagueMember(stats.players, member) }))
      .sort((a, b) => b.stats.wins - a.stats.wins || winPercent(b.stats) - winPercent(a.stats) || b.stats.sinks - a.stats.sinks);
    renderLeagueCompare(players);
  });

  els.leagueChatForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = cleanText(new FormData(els.leagueChatForm).get("message"));
    if (!message) return;
    await createLeagueChatMessage(activeLeagueId, message, "user");
    els.leagueChatForm.reset();
    await loadLeagueData();
  });
  els.clearLeagueChatBtn?.addEventListener("click", () => {
    const count = clearableLeagueChatMessages().length;
    if (!count) {
      showAppConfirm({
        title: "Chat is clean",
        message: "There are no old chat messages to clear.",
        confirmLabel: "OK",
        cancelLabel: "Close",
      });
      return;
    }
    showAppConfirm({
      title: "Clear chat?",
      message: `This will clear ${count} old chat ${count === 1 ? "message" : "messages"} but keep pinned chats, recent polls/events, and join request updates.`,
      confirmLabel: "Clear",
      cancelLabel: "Cancel",
      onConfirm: clearLeagueChat,
    });
  });
  els.createLeaguePollBtn?.addEventListener("click", openLeaguePollModal);
  els.closeLeaguePollBtn?.addEventListener("click", closeLeaguePollModal);
  els.addPollAnswerBtn?.addEventListener("click", revealNextPollAnswer);
  els.leaguePollModal?.addEventListener("click", (event) => {
    if (event.target === els.leaguePollModal) closeLeaguePollModal();
  });
  els.leaguePollForm?.addEventListener("submit", submitLeaguePoll);

  els.leagueChatList.addEventListener("click", async (event) => {
    const approve = event.target.closest("[data-league-request-approve]");
    const denyRequest = event.target.closest("[data-league-request-deny]");
    const pinChat = event.target.closest("[data-pin-chat]");
    const deleteChat = event.target.closest("[data-delete-chat]");
    const pollVote = event.target.closest("[data-poll-vote]");
    if (approve) await approveLeagueJoinRequest(approve.dataset.leagueRequestApprove);
    if (denyRequest) await removeCloudLeagueMember(denyRequest.dataset.leagueRequestDeny);
    if (pinChat) await togglePinnedChatMessage(pinChat.dataset.pinChat);
    if (deleteChat) {
      showAppConfirm({
        title: "Delete chat?",
        message: "Remove this chat message?",
        confirmLabel: "Delete",
        cancelLabel: "Cancel",
        onConfirm: () => deleteLeagueChatMessage(deleteChat.dataset.deleteChat),
      });
      return;
    }
    if (pollVote) await voteOnLeaguePoll(pollVote.dataset.pollVote, Number(pollVote.dataset.pollOption));
  });
  els.pinnedChatBox?.addEventListener("click", async (event) => {
    const pinChat = event.target.closest("[data-pin-chat]");
    if (pinChat) await togglePinnedChatMessage(pinChat.dataset.pinChat);
  });
  els.leagueChatList.addEventListener("pointerdown", (event) => {
    const row = event.target.closest("[data-chat-row]");
    const message = row ? leagueChatMessages().find((item) => item.id === row.dataset.chatRow) : null;
    if (!row || event.target.closest("button") || (!canUseLeagueMaxTools() && !canDeleteLeagueChatMessage(message))) return;
    window.clearTimeout(chatPinPressTimer);
    chatPinPressTimer = window.setTimeout(async () => {
      els.leagueChatList.querySelectorAll(".pin-ready").forEach((item) => item.classList.remove("pin-ready"));
      row.classList.add("pin-ready");
    }, 420);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((eventName) => {
    els.leagueChatList.addEventListener(eventName, () => window.clearTimeout(chatPinPressTimer));
  });

  els.leagueSettingsForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await updateCloudLeagueSettings(new FormData(els.leagueSettingsForm));
  });
  els.leagueSettingsForm.addEventListener("input", updateLeagueSettingsSaveVisibility);
  els.leagueSettingsForm.addEventListener("change", updateLeagueSettingsSaveVisibility);
  els.leaguePlusBtn?.addEventListener("click", () => openLeagueBilling("plus"));
  els.leagueMaxBtn?.addEventListener("click", () => openLeagueBilling("max"));
  els.openLeagueRulesBtn.addEventListener("click", openLeagueRules);
  els.editLeagueRulesBtn.addEventListener("click", openLeagueRulesEditor);
  els.disableAppRulesBtn.addEventListener("click", () => {
    els.leagueRulesEditForm.elements.useAppRules.checked = false;
    toggleLeagueRulesFields(els.leagueRulesEditForm);
    els.leagueRulesEditForm.elements.rules.focus();
  });
  els.backToLeagueSettingsBtn.addEventListener("click", () => {
    leagueDetailTab = "settings";
    renderLeagueDetails();
  });
  els.leagueRulesEditForm.addEventListener("change", (event) => {
    if (event.target.name === "useAppRules") toggleLeagueRulesFields(els.leagueRulesEditForm);
    if (event.target.name === "sinkAutoWin" && event.target.checked) {
      els.leagueRulesEditForm.elements.scoreEnabled_sinks.checked = true;
    }
    if (event.target.name === "fifaMultiplier" && event.target.checked) {
      els.leagueRulesEditForm.elements.scoreEnabled_fifas.checked = true;
    }
  });
  els.leagueRulesEditForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await updateCloudLeagueRules(new FormData(els.leagueRulesEditForm));
  });
  els.closeLeagueRulesBtn.addEventListener("click", closeLeagueRules);
  els.leagueRulesModal.addEventListener("click", (event) => {
    if (event.target === els.leagueRulesModal) closeLeagueRules();
  });

  els.leaveLeagueBtn.addEventListener("click", async () => {
    const league = activeLeague();
    if (!league || !myLeagueMember()) return;
    if (isActiveLeagueOwner()) {
      alert(`${displayRole("owner")}s need to transfer the league or delete it.`);
      return;
    }
    confirmingLeaveLeague = true;
    renderLeagueSettings();
  });

  els.confirmLeaveLeagueBtn.addEventListener("click", async () => {
    await leaveCloudLeague();
  });

  els.cancelLeaveLeagueBtn.addEventListener("click", () => {
    confirmingLeaveLeague = false;
    renderLeagueSettings();
  });

  els.deleteLeagueBtn.addEventListener("click", async () => {
    const league = activeLeague();
    if (!league || !isActiveLeagueOwner()) return;
    showAppConfirm({
      title: "Delete league?",
      message: `Delete ${league.name}? This removes its games, roster, and rankings for everyone.`,
      onConfirm: deleteCloudLeague,
    });
  });

  els.transferOwnershipBtn?.addEventListener("click", () => {
    if (!isActiveLeagueOwner()) return;
    showingTransferOwnership = true;
    renderLeagueSettings();
    window.requestAnimationFrame(() => els.transferOwnershipSelect?.focus());
  });
  els.cancelTransferOwnershipBtn?.addEventListener("click", () => {
    showingTransferOwnership = false;
    renderLeagueSettings();
  });
  els.confirmTransferOwnershipBtn?.addEventListener("click", () => {
    if (!isActiveLeagueOwner()) return;
    const memberId = els.transferOwnershipSelect?.value;
    if (!memberId) return;
    showAppConfirm({
      title: "Transfer ownership?",
      message: "Transfer league ownership to this member?",
      onConfirm: () => transferCloudLeagueOwnership(memberId),
    });
  });
  els.saveCustomBadgesBtn?.addEventListener("click", saveCustomLeagueBadges);
  els.customBadgeList?.addEventListener("click", async (event) => {
    const deleteButton = event.target.closest("[data-delete-custom-badge]");
    if (deleteButton) await deleteCustomLeagueBadge(deleteButton.dataset.deleteCustomBadge);
  });
  els.customBadgeTiersSelect?.addEventListener("change", renderCustomBadgeThresholdInputs);
  els.postLeagueEventBtn?.addEventListener("click", postLeagueEvent);

  els.leagueInviteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await addCloudLeagueMember(new FormData(els.leagueInviteForm));
  });

  els.copyLeagueInviteBtn?.addEventListener("click", async () => {
    await copyLeagueInviteLink();
  });

  els.toggleLeagueQrBtn?.addEventListener("click", () => {
    showingLeagueQr = !showingLeagueQr;
    renderLeagueInviteTools();
  });

  els.leaguePlayerStats.addEventListener("click", async (event) => {
    const promote = event.target.closest("[data-roster-promote]");
    const demote = event.target.closest("[data-roster-demote]");
    const kick = event.target.closest("[data-roster-kick]");
    if (promote) {
      await promoteLeagueRosterMember(promote.dataset.rosterPromote);
      return;
    }
    if (demote) {
      await demoteLeagueRosterMember(demote.dataset.rosterDemote);
      return;
    }
    if (kick) {
      showAppConfirm({
        title: "Kick member?",
        message: "Remove this member from the league?",
        onConfirm: () => removeCloudLeagueMember(kick.dataset.rosterKick),
      });
      return;
    }
    const seeProfile = event.target.closest("[data-roster-profile]");
    if (seeProfile) {
      openRosterProfile(seeProfile.dataset.rosterProfile);
      return;
    }
    const addFriend = event.target.closest("[data-add-friend]");
    if (addFriend) {
      await addLeagueMemberAsFriend(addFriend.dataset.addFriend);
      return;
    }
    const achievementsButton = event.target.closest("[data-roster-achievements]");
    if (achievementsButton) {
      selectedLeagueAchievementsMemberId =
        selectedLeagueAchievementsMemberId === achievementsButton.dataset.rosterAchievements ? "" : achievementsButton.dataset.rosterAchievements;
      renderLeagueStats();
      return;
    }
    const rosterCard = event.target.closest("[data-roster-member]");
    if (!rosterCard) return;
    selectedLeagueRosterMemberId = selectedLeagueRosterMemberId === rosterCard.dataset.rosterMember ? "" : rosterCard.dataset.rosterMember;
    selectedLeagueAchievementsMemberId = "";
    renderLeagueStats();
  });

  els.leagueRosterDetail.addEventListener("click", (event) => {
    const addFriend = event.target.closest("[data-add-friend]");
    if (addFriend) {
      addLeagueMemberAsFriend(addFriend.dataset.addFriend);
      return;
    }
  });

  els.closeRosterProfileBtn?.addEventListener("click", closeRosterProfile);
  els.rosterProfileModal?.addEventListener("click", (event) => {
    if (event.target === els.rosterProfileModal) closeRosterProfile();
  });
  els.rosterProfileContent?.addEventListener("click", async (event) => {
    const addFriend = event.target.closest("[data-add-friend]");
    if (addFriend) {
      await addLeagueMemberAsFriend(addFriend.dataset.addFriend);
      renderRosterProfile();
      return;
    }
  });

  els.leagueMemberList.addEventListener("click", async (event) => {
    const promote = event.target.closest("[data-league-promote]");
    const makeRef = event.target.closest("[data-league-ref]");
    const demote = event.target.closest("[data-league-demote]");
    const remove = event.target.closest("[data-league-remove]");
    const transfer = event.target.closest("[data-league-transfer]");
    if (promote) await updateCloudLeagueMemberRole(promote.dataset.leaguePromote, "co_leader");
    if (makeRef) await updateCloudLeagueMemberRole(makeRef.dataset.leagueRef, "ref");
    if (demote) await updateCloudLeagueMemberRole(demote.dataset.leagueDemote, "member");
    if (remove) {
      showAppConfirm({
        title: "Kick member?",
        message: "Remove this member from the league?",
        onConfirm: () => removeCloudLeagueMember(remove.dataset.leagueRemove),
      });
    }
    if (transfer) {
      showAppConfirm({
        title: "Transfer ownership?",
        message: "Transfer league ownership to this co-leader?",
        onConfirm: () => transferCloudLeagueOwnership(transfer.dataset.leagueTransfer),
      });
    }
  });

  els.exportBtn.addEventListener("click", exportData);
  els.leagueExportBtn.addEventListener("click", exportLeagueStats);
  els.leagueSeasonStatsToggle?.addEventListener("change", () => {
    showLeagueSeasonStats = Boolean(els.leagueSeasonStatsToggle.checked && activeLeagueSeason());
    renderLeagueStatsTable();
  });
  els.leagueWeeklyReportBtn.addEventListener("click", exportLeagueWeeklyReport);
  els.openThemeBtn.addEventListener("click", openThemePage);
  els.backToSettingsBtn.addEventListener("click", () => switchView("settings"));
  els.themeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.appTheme = themeFromForm();
    applyTheme();
    saveThemeState();
    switchView("settings");
  });
  els.themeForm.addEventListener("click", (event) => {
    const presetButton = event.target.closest("[data-theme-preset]");
    if (presetButton) {
      state.appTheme = normalizeTheme(themePresets[Number(presetButton.dataset.themePreset)]);
      applyTheme();
      renderThemePresets();
      return;
    }
    if (!event.target.closest("[data-reset-theme]")) return;
    state.appTheme = { ...defaultTheme };
    syncThemeForm();
    applyTheme();
    saveThemeState();
  });
  els.resetBtn.addEventListener("click", () => {
    showAppConfirm({
      title: "Reset games?",
      message: "Reset games, tournaments, and stats? Saved players will stay.",
      onConfirm: resetLocalGames,
    });
  });
  els.deleteAccountBtn.addEventListener("click", () => {
    showAppConfirm({
      title: "Delete account?",
      message: "This permanently deletes your Sinkd account. If you own a league with other people, transfer ownership first. Games saved only on this device stay unless you reset them.",
      confirmLabel: "Delete",
      onConfirm: deleteAccount,
    });
  });

  els.deleteTournamentBtn.addEventListener("click", () => {
    const tournament = activeTournament();
    if (!tournament) return;
    showAppConfirm({
      title: "Delete tournament?",
      message: `Delete ${tournament.name}?`,
      onConfirm: () => {
        state.tournaments = state.tournaments.filter((item) => item.id !== tournament.id);
        state.activeTournamentId = state.tournaments[0]?.id || "";
        saveState();
        render();
      },
    });
  });

  els.quickRematchBtn.addEventListener("click", loadQuickRematch);

  els.regularGamesList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-regular]");
    if (!button) return;
    state.regularGames = state.regularGames.filter((game) => game.id !== button.dataset.deleteRegular);
    saveState();
    render();
  });

  els.bigGamesList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-big]");
    if (!button) return;
    state.bigGames = state.bigGames.filter((game) => game.id !== button.dataset.deleteBig);
    saveState();
    render();
  });

  els.settingsPlayersList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-player]");
    if (!button) return;
    const playerName = button.dataset.deletePlayer;
    if (isMyProfileName(playerName)) {
      alert("Your My Profile name stays saved. Change it from My Profile first if you want a different name.");
      return;
    }
    showAppConfirm({
      title: "Delete player?",
      message: `Delete ${playerName} from players and logged games?`,
      onConfirm: () => {
        if (!deletePlayer(playerName)) return;
        saveState();
        buildRegularPlayerCards();
        buildBigGamePlayerCards();
        buildLeagueGamePlayerCards();
        render();
      },
    });
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-counter-action]");
    if (!button) return;
    const input = button.parentElement.querySelector("input");
    const direction = button.dataset.counterAction === "plus" ? 1 : -1;
    input.value = Math.max(0, Number(input.value || 0) + direction);
    updateFormScoreFromCounters(button.closest("form"));
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-self-sink]");
    if (!button) return;
    const form = button.closest("form");
    if (!form) return;
    event.preventDefault();
    event.stopPropagation();

    const wasActive = form.selfSinkPlayer.value === button.dataset.playerNumber;
    form.querySelectorAll("[data-self-sink]").forEach((selfSinkButton) => {
      selfSinkButton.classList.remove("active");
    });
    if (wasActive) {
      form.selfSinkPlayer.value = "";
      form.selfSinkTeam.value = "";
    } else {
      button.classList.add("active");
      form.selfSinkPlayer.value = button.dataset.playerNumber;
      form.selfSinkTeam.value = button.dataset.teamIndex;
    }
    updateFormScoreFromCounters(form);
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-auto-win-sink]");
    if (!button) return;
    const form = button.closest("form");
    if (!form) return;
    event.preventDefault();
    const wasActive = button.classList.contains("active");
    form.querySelectorAll("[data-auto-win-sink]").forEach((sinkButton) => sinkButton.classList.remove("active"));
    form.querySelectorAll("[data-auto-win-sink-input]").forEach((input) => {
      input.value = 0;
    });
    if (!wasActive) {
      button.classList.add("active");
      const input = form.elements[button.dataset.autoWinSink];
      if (input) input.value = 1;
    }
    updateFormScoreFromCounters(form);
  });

  document.addEventListener("change", (event) => {
    const select = event.target.closest("[data-player-select]");
    if (!select || select.value !== "__new") return;

    askAppText({
      title: "Add player",
      message: "Enter the player name.",
      placeholder: "Player name",
      onConfirm: (playerName) => {
        if (!playerName) {
          select.value = "";
          return;
        }
        rememberPlayers([playerName]);
        saveState();
        addPlayerToSelects(playerName);
        select.value = playerName;
      },
    });
  });

  document.addEventListener("change", (event) => {
    const select = event.target.closest("[data-league-player-select], [data-league-tournament-player]");
    if (!select) return;
    delete select.dataset.preferredPartnerAutofill;
    autofillLeaguePreferredPartner(select);
  });
}

function switchView(viewName) {
  if (document.querySelector("#friendsView")?.classList.contains("active") && viewName !== "friends") {
    sentFriendLeagueInviteKeys.clear();
    sentFriendLeagueInviteTimers.forEach((timer) => window.clearTimeout(timer));
    sentFriendLeagueInviteTimers.clear();
  }
  if (viewName === "leagues") {
    const membership = myActiveLeagueMemberships()[0];
    if (membership) {
      openLeagueDetails(membership.league_id);
      return;
    }
  }
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewName));
  els.views.forEach((view) => view.classList.toggle("active", view.id === `${viewName}View`));
  if (viewName === "profiles" && shouldShowPreferredPartnerReminder()) {
    renderProfiles();
    acknowledgePreferredPartnerReminder();
    renderNotifications();
    window.setTimeout(() => {
      document.querySelectorAll(".preferred-partner-alert").forEach((alert) => alert.classList.add("hidden"));
    }, 2400);
  }
  scrollAppToTop();
}

function openThemePage() {
  syncThemeForm();
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === "settings"));
  els.views.forEach((view) => view.classList.toggle("active", view.id === "themeView"));
  scrollAppToTop();
}

function openBigGamePage() {
  buildBigGamePlayerCards();
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === "regular"));
  els.views.forEach((view) => view.classList.toggle("active", view.id === "bigView"));
  scrollAppToTop();
}

function openLeagueDetails(leagueId) {
  activeLeagueId = leagueId;
  showLeagueSeasonStats = false;
  showingTransferOwnership = false;
  selectedLeagueRosterMemberId = "";
  selectedLeagueAchievementsMemberId = "";
  activeLeagueGameDetailId = "";
  leagueDetailTab = "games";
  buildLeagueGamePlayerCards();
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === "leagues"));
  els.views.forEach((view) => view.classList.toggle("active", view.id === "leagueDetailsView"));
  renderLeagueDetails();
  scrollAppToTop();
}

function openLeagueGameDetail(gameId) {
  activeLeagueGameDetailId = gameId;
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === "leagues"));
  els.views.forEach((view) => view.classList.toggle("active", view.id === "leagueGameDetailView"));
  renderLeagueGameDetail();
  scrollAppToTop();
}

function backToLeagueGames(targetTab = "past") {
  leagueDetailTab = typeof targetTab === "string" ? targetTab : "past";
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === "leagues"));
  els.views.forEach((view) => view.classList.toggle("active", view.id === "leagueDetailsView"));
  renderLeagueDetails();
  scrollAppToTop();
}

function scrollAppToTop() {
  window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
}

function loadQuickRematch() {
  const lastGame = state.regularGames[0];
  if (!lastGame) return;

  rememberPlayers(lastGame.teams.flatMap((team) => team.players));
  buildRegularPlayerCards();
  els.regularForm.reset();
  resetCounters(els.regularForm);
  els.regularForm.teamAScore.value = 0;
  els.regularForm.teamBScore.value = 0;
  [...lastGame.teams[0].players, ...lastGame.teams[1].players].forEach((player, index) => {
    const select = els.regularForm.elements[`player${index + 1}_name`];
    if (select) select.value = player;
  });
}

function loadLeagueQuickRematch() {
  const lastGame = leagueGames()[0];
  if (!lastGame) return;

  resetLeagueGameForm();
  els.leagueGameForm.teamAScore.value = 0;
  els.leagueGameForm.teamBScore.value = 0;
  [...lastGame.teams[0].players, ...lastGame.teams[1].players].forEach((player, index) => {
    const select = els.leagueGameForm.elements[`leaguePlayer${index + 1}_name`];
    if (select) select.value = player;
  });
}

function buildStatInputs(container, prefix) {
  container.innerHTML = statFields
    .map(
      ([key, label]) => `
        <label>
          ${label}
          <input name="${prefix}_${key}" type="number" min="0" value="0" required />
        </label>
      `,
    )
    .join("");
}

function buildRegularPlayerCards() {
  const draft = captureFormDraft(els.regularForm);
  const teams = [
    ["Team 1", [1, 2]],
    ["Team 2", [3, 4]],
  ];

  els.regularPlayerGrid.innerHTML = teams
    .map(
      ([teamName, playerNumbers]) => `
        <section class="regular-team-group">
          <h3>${teamName}</h3>
          ${playerNumbers.map((number, index) => playerStatCard(number, `Player ${index + 1}`)).join("")}
        </section>
      `,
    )
    .join("");
  restoreFormDraft(els.regularForm, draft);
}

function buildBigGamePlayerCards() {
  const draft = captureFormDraft(els.bigGameForm);
  const teams = [
    ["Team 1", [1, 2]],
    ["Team 2", [3, 4]],
  ];

  els.bigGamePlayerGrid.innerHTML = teams
    .map(
      ([teamName, playerNumbers]) => `
        <section class="regular-team-group">
          <h3>${teamName}</h3>
          ${playerNumbers.map((number, index) => bigGamePlayerStatCard(number, `Player ${index + 1}`)).join("")}
        </section>
      `,
    )
    .join("");
  restoreFormDraft(els.bigGameForm, draft);
}

function buildLeagueGamePlayerCards() {
  const draft = captureFormDraft(els.leagueGameForm);
  const teams = [
    ["Team 1", [1, 2]],
    ["Team 2", [3, 4]],
  ];

  els.leagueGamePlayerGrid.innerHTML = teams
    .map(
      ([teamName, playerNumbers]) => `
        <section class="regular-team-group">
          <h3>${teamName}</h3>
          ${playerNumbers.map((number, index) => leagueGamePlayerStatCard(number, `Player ${index + 1}`)).join("")}
        </section>
      `,
    )
    .join("");
  restoreFormDraft(els.leagueGameForm, draft);
}

function captureFormDraft(form) {
  if (!form) return {};
  const draft = {};
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    if (!field.name) return;
    draft[field.name] = field.value;
  });
  return draft;
}

function restoreFormDraft(form, draft = {}) {
  if (!form || !Object.keys(draft).length) return;
  Object.entries(draft).forEach(([name, value]) => {
    const field = form.elements[name];
    if (!field) return;
    field.value = value;
  });
  refreshSelfSinkButtons(form);
  refreshAutoWinSinkButtons(form);
}

function refreshSelfSinkButtons(form) {
  if (!form?.selfSinkPlayer) return;
  form.querySelectorAll("[data-self-sink]").forEach((button) => {
    button.classList.toggle("active", button.dataset.playerNumber === form.selfSinkPlayer.value);
  });
}

function refreshAutoWinSinkButtons(form) {
  form?.querySelectorAll("[data-auto-win-sink]").forEach((button) => {
    button.classList.toggle("active", Number(form.elements[button.dataset.autoWinSink]?.value) > 0);
  });
}

function playerStatCard(number, label) {
  const playerPrefix = `player${number}`;
  const teamIndex = number <= 2 ? 0 : 1;
  return `
    <section class="player-stat-card">
      <label class="player-name">
        ${label}
        <select name="${playerPrefix}_name" data-player-select required>
          ${playerOptions()}
        </select>
      </label>
      <div class="counter-list">
        ${statFields.map(([key, statLabel]) => counterControl(`${playerPrefix}_${key}`, statLabel, teamIndex)).join("")}
      </div>
      <button class="self-sink-button" type="button" data-self-sink data-player-number="${number}" data-team-index="${teamIndex}">
        Self Sink
      </button>
    </section>
  `;
}

function leagueGamePlayerStatCard(number, label) {
  const playerPrefix = `leaguePlayer${number}`;
  const teamIndex = number <= 2 ? 0 : 1;
  const rules = leagueScoringRules();
  const sinkAutoWin = rules.sinkAutoWin;
  return `
    <section class="player-stat-card">
      <label class="player-name">
        ${label}
        <select name="${playerPrefix}_name" data-league-player-select required>
          ${leaguePlayerOptions()}
        </select>
      </label>
      ${sinkAutoWin ? autoWinSinkButton(`${playerPrefix}_sinks`, teamIndex) : ""}
      <div class="counter-list">
        ${leagueGameStatFields()
          .filter(([key]) => rules.scoring[key]?.enabled && (!sinkAutoWin || key !== "sinks"))
          .map(([key, statLabel]) => counterControl(`${playerPrefix}_${key}`, leagueRuleStatLabel(key, statLabel), teamIndex, rules.scoring[key]))
          .join("")}
      </div>
      <button class="self-sink-button" type="button" data-self-sink data-player-number="${number}" data-team-index="${teamIndex}">
        Self Sink
      </button>
    </section>
  `;
}

function bigGamePlayerStatCard(number, label) {
  const playerPrefix = `bigPlayer${number}`;
  const teamIndex = number <= 2 ? 0 : 1;
  return `
    <section class="player-stat-card">
      <label class="player-name">
        ${label}
        <select name="${playerPrefix}_name" data-player-select required>
          ${playerOptions()}
        </select>
      </label>
      <div class="counter-list">
        ${bigGameCounterFields.map(([key, statLabel]) => counterControl(`${playerPrefix}_${key}`, statLabel, teamIndex)).join("")}
      </div>
      <button class="self-sink-button" type="button" data-self-sink data-player-number="${number}" data-team-index="${teamIndex}">
        Self Sink
      </button>
    </section>
  `;
}

function playerOptions() {
  const players = knownPlayers();
  return `
    <option value="">Select player</option>
    ${players.map((player) => `<option value="${escapeHtml(player)}">${escapeHtml(player)}</option>`).join("")}
    <option value="__new">Add new player...</option>
  `;
}

function leaguePlayerOptions() {
  const league = activeLeague();
  const members = league ? leagueMembers(league.id) : [];
  return `
    <option value="">Select player</option>
    ${members.map((member) => `<option value="${escapeHtml(member.display_name)}">${escapeHtml(member.display_name)}</option>`).join("")}
  `;
}

function leagueExamplePlayerNames(leagueId = activeLeagueId) {
  const realNames = leagueMembers(leagueId)
    .map((member) => cleanText(member.nickname || member.display_name))
    .filter(Boolean);
  const names = [...realNames];
  genericLeagueExampleNames.forEach((name) => {
    if (names.length < 8 && !names.some((existing) => existing.toLowerCase() === name.toLowerCase())) names.push(name);
  });
  return names.slice(0, 8);
}

function leagueTournamentExampleText(leagueId = activeLeagueId) {
  const names = leagueExamplePlayerNames(leagueId);
  return genericLeagueTeamNames
    .map((teamName, index) => `${teamName}: ${names[index * 2]} / ${names[index * 2 + 1]}`)
    .join("\n");
}

function knownPlayers() {
  return collectLocalPlayerNames();
}

function collectLocalPlayerNames(extraNames = []) {
  const names = [];
  addNames(names, loadSavedPlayerRoster().filter((player) => !isOtherAccountProfileName(player)));
  addNames(names, state.players.filter((player) => !isOtherAccountProfileName(player)));
  addNames(names, extraNames);
  document.querySelectorAll("[data-player-select]").forEach((select) => {
    if (select.value && select.value !== "__new") names.push(select.value);
  });
  state.regularGames.forEach((game) => addGamePlayerNames(names, game));
  state.bigGames.forEach((game) => addGamePlayerNames(names, game));
  state.tournaments.forEach((tournament) => {
    tournament.teams.forEach((team) => addNames(names, team.players));
    tournament.rounds.forEach((round) => {
      round.matches.forEach((match) => {
        if (match.teamA) addNames(names, match.teamA.players);
        if (match.teamB) addNames(names, match.teamB.players);
        if (match.winner) addNames(names, match.winner.players);
        matchLoggedGames(match).forEach((game) => addGamePlayerNames(names, game));
      });
    });
  });

  const gameNames = mergePlayerNames(names);
  if (!gameNames.some((player) => isMyProfileName(player))) {
    const nickname = myProfileNickname();
    if (nickname) gameNames.unshift(nickname);
  }
  return mergePlayerNames(gameNames);
}

function collectAllPlayerNames(extraNames = []) {
  return collectLocalPlayerNames(extraNames);
}

function addGamePlayerNames(names, game) {
  game.teams.forEach((team) => {
    addNames(names, team.players);
    if (team.playerStats) addNames(names, Object.keys(team.playerStats));
  });
}

function addNames(names, incomingNames = []) {
  incomingNames.forEach((name) => names.push(name));
}

function rememberPlayers(players) {
  state.players = mergePlayerNames([...collectLocalPlayerNames(), ...players]);
  localStorage.setItem(playerRosterKey, JSON.stringify(state.players));
}

function upsertPlayerProfile(playerName, updates = {}) {
  const cleanName = cleanText(playerName);
  if (!cleanName) return;
  const key = profileKey(cleanName);
  state.playerProfiles ||= {};
  state.playerProfiles[key] = {
    name: cleanName,
    nickname: "",
    notes: "",
    ...(state.playerProfiles[key] || {}),
    ...updates,
    name: cleanName,
  };
}

function profileKey(playerName) {
  return cleanText(playerName).toLowerCase();
}

function profileNameAliases(profile = state.myProfile) {
  return mergePlayerNames([profile?.nickname, profile?.name, ...(profile?.aliases || [])].filter(Boolean));
}

function migrateLocalPlayerName(oldName, newName) {
  const oldKey = profileKey(oldName);
  const cleanNew = cleanText(newName);
  if (!oldKey || !cleanNew || oldKey === profileKey(cleanNew)) return;
  [...state.regularGames, ...state.bigGames, ...state.tournaments.flatMap((tournament) => tournament.rounds.flatMap((round) => round.matches.flatMap(matchLoggedGames)))].forEach((game) => {
    renamePlayerInGame(game, oldName, cleanNew);
  });
  state.players = mergePlayerNames([...state.players.filter((player) => profileKey(player) !== oldKey), cleanNew]);
}

function renamePlayerInGame(game, oldName, newName) {
  const oldKey = profileKey(oldName);
  if (!game?.teams?.length || !oldKey) return false;
  let changed = false;
  game.teams.forEach((team) => {
    team.players = (team.players || []).map((player) => {
      if (profileKey(player) !== oldKey) return player;
      changed = true;
      return newName;
    });
    if (team.playerStats) {
      Object.keys(team.playerStats).forEach((player) => {
        if (profileKey(player) !== oldKey) return;
        team.playerStats[newName] = mergeSingleGameStats(team.playerStats[newName], team.playerStats[player]);
        delete team.playerStats[player];
        changed = true;
      });
    }
    team.name = (team.players || []).join(" / ") || team.name;
  });
  if (game.playerStats) {
    Object.keys(game.playerStats).forEach((player) => {
      if (profileKey(player) !== oldKey) return;
      game.playerStats[newName] = mergeSingleGameStats(game.playerStats[newName], game.playerStats[player]);
      delete game.playerStats[player];
      changed = true;
    });
  }
  if (profileKey(game.selfSinkPlayer) === oldKey) {
    game.selfSinkPlayer = newName;
    changed = true;
  }
  return changed;
}

function mergeSingleGameStats(existing = {}, incoming = {}) {
  const merged = { ...(existing || {}) };
  leagueAggregateStatFields.forEach(([key]) => {
    merged[key] = (Number(merged[key]) || 0) + (Number(incoming[key]) || 0);
  });
  return merged;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function mergePlayerNames(players) {
  const unique = new Map();
  players.map(cleanText).filter(Boolean).forEach((name) => {
    const key = name.toLowerCase();
    if (!unique.has(key)) unique.set(key, name);
  });
  return [...unique.values()].sort((a, b) => a.localeCompare(b));
}

function currentRegularPlayerSelections() {
  return [1, 2, 3, 4]
    .map((number) => cleanText(els.regularForm.elements[`player${number}_name`]?.value))
    .filter(Boolean);
}

function restoreRegularPlayerSelections(players) {
  players.forEach((player, index) => {
    const select = els.regularForm.elements[`player${index + 1}_name`];
    if (select) select.value = player;
  });
}

function addPlayerToSelects(playerName) {
  document.querySelectorAll("[data-player-select]").forEach((select) => {
    const hasOption = [...select.options].some((option) => option.value.toLowerCase() === playerName.toLowerCase());
    if (hasOption) return;

    const option = document.createElement("option");
    option.value = playerName;
    option.textContent = playerName;
    select.insertBefore(option, select.querySelector('option[value="__new"]'));
  });
}

function deletePlayer(playerName) {
  const target = playerName.toLowerCase();
  if (isMyProfileName(playerName)) return false;
  state.players = state.players.filter((player) => player.toLowerCase() !== target);
  if (state.playerProfiles) delete state.playerProfiles[target];
  state.regularGames = state.regularGames
    .map((game) => removePlayerFromGame(game, target))
    .filter(gameHasPlayers);
  state.bigGames = state.bigGames
    .map((game) => removePlayerFromGame(game, target))
    .filter(gameHasPlayers);
  state.tournaments.forEach((tournament) => {
    tournament.teams.forEach((team) => removePlayerFromTeam(team, target));
    tournament.teams = tournament.teams.filter((team) => team.players.length);
    tournament.rounds.forEach((round) => {
      round.matches.forEach((match) => {
        if (match.teamA) removePlayerFromTeam(match.teamA, target);
        if (match.teamB) removePlayerFromTeam(match.teamB, target);
        if (match.winner) removePlayerFromTeam(match.winner, target);
        match.games = matchLoggedGames(match)
          .map((game) => {
            removePlayerFromGame(game, target);
            return game;
          })
          .filter(gameHasPlayers);
        match.game = match.games.at(-1) || null;
        if (!match.game) match.winner = null;
      });
    });
  });
  localStorage.setItem(playerRosterKey, JSON.stringify(state.players));
  removePlayerFromSelects(target);
  return true;
}

function isMyProfileName(playerName) {
  const nickname = myProfileNickname();
  return !!nickname && nickname.toLowerCase() === cleanText(playerName).toLowerCase();
}

function isOtherAccountProfileName(playerName) {
  const target = cleanText(playerName).toLowerCase();
  if (!target || isMyProfileName(target)) return false;
  const profiles = Object.values(state.accountProfiles || {});
  if (state.legacyMyProfile) profiles.push(state.legacyMyProfile);
  return profiles.some((profile) =>
    [profile?.nickname, profile?.name]
      .map((name) => cleanText(name).toLowerCase())
      .filter(Boolean)
      .includes(target),
  );
}

function myProfileNickname() {
  return cleanText(state.myProfile?.nickname || state.myProfile?.name);
}

function removePlayerFromSelects(target) {
  document.querySelectorAll("[data-player-select]").forEach((select) => {
    [...select.options].forEach((option) => {
      if (option.value.toLowerCase() === target) option.remove();
    });
    if (select.value.toLowerCase() === target) select.value = "";
  });
}

function removePlayerFromGame(game, target) {
  game.teams.forEach((team) => removePlayerFromTeam(team, target));
  if (game.selfSinkPlayer?.toLowerCase() === target) {
    game.selfSinkPlayer = "";
    game.selfSinkTeam = null;
  }
  return game;
}

function removePlayerFromTeam(team, target) {
  team.players = team.players.filter((player) => player.toLowerCase() !== target);
  if (team.playerStats) {
    Object.keys(team.playerStats).forEach((player) => {
      if (player.toLowerCase() === target) delete team.playerStats[player];
    });
  }
  team.name = team.players.join(" / ") || team.name;
  team.stats = team.playerStats ? sumStats(Object.values(team.playerStats)) : team.stats;
}

function gameHasPlayers(game) {
  return game.teams.every((team) => team.players.length > 0);
}

function counterControl(name, label, teamIndex = "", scoringRule = null) {
  const statKey = name.split("_").pop();
  const scorePoints = scoringRule?.points ?? scoringPointValues[statKey] ?? 0;
  const teamAttribute = teamIndex === "" ? "" : ` data-team-index="${teamIndex}"`;
  const safeLabel = escapeHtml(label);
  return `
    <div class="counter-row"${teamAttribute} data-score-stat="${statKey}" data-score-points="${scorePoints}">
      <span class="counter-label">${safeLabel}</span>
      <div class="counter-control">
        <button type="button" data-counter-action="minus" aria-label="Decrease ${safeLabel}">-</button>
        <input name="${name}" type="number" min="0" value="0" readonly />
        <button type="button" data-counter-action="plus" aria-label="Increase ${safeLabel}">+</button>
      </div>
    </div>
  `;
}

function staticPlayerStatCard(playerName, prefix) {
  const teamIndex = prefix.startsWith("teamB") ? 1 : 0;
  return `
    <section class="player-stat-card compact-player-card">
      <strong>${escapeHtml(playerName)}</strong>
      <div class="counter-list">
        ${statFields.map(([key, statLabel]) => counterControl(`${prefix}_${key}`, statLabel, teamIndex)).join("")}
      </div>
    </section>
  `;
}

function staticBigPlayerStatCard(playerName, prefix, playerNumber, teamIndex, sinkAutoWin = false, leagueMode = false) {
  const rules = leagueMode ? leagueScoringRules() : { scoring: normalizeLeagueScoringConfig() };
  const counterFields = leagueMode ? leagueGameStatFields() : bigGameCounterFields;
  return `
    <section class="player-stat-card compact-player-card">
      <strong>${escapeHtml(playerName)}</strong>
      ${sinkAutoWin ? autoWinSinkButton(`${prefix}_sinks`, teamIndex) : ""}
      <div class="counter-list">
        ${counterFields
          .filter(([key]) => (!leagueMode || rules.scoring[key]?.enabled) && (!sinkAutoWin || key !== "sinks"))
          .map(([key, statLabel]) => counterControl(`${prefix}_${key}`, leagueMode ? leagueRuleStatLabel(key, statLabel) : statLabel, teamIndex, rules.scoring[key]))
          .join("")}
      </div>
      <button class="self-sink-button" type="button" data-self-sink data-player-number="${playerNumber}" data-team-index="${teamIndex}">
        Self Sink
      </button>
    </section>
  `;
}

function autoWinSinkButton(inputName, teamIndex) {
  return `
    <button class="auto-win-sink-button" type="button" data-auto-win-sink="${inputName}" data-team-index="${teamIndex}">
      Sink
    </button>
    <input name="${inputName}" type="hidden" value="0" data-auto-win-sink-input />
  `;
}

function resetCounters(form) {
  form.querySelectorAll(".counter-control input").forEach((input) => {
    input.value = 0;
  });
  form.querySelectorAll("[data-self-sink]").forEach((button) => {
    button.classList.remove("active");
  });
  form.querySelectorAll("[data-auto-win-sink]").forEach((button) => {
    button.classList.remove("active");
  });
  form.querySelectorAll("[data-auto-win-sink-input]").forEach((input) => {
    input.value = 0;
  });
  if (form.selfSinkPlayer) form.selfSinkPlayer.value = "";
  if (form.selfSinkTeam) form.selfSinkTeam.value = "";
  updateFormScoreFromCounters(form);
}

function updateFormScoreFromCounters(form) {
  if (!form?.teamAScore || !form?.teamBScore) return;
  const scores = [0, 0];
  const statTotals = [{}, {}];
  const leagueRules = leagueScoringRulesForForm(form);
  form.querySelectorAll(".counter-row[data-score-points]").forEach((row) => {
    const teamIndex = Number(row.dataset.teamIndex);
    const points = Number(row.dataset.scorePoints) || 0;
    const input = row.querySelector("input");
    if (!Number.isInteger(teamIndex) || teamIndex < 0 || teamIndex > 1 || !points || !input) return;
    const count = Number(input.value) || 0;
    const statKey = row.dataset.scoreStat;
    statTotals[teamIndex][statKey] = (statTotals[teamIndex][statKey] || 0) + count;
    scores[teamIndex] += count * points;
  });
  form.querySelectorAll("[data-auto-win-sink-input]").forEach((input) => {
    const button = form.querySelector(`[data-auto-win-sink="${input.name}"]`);
    const teamIndex = Number(button?.dataset.teamIndex);
    const count = Number(input.value) || 0;
    if (!Number.isInteger(teamIndex) || teamIndex < 0 || teamIndex > 1) return;
    statTotals[teamIndex].sinks = (statTotals[teamIndex].sinks || 0) + count;
    scores[teamIndex] += count * (leagueRules.scoring.sinks?.points ?? scoringPointValues.sinks);
  });
  if (leagueRules.fifaMultiplier) {
    scores.forEach((score, teamIndex) => {
      const fifas = statTotals[teamIndex].fifas || 0;
      const fifaPoints = leagueRules.scoring.fifas?.points ?? scoringPointValues.fifas;
      scores[teamIndex] = score - fifas * fifaPoints + multiplyingScore(fifas, fifaPoints);
    });
  }
  if (leagueRules.sinkAutoWin) {
    const sinkTeams = statTotals.map((stats) => (stats.sinks || 0) > 0);
    if (sinkTeams[0] !== sinkTeams[1]) scores[sinkTeams[0] ? 0 : 1] = Math.max(scores[sinkTeams[0] ? 0 : 1], activeLeagueGamePoint());
  }
  form.teamAScore.value = scores[0];
  form.teamBScore.value = scores[1];
}

function multiplyingScore(count, basePoints = 1) {
  const safeCount = Math.max(0, Number(count) || 0);
  const ladderCount = Math.min(safeCount, 3);
  const cappedExtra = Math.max(0, safeCount - 3) * 3;
  return ((ladderCount * (ladderCount + 1)) / 2 + cappedExtra) * Math.max(0, Number(basePoints) || 0);
}

function normalizeLeagueScoringConfig(rawConfig = {}) {
  const config = rawConfig && typeof rawConfig === "object" && !Array.isArray(rawConfig) ? rawConfig : {};
  const baseConfig = Object.fromEntries(
    leagueScoringSettingFields.map(([key]) => {
      const saved = config[key] && typeof config[key] === "object" ? config[key] : {};
      const requestedPoints = Number(saved.points);
      const points = Number.isFinite(requestedPoints)
        ? Math.max(0, Math.min(20, Math.round(requestedPoints)))
        : scoringPointValues[key];
      return [key, { enabled: saved.enabled !== false, points }];
    }),
  );
  leagueCustomStatKeys.forEach((key) => {
    const saved = config[key] && typeof config[key] === "object" ? config[key] : {};
    const label = cleanText(saved.label).slice(0, 24);
    const requestedPoints = Number(saved.points);
    baseConfig[key] = {
      label,
      enabled: Boolean(label) && saved.enabled !== false,
      points: Number.isFinite(requestedPoints) ? Math.max(0, Math.min(20, Math.round(requestedPoints))) : 1,
    };
  });
  return baseConfig;
}

function leagueCustomStatFields(league = activeLeague()) {
  const scoring = normalizeLeagueScoringConfig(league?.scoring_rules);
  return leagueCustomStatKeys
    .filter((key) => scoring[key].label)
    .map((key) => [key, scoring[key].label]);
}

function leagueGameStatFields(league = activeLeague()) {
  const leagueId = league?.id || activeLeagueId;
  return [...leaguePlayerStatFields, ...(leagueHasMax(leagueId) ? leagueCustomStatFields(league) : [])];
}

function leagueGameDetailStatFields(league = activeLeague()) {
  return [
    ...leaguePlayerStatFields.map(([key, label]) => [key, label.replace("Field Goal", "FG")]),
    ...leagueCustomStatFields(league),
    ["selfSinks", "Self Sinks"],
  ];
}

function leagueScoringRules() {
  const league = activeLeague();
  return {
    sinkAutoWin: Boolean(league?.sink_auto_win),
    fifaMultiplier: Boolean(league?.fifa_multiplier),
    scoring: normalizeLeagueScoringConfig(league?.scoring_rules),
  };
}

function leagueScoringRulesForForm(form) {
  const isLeagueForm = form === els.leagueGameForm || form?.matches?.(".league-tournament-match-form");
  return isLeagueForm
    ? leagueScoringRules()
    : { sinkAutoWin: false, fifaMultiplier: false, scoring: normalizeLeagueScoringConfig() };
}

function leagueRuleStatLabel(key, label) {
  const rules = leagueScoringRules();
  if (key === "sinks" && rules.sinkAutoWin) return "Sinks (Auto Win)";
  if (key === "fifas" && rules.fifaMultiplier) return "Laddering FIFAs";
  return label;
}

function leagueScoringNoteLabels() {
  const rules = leagueScoringRules();
  const scoringLabels = [...leagueScoringSettingFields, ...leagueCustomStatFields()]
    .filter(([key]) => rules.scoring[key]?.enabled)
    .map(([key, label]) => `${label}: ${rules.scoring[key].points}`);
  return [
    rules.sinkAutoWin ? "Sink: Auto Win" : "",
    rules.fifaMultiplier ? "Laddering FIFAs: On" : "",
    ...scoringLabels,
  ].filter(Boolean);
}

function decideWinnerIndex({ teamAScore, teamBScore, selfSinkTeam = null, sinkAutoWin = false, teamASinks = 0, teamBSinks = 0 } = {}) {
  if (selfSinkTeam === 0) return 1;
  if (selfSinkTeam === 1) return 0;
  if (sinkAutoWin) {
    const teamAHasSink = Number(teamASinks) > 0;
    const teamBHasSink = Number(teamBSinks) > 0;
    if (teamAHasSink !== teamBHasSink) return teamAHasSink ? 0 : 1;
  }
  const scoreA = Number(teamAScore);
  const scoreB = Number(teamBScore);
  const safeA = Number.isFinite(scoreA) ? scoreA : 0;
  const safeB = Number.isFinite(scoreB) ? scoreB : 0;
  if (safeA === safeB) return null;
  return safeA > safeB ? 0 : 1;
}

function gameHasWinner(game) {
  return game?.winnerIndex === 0 || game?.winnerIndex === 1;
}

function selectedPlayersAreUnique(names) {
  const keys = names.map((name) => profileKey(name)).filter(Boolean);
  return new Set(keys).size === keys.length;
}

function rejectUndecidedGame(game) {
  if (gameHasWinner(game)) return false;
  alert("This game is tied. One team has to win before it can be saved.");
  return true;
}

function rejectDuplicatePlayers(names) {
  if (selectedPlayersAreUnique(names)) return false;
  alert("Each player can only be selected once in a game.");
  return true;
}

function readRegularGameForm(form) {
  const selfSinkTeam = form.get("selfSinkTeam") === "" ? null : Number(form.get("selfSinkTeam"));
  const selfSinkPlayer = form.get("selfSinkPlayer") === "" ? null : Number(form.get("selfSinkPlayer"));
  const players = [1, 2, 3, 4].map((number) => ({
    name: cleanText(form.get(`player${number}_name`)),
    stats: readPlayerStats(form, `player${number}`),
  }));

  if (selfSinkPlayer) {
    players[selfSinkPlayer - 1].stats.selfSinks = (players[selfSinkPlayer - 1].stats.selfSinks || 0) + 1;
  }

  const teamA = {
    name: players.slice(0, 2).map((player) => player.name).join(" / "),
    players: players.slice(0, 2).map((player) => player.name),
    playerStats: Object.fromEntries(players.slice(0, 2).map((player) => [player.name, player.stats])),
    score: Number(form.get("teamAScore")) || 0,
    stats: sumStats(players.slice(0, 2).map((player) => player.stats)),
  };
  const teamB = {
    name: players.slice(2, 4).map((player) => player.name).join(" / "),
    players: players.slice(2, 4).map((player) => player.name),
    playerStats: Object.fromEntries(players.slice(2, 4).map((player) => [player.name, player.stats])),
    score: Number(form.get("teamBScore")) || 0,
    stats: sumStats(players.slice(2, 4).map((player) => player.stats)),
  };

  const winnerIndex = decideWinnerIndex({ teamAScore: teamA.score, teamBScore: teamB.score, selfSinkTeam });

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source: "regular",
    tournamentId: "",
    teams: [teamA, teamB],
    winnerIndex,
    selfSinkPlayer: selfSinkPlayer ? players[selfSinkPlayer - 1]?.name : "",
    selfSinkTeam,
  };
}

function readBigGameForm(form) {
  const selfSinkTeam = form.get("selfSinkTeam") === "" ? null : Number(form.get("selfSinkTeam"));
  const selfSinkPlayer = form.get("selfSinkPlayer") === "" ? null : Number(form.get("selfSinkPlayer"));
  const players = [1, 2, 3, 4].map((number) => ({
    name: cleanText(form.get(`bigPlayer${number}_name`)),
    stats: readBigPlayerStats(form, `bigPlayer${number}`),
  }));

  if (selfSinkPlayer) {
    players[selfSinkPlayer - 1].stats.selfSinks += 1;
  }

  const teamA = {
    name: players.slice(0, 2).map((player) => player.name).join(" / "),
    players: players.slice(0, 2).map((player) => player.name),
    playerStats: Object.fromEntries(players.slice(0, 2).map((player) => [player.name, player.stats])),
    score: Number(form.get("teamAScore")) || 0,
    stats: sumStats(players.slice(0, 2).map((player) => player.stats)),
  };
  const teamB = {
    name: players.slice(2, 4).map((player) => player.name).join(" / "),
    players: players.slice(2, 4).map((player) => player.name),
    playerStats: Object.fromEntries(players.slice(2, 4).map((player) => [player.name, player.stats])),
    score: Number(form.get("teamBScore")) || 0,
    stats: sumStats(players.slice(2, 4).map((player) => player.stats)),
  };

  const winnerIndex = decideWinnerIndex({ teamAScore: teamA.score, teamBScore: teamB.score, selfSinkTeam });

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source: "big",
    tournamentId: "",
    teams: [teamA, teamB],
    winnerIndex,
    selfSinkPlayer: selfSinkPlayer ? players[selfSinkPlayer - 1]?.name : "",
    selfSinkTeam,
  };
}

function readGameForm(form, source, tournamentId = "") {
  const teamAPlayers = splitPlayers(form.get("teamAPlayers"));
  const teamBPlayers = splitPlayers(form.get("teamBPlayers"));
  const teamAPlayerStats = playerStatsFromNames(form, "teamA", teamAPlayers);
  const teamBPlayerStats = playerStatsFromNames(form, "teamB", teamBPlayers);
  const teamA = {
    name: cleanText(form.get("teamAName")) || "Team 1",
    players: teamAPlayers,
    score: Number(form.get("teamAScore")) || 0,
    playerStats: teamAPlayerStats,
    stats: sumStats(Object.values(teamAPlayerStats)),
  };
  const teamB = {
    name: cleanText(form.get("teamBName")) || "Team 2",
    players: teamBPlayers,
    score: Number(form.get("teamBScore")) || 0,
    playerStats: teamBPlayerStats,
    stats: sumStats(Object.values(teamBPlayerStats)),
  };

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source,
    tournamentId,
    teams: [teamA, teamB],
    winnerIndex: decideWinnerIndex({ teamAScore: teamA.score, teamBScore: teamB.score }),
  };
}

function readTournamentGameForm(form, match, tournamentId, leagueMode = false) {
  const selfSinkTeam = form.get("selfSinkTeam") === "" ? null : Number(form.get("selfSinkTeam"));
  const selfSinkPlayer = form.get("selfSinkPlayer") === "" ? null : Number(form.get("selfSinkPlayer"));
  const teamAPlayers = match.teamA.players.map((name, index) => ({
    name,
    stats: leagueMode ? readLeaguePlayerStats(form, `tournamentPlayer${index + 1}`) : readBigPlayerStats(form, `tournamentPlayer${index + 1}`),
  }));
  const teamBPlayers = match.teamB.players.map((name, index) => ({
    name,
    stats: leagueMode
      ? readLeaguePlayerStats(form, `tournamentPlayer${teamAPlayers.length + index + 1}`)
      : readBigPlayerStats(form, `tournamentPlayer${teamAPlayers.length + index + 1}`),
  }));
  const players = [...teamAPlayers, ...teamBPlayers];

  if (selfSinkPlayer) players[selfSinkPlayer - 1].stats.selfSinks += 1;

  const teamA = buildGameTeam(teamAPlayers, Number(form.get("teamAScore")) || 0);
  const teamB = buildGameTeam(teamBPlayers, Number(form.get("teamBScore")) || 0);
  const winnerIndex = decideWinnerIndex({ teamAScore: teamA.score, teamBScore: teamB.score, selfSinkTeam });

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source: "tournament",
    tournamentId,
    teams: [teamA, teamB],
    winnerIndex,
    selfSinkPlayer: selfSinkPlayer ? players[selfSinkPlayer - 1]?.name : "",
    selfSinkTeam,
  };
}

function readTeamStats(form, prefix) {
  const stats = Object.fromEntries(statFields.map(([key]) => [key, Number(form.get(`${prefix}_${key}`)) || 0]));
  stats.points = pointsFromStats(stats);
  return stats;
}

function readPlayerStats(form, prefix) {
  const stats = Object.fromEntries(statFields.map(([key]) => [key, Number(form.get(`${prefix}_${key}`)) || 0]));
  stats.points = pointsFromStats(stats);
  return stats;
}

function readBigPlayerStats(form, prefix) {
  const stats = Object.fromEntries(bigGameStatFields.map(([key]) => [key, Number(form.get(`${prefix}_${key}`)) || 0]));
  stats.points = pointsFromStats(stats);
  return stats;
}

function readLeaguePlayerStats(form, prefix) {
  const stats = Object.fromEntries(leagueAggregateStatFields.map(([key]) => [key, Number(form.get(`${prefix}_${key}`)) || 0]));
  stats.points = pointsFromLeagueStats(stats);
  return stats;
}

function pointsFromStats(stats) {
  return Object.entries(scoringPointValues).reduce((total, [key, points]) => total + (Number(stats[key]) || 0) * points, 0);
}

function pointsFromLeagueStats(stats) {
  const rules = leagueScoringRules();
  const points = Object.entries(rules.scoring).reduce(
    (total, [key, rule]) => total + (rule.enabled ? (Number(stats[key]) || 0) * rule.points : 0),
    0,
  );
  if (!rules.fifaMultiplier || !rules.scoring.fifas.enabled) return points;
  const fifas = Number(stats.fifas) || 0;
  const fifaPoints = rules.scoring.fifas.points;
  return points - fifas * fifaPoints + multiplyingScore(fifas, fifaPoints);
}

function playerStatsFromNames(form, teamPrefix, players) {
  return Object.fromEntries(players.map((player, index) => [player, readPlayerStats(form, `${teamPrefix}_player${index + 1}`)]));
}

function sumStats(statSets) {
  return Object.fromEntries(
    leagueAggregateStatFields.map(([key]) => [key, statSets.reduce((total, stats) => total + (stats[key] || 0), 0)]),
  );
}

function cleanText(value) {
  return String(value || "").trim();
}

function normalizedLeagueName(value) {
  return cleanText(value).replace(/\s+/g, " ").toLowerCase();
}

function leagueNameExists(name, ignoredLeagueId = "") {
  const normalizedName = normalizedLeagueName(name);
  return Boolean(normalizedName) && leagueCache.some((league) => league.id !== ignoredLeagueId && normalizedLeagueName(league.name) === normalizedName);
}

function splitPlayers(value) {
  return String(value || "")
    .split(",")
    .map((player) => player.trim())
    .filter(Boolean);
}

function parseTeams(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const [namePart, playersPart] = line.includes(":") ? line.split(":") : [`Team ${index + 1}`, line];
      return {
        id: crypto.randomUUID(),
        name: cleanText(namePart) || `Team ${index + 1}`,
        players: splitPlayers(playersPart),
      };
    })
    .filter((team) => team.players.length);
}

function resetLeagueTournamentTeamBuilder() {
  if (!els.leagueTournamentTeamBuilder) return;
  els.leagueTournamentTeamBuilder.innerHTML = "";
  addLeagueTournamentTeamRow();
  addLeagueTournamentTeamRow();
}

function ensureLeagueTournamentTeamBuilder() {
  if (!els.leagueTournamentTeamBuilder?.children.length) resetLeagueTournamentTeamBuilder();
}

function addLeagueTournamentTeamRow(team = {}) {
  if (!els.leagueTournamentTeamBuilder) return;
  const index = els.leagueTournamentTeamBuilder.children.length;
  const row = document.createElement("article");
  row.className = "league-tournament-team-row";
  row.innerHTML = `
    <div class="league-tournament-team-head">
      <strong>Team ${index + 1}</strong>
      <button class="text-button danger-text" type="button" data-remove-league-tournament-team>Remove</button>
    </div>
    <label>
      Team Name
      <input data-league-tournament-team-name maxlength="32" placeholder="Team ${index + 1}" value="${escapeHtml(team.name || "")}" />
    </label>
    <div class="league-tournament-player-picks">
      <label>Player 1 <select data-league-tournament-player>${leagueTournamentPlayerOptions(team.players?.[0])}</select></label>
      <label>Player 2 <select data-league-tournament-player>${leagueTournamentPlayerOptions(team.players?.[1])}</select></label>
    </div>
  `;
  els.leagueTournamentTeamBuilder.appendChild(row);
  renumberLeagueTournamentTeams();
}

function leagueTournamentPlayerOptions(selected = "") {
  const members = leagueMembers()
    .map((member) => member.nickname || member.display_name)
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
  return [
    '<option value="">Select player</option>',
    ...members.map((name) => `<option value="${escapeHtml(name)}" ${name === selected ? "selected" : ""}>${escapeHtml(name)}</option>`),
  ].join("");
}

function renumberLeagueTournamentTeams() {
  els.leagueTournamentTeamBuilder?.querySelectorAll(".league-tournament-team-row").forEach((row, index) => {
    row.querySelector(".league-tournament-team-head strong").textContent = `Team ${index + 1}`;
    row.querySelector("[data-league-tournament-team-name]").placeholder = `Team ${index + 1}`;
  });
}

function leagueTournamentTeamsFromBuilder() {
  return [...(els.leagueTournamentTeamBuilder?.querySelectorAll(".league-tournament-team-row") || [])]
    .map((row, index) => {
      const players = [...row.querySelectorAll("[data-league-tournament-player]")].map((select) => cleanText(select.value)).filter(Boolean);
      return {
        id: crypto.randomUUID(),
        name: cleanText(row.querySelector("[data-league-tournament-team-name]")?.value) || `Team ${index + 1}`,
        players,
      };
    })
    .filter((team) => team.players.length === 2);
}

function createTournament(name, teams, gamesToWin = 1) {
  const bracketSize = nextPowerOfTwo(teams.length);
  const entries = [...teams, ...Array(bracketSize - teams.length).fill(null)];
  const rounds = [];
  const roundCount = Math.log2(bracketSize);
  const winsByRound = normalizeWinsByRound(gamesToWin, roundCount);
  const winsRequired = winsByRound[0] || 1;

  rounds.push({
    name: roundName(0, roundCount),
    matches: pairTeams(entries).map(([teamA, teamB], index) => ({
      id: crypto.randomUUID(),
      roundIndex: 0,
      matchIndex: index,
      teamA,
      teamB,
      game: null,
      games: [],
      winner: teamB ? null : teamA,
    })),
  });

  for (let roundIndex = 1; roundIndex < roundCount; roundIndex += 1) {
    rounds.push({
      name: roundName(roundIndex, roundCount),
      matches: Array.from({ length: bracketSize / 2 ** (roundIndex + 1) }, (_, matchIndex) => ({
        id: crypto.randomUUID(),
        roundIndex,
        matchIndex,
        teamA: null,
        teamB: null,
        game: null,
        games: [],
        winner: null,
      })),
    });
  }

  const tournament = {
    id: crypto.randomUUID(),
    name: cleanText(name) || "Sinkd Tournament",
    createdAt: new Date().toISOString(),
    winsRequired,
    winsByRound,
    teams,
    rounds,
  };

  advanceByes(tournament);
  return tournament;
}

function normalizeWinsByRound(value, roundCount = 1) {
  if (typeof value === "string") {
    const parts = value
      .split(",")
      .map((part) => Math.min(7, Math.max(1, Number(part.trim()) || 1)))
      .filter(Boolean);
    return Array.from({ length: roundCount }, (_, index) => parts[index] || parts.at(-1) || 1);
  }
  if (Array.isArray(value)) {
    return Array.from({ length: roundCount }, (_, index) => Math.min(7, Math.max(1, Number(value[index] ?? value.at(-1)) || 1)));
  }
  const single = Math.min(7, Math.max(1, Number(value) || 1));
  return Array.from({ length: roundCount }, () => single);
}

function winsRequiredForMatch(tournament, match) {
  const byRound = normalizeWinsByRound(tournament?.winsByRound || tournament?.winsRequired || 1, tournament?.rounds?.length || 1);
  return byRound[match?.roundIndex || 0] || 1;
}

function pairTeams(entries) {
  const pairs = [];
  for (let index = 0; index < entries.length; index += 2) {
    pairs.push([entries[index], entries[index + 1]]);
  }
  return pairs;
}

function nextPowerOfTwo(value) {
  return 2 ** Math.ceil(Math.log2(value));
}

function roundName(roundIndex, roundCount) {
  if (roundIndex === roundCount - 1) return "Final";
  if (roundIndex === roundCount - 2) return "Semifinals";
  return `Round ${roundIndex + 1}`;
}

function activeTournament() {
  return state.tournaments.find((tournament) => tournament.id === state.activeTournamentId) || state.tournaments[0];
}

function tournamentMatches(tournament) {
  return tournament?.rounds.flatMap((round) => round.matches) || [];
}

function matchLoggedGames(match = {}) {
  return Array.isArray(match.games) && match.games.length ? match.games : match.game ? [match.game] : [];
}

function matchSeriesWins(match = {}) {
  return matchLoggedGames(match).reduce(
    (wins, game) => {
      if (game.winnerIndex === 0 || game.winnerIndex === 1) wins[game.winnerIndex] += 1;
      return wins;
    },
    [0, 0],
  );
}

function readyTournamentMatches(tournament) {
  return tournamentMatches(tournament).filter((match) => match.teamA && match.teamB);
}

function playableTournamentMatches(tournament) {
  return readyTournamentMatches(tournament).filter((match) => !match.winner);
}

function ensureActiveTournamentMatch(tournament) {
  if (!tournament) return null;
  const readyMatches = readyTournamentMatches(tournament);
  const activeMatch = readyMatches.find((match) => match.id === tournament.activeMatchId && !match.winner);
  if (activeMatch) return activeMatch;

  const nextMatch = playableTournamentMatches(tournament)[0] || readyMatches[0] || null;
  tournament.activeMatchId = nextMatch?.id || "";
  return nextMatch;
}

function selectedTournamentMatch(tournament) {
  if (!tournament) return null;
  return ensureActiveTournamentMatch(tournament);
}

function activeLeague() {
  return leagueCache.find((league) => league.id === activeLeagueId) || null;
}

function leagueMembers(leagueId = activeLeagueId) {
  return leagueMemberCache
    .filter((member) => member.league_id === leagueId && member.role !== "pending")
    .sort((a, b) => roleRank(a.role) - roleRank(b.role) || a.display_name.localeCompare(b.display_name));
}

function leagueJoinRequests(leagueId = activeLeagueId) {
  return leagueMemberCache
    .filter((member) => member.league_id === leagueId && member.role === "pending")
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

function leagueGames(leagueId = activeLeagueId) {
  return leagueGameCache
    .filter((game) => game.leagueId === leagueId || game.league_id === leagueId)
    .sort((a, b) => new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at));
}

function leagueTournaments(leagueId = activeLeagueId) {
  return leagueTournamentCache
    .filter((tournament) => tournament.leagueId === leagueId)
    .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
}

function leagueChatMessages(leagueId = activeLeagueId) {
  const member = myLeagueMember(leagueId);
  const joinedAt = member?.created_at ? new Date(member.created_at).getTime() : 0;
  return leagueChatCache
    .filter((message) => message.league_id === leagueId)
    .filter((message) => !joinedAt || new Date(message.created_at).getTime() >= joinedAt)
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

function leagueChatSeenKey(leagueId = activeLeagueId) {
  return `sinkdLeagueChatSeen:${profileStorageKey() || "guest"}:${leagueId || "none"}`;
}

function leagueChatLastSeen(leagueId = activeLeagueId) {
  try {
    return localStorage.getItem(leagueChatSeenKey(leagueId)) || "";
  } catch (error) {
    return "";
  }
}

function rememberLeagueChatSeen(leagueId = activeLeagueId) {
  if (!leagueId) return;
  const dates = [
    ...leagueChatMessages(leagueId).map((message) => message.created_at),
    ...leagueJoinRequests(leagueId).map((request) => request.created_at),
  ].filter(Boolean);
  const latest = dates.length
    ? new Date(Math.max(...dates.map((date) => new Date(date).getTime()))).toISOString()
    : new Date().toISOString();
  try {
    localStorage.setItem(leagueChatSeenKey(leagueId), latest);
  } catch (error) {
    console.warn(error);
  }
}

function leagueChatUnreadCount(leagueId = activeLeagueId) {
  if (!leagueId || !myLeagueMember(leagueId)) return 0;
  const lastSeen = leagueChatLastSeen(leagueId);
  const lastSeenTime = lastSeen ? new Date(lastSeen).getTime() : 0;
  const messageCount = leagueChatMessages(leagueId).filter((message) => {
    if (message.user_id && message.user_id === currentUser?.id) return false;
    return new Date(message.created_at).getTime() > lastSeenTime;
  }).length;
  const requestCount = canManageActiveLeague() && leagueId === activeLeagueId
    ? leagueJoinRequests(leagueId).filter((request) => new Date(request.created_at).getTime() > lastSeenTime).length
    : 0;
  return messageCount + requestCount;
}

function activeLeagueTournament() {
  const tournaments = leagueTournaments();
  if (!tournaments.length) return null;
  const tournament = tournaments.find((item) => item.id === activeLeagueTournamentId) || tournaments[0];
  activeLeagueTournamentId = tournament.id;
  return tournament;
}

function leagueTournamentGames(leagueId = activeLeagueId) {
  return leagueTournaments(leagueId)
    .flatMap((tournament) =>
      tournament.rounds.flatMap((round) =>
        round.matches
          .flatMap(matchLoggedGames)
          .map((game) => ({
            ...game,
            source: "league_tournament",
            leagueId,
            leagueTournamentId: tournament.id,
            seasonId: tournament.seasonId || null,
            season_id: tournament.seasonId || null,
          })),
      ),
    )
    .sort((a, b) => new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at));
}

function leagueStatGames(leagueId = activeLeagueId) {
  return [...leagueGames(leagueId), ...leagueTournamentGames(leagueId)].sort(
    (a, b) => new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at),
  );
}

function leagueSeasonStatGames(leagueId = activeLeagueId, seasonId = activeLeagueSeason(leagueId)?.id) {
  if (!seasonId) return [];
  return leagueStatGames(leagueId).filter((game) => (game.seasonId || game.season_id || null) === seasonId);
}

function leagueDisplayStatGames(leagueId = activeLeagueId) {
  const hasSeasonHistory = leagueSeasonCache.some((season) => season.league_id === leagueId);
  if (!leagueHasMax(leagueId) || !hasSeasonHistory) return leagueStatGames(leagueId);
  return leagueSeasonStatGames(leagueId);
}

function myLeagueMember(leagueId = activeLeagueId) {
  return leagueMemberCache.find((member) => member.league_id === leagueId && member.user_id === currentUser?.id && member.role !== "pending");
}

function myLeagueJoinRequest(leagueId) {
  return leagueMemberCache.find((member) => member.league_id === leagueId && member.user_id === currentUser?.id && member.role === "pending");
}

function myActiveLeagueMemberships() {
  return leagueMemberCache.filter((member) => member.user_id === currentUser?.id && member.role !== "pending");
}

function preferredPartnerCandidates() {
  const membership = myActiveLeagueMemberships()[0];
  if (!membership) return [];
  return leagueMembers(membership.league_id)
    .filter((member) => member.user_id && member.user_id !== currentUser?.id)
    .sort((a, b) => cleanText(a.nickname || a.display_name).localeCompare(cleanText(b.nickname || b.display_name)));
}

function preferredPartnerReminderKey(membership = myActiveLeagueMemberships()[0]) {
  const accountKey = profileStorageKey() || "guest";
  const membershipKey = membership?.id || membership?.league_id || "none";
  return `sinkdPreferredPartnerReminderSeen:${accountKey}:${membershipKey}`;
}

function shouldShowPreferredPartnerReminder() {
  const membership = myActiveLeagueMemberships()[0];
  if (!membership || selectedPreferredPartnerUserId() || !preferredPartnerCandidates().length) return false;
  try {
    return localStorage.getItem(preferredPartnerReminderKey(membership)) !== "true";
  } catch {
    return false;
  }
}

function acknowledgePreferredPartnerReminder() {
  const membership = myActiveLeagueMemberships()[0];
  if (!membership) return;
  try {
    localStorage.setItem(preferredPartnerReminderKey(membership), "true");
  } catch (error) {
    console.warn("Preferred partner reminder could not be saved.", error);
  }
}

function selectedPreferredPartnerUserId(profile = state.myProfile) {
  const membership = myActiveLeagueMemberships()[0];
  if (!membership) return "";
  const candidates = preferredPartnerCandidates();
  if (Object.prototype.hasOwnProperty.call(membership, "preferred_partner_user_id")) {
    const syncedId = cleanText(membership.preferred_partner_user_id);
    if (syncedId && candidates.some((member) => member.user_id === syncedId)) return syncedId;
  }
  const savedId = cleanText(profile?.preferredPartnerUserId);
  if (savedId && candidates.some((member) => member.user_id === savedId)) return savedId;
  const legacyName = cleanText(profile?.preferredPartner);
  if (!legacyName) return "";
  return candidates.find((member) => profileKey(member.nickname || member.display_name) === profileKey(legacyName))?.user_id || "";
}

function preferredPartnerName(userId, leagueId = myActiveLeagueMemberships()[0]?.league_id) {
  if (!userId || !leagueId) return "";
  const member = leagueMembers(leagueId).find((item) => item.user_id === userId);
  return cleanText(member?.nickname || member?.display_name);
}

function memberPreferredPartnerName(member) {
  if (!member?.league_id || !member.preferred_partner_user_id) return "";
  return preferredPartnerName(member.preferred_partner_user_id, member.league_id);
}

function autofillLeaguePreferredPartner(sourceSelect) {
  const team = sourceSelect.closest(".regular-team-group, .league-tournament-team-row");
  if (!team) return;
  const selector = sourceSelect.matches("[data-league-player-select]")
    ? "[data-league-player-select]"
    : "[data-league-tournament-player]";
  const teammateSelect = [...team.querySelectorAll(selector)].find((select) => select !== sourceSelect);
  if (!teammateSelect) return;
  if (!cleanText(sourceSelect.value)) {
    if (teammateSelect.dataset.preferredPartnerAutofill) teammateSelect.value = "";
    delete teammateSelect.dataset.preferredPartnerAutofill;
    return;
  }

  const sourceMember = leagueMemberForPlayerName(sourceSelect.value);
  const partner = sourceMember?.preferred_partner_user_id
    ? leagueMembers(sourceMember.league_id).find((member) => member.user_id === sourceMember.preferred_partner_user_id)
    : null;
  const canReplace = !teammateSelect.value || Boolean(teammateSelect.dataset.preferredPartnerAutofill);
  if (!canReplace) return;

  if (!partner) {
    if (teammateSelect.dataset.preferredPartnerAutofill) teammateSelect.value = "";
    delete teammateSelect.dataset.preferredPartnerAutofill;
    return;
  }

  const partnerNames = [partner.nickname, partner.display_name].map(profileKey).filter(Boolean);
  const partnerOption = [...teammateSelect.options].find((option) => partnerNames.includes(profileKey(option.value)));
  if (!partnerOption) return;
  const alreadySelectedElsewhere = [...(sourceSelect.form?.querySelectorAll(selector) || [])].some(
    (select) => select !== sourceSelect && select !== teammateSelect && profileKey(select.value) === profileKey(partnerOption.value),
  );
  if (alreadySelectedElsewhere) return;

  teammateSelect.value = partnerOption.value;
  teammateSelect.dataset.preferredPartnerAutofill = sourceMember.id;
}

function leagueMemberForPlayerName(playerName, leagueId = activeLeagueId) {
  const key = profileKey(playerName);
  if (!key) return null;
  return leagueMembers(leagueId).find((member) =>
    [member.nickname, member.display_name].some((name) => profileKey(name) === key),
  ) || null;
}

function blocksAnotherLeagueJoin(leagueId = "") {
  const otherLeague = myActiveLeagueMemberships().find((member) => member.league_id !== leagueId);
  if (!otherLeague) return false;
  const league = leagueCache.find((item) => item.id === otherLeague.league_id);
  showAppConfirm({
    title: "Leave your league first",
    message: `You are already in ${league?.name || "another league"}. Leave that league before joining or creating another one.`,
    confirmLabel: "OK",
    cancelLabel: "Close",
    onConfirm: () => {},
  });
  return true;
}

function canManageActiveLeague() {
  return ["owner", "co_leader"].includes(myLeagueMember()?.role);
}

function canLogActiveLeagueGames() {
  return Boolean(myLeagueMember());
}

function canEditActiveLeagueGames() {
  return ["owner", "co_leader", "ref"].includes(myLeagueMember()?.role);
}

function canInviteActiveLeague() {
  return Boolean(myLeagueMember());
}

function isActiveLeagueOwner() {
  return myLeagueMember()?.role === "owner";
}

function normalizeLeaguePlan(plan = "") {
  return plan === "max" || plan === "plus" ? plan : "free";
}

function leaguePlan(leagueId = activeLeagueId) {
  return normalizeLeaguePlan(leaguePlanCache.get(leagueId) || (leaguePlusCache.get(leagueId) ? "plus" : "free"));
}

function leaguePlanLabel(leagueId = activeLeagueId) {
  const plan = leaguePlan(leagueId);
  return plan === "max" ? "Leagues MAX" : plan === "plus" ? "League Plus" : "Free";
}

function leagueHasPlus(leagueId = activeLeagueId) {
  return ["plus", "max"].includes(leaguePlan(leagueId));
}

function leagueHasMax(leagueId = activeLeagueId) {
  return leaguePlan(leagueId) === "max";
}

function canUseLeagueMaxTools() {
  return Boolean(myLeagueMember()) && canManageActiveLeague() && leagueHasMax(activeLeagueId);
}

function leagueMemberCapacity(leagueId = activeLeagueId) {
  return leagueHasMax(leagueId) ? 100 : leagueHasPlus(leagueId) ? 24 : 8;
}

function leagueCapacityMessage(leagueId = activeLeagueId) {
  return `This league is full. ${leaguePlanLabel(leagueId)} leagues are capped at ${leagueMemberCapacity(leagueId)} members.`;
}

async function loadLeaguePlusData(leagueIds = []) {
  leaguePlusCache = new Map();
  leaguePlanCache = new Map();
  leagueSubscriptionCache = new Map();
  if (!authClient || !currentUser || !leagueIds.length) return;

  const planResults = await Promise.all(
    leagueIds.map(async (leagueId) => {
      const { data: plan, error: planError } = await authClient.rpc("league_subscription_plan", { target_league_id: leagueId });
      if (!planError) return [leagueId, normalizeLeaguePlan(plan)];
      const { data } = await authClient.rpc("has_league_plus", { target_league_id: leagueId });
      return [leagueId, data ? "plus" : "free"];
    }),
  );
  leaguePlanCache = new Map(planResults);
  leaguePlusCache = new Map(planResults.map(([leagueId, plan]) => [leagueId, plan === "plus" || plan === "max"]));

  const ownedLeagueIds = leagueCache.filter((league) => league.owner_id === currentUser.id).map((league) => league.id);
  if (!ownedLeagueIds.length) return;
  const { data, error } = await authClient.from("league_subscriptions").select("*").in("league_id", ownedLeagueIds);
  if (error) {
    console.warn(error);
    return;
  }
  leagueSubscriptionCache = new Map((data || []).map((subscription) => [subscription.league_id, subscription]));
}

function roleRank(role) {
  return role === "owner" ? 0 : role === "co_leader" ? 1 : role === "ref" ? 2 : role === "pending" ? 4 : 3;
}

function friendInviteLink() {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("friend", currentUser?.id || "");
  url.searchParams.set("name", currentPublicName());
  return url.toString();
}

function displayRole(role, leagueId = activeLeagueId) {
  return role === "co_leader" ? "Co-Leader" : role === "owner" ? (leagueHasMax(leagueId) ? "Commissioner" : "Owner") : role === "ref" ? "Ref" : role === "pending" ? "Pending" : "Member";
}

async function loadLeagueData() {
  if (!authClient || !currentUser) return;
  const { error: seasonAutomationError } = await authClient.rpc("process_due_league_seasons");
  if (seasonAutomationError && !["PGRST202", "42883"].includes(seasonAutomationError.code)) {
    console.warn("Season automation check failed", seasonAutomationError);
  }
  const email = currentUser.email || "";
  const { data: memberships, error: membershipError } = await authClient
    .from("league_members")
    .select("*")
    .or(`user_id.eq.${currentUser.id},email.eq.${email}`);

  if (membershipError) {
    console.warn(membershipError);
    return;
  }

  const acceptedMemberships = (memberships || []).filter((member) => member.user_id === currentUser.id && member.role !== "pending");
  const pendingInviteLeagueIds = (memberships || [])
    .filter((member) => !member.user_id && member.email?.toLowerCase() === email.toLowerCase())
    .map((member) => member.league_id);
  const pendingRequestLeagueIds = (memberships || [])
    .filter((member) => member.user_id === currentUser.id && member.role === "pending")
    .map((member) => member.league_id);
  const memberLeagueIds = [...new Set(acceptedMemberships.map((member) => member.league_id))];
  const { data: openLeagues, error: openLeagueError } = await authClient.from("leagues").select("*");
  if (openLeagueError) console.warn(openLeagueError);
  const openLeagueIds = (openLeagues || []).map((league) => league.id);
  const leagueIds = [...new Set([...memberLeagueIds, ...pendingInviteLeagueIds, ...pendingRequestLeagueIds, ...openLeagueIds])];
  if (!leagueIds.length) {
    leagueCache = [];
    leagueMemberCache = [];
    leagueGameCache = [];
    leagueTournamentCache = [];
    leagueChatCache = [];
    leagueSeasonCache = [];
    leaguePollVoteCache = [];
    leaguePlusCache = new Map();
    leaguePlanCache = new Map();
    leagueSubscriptionCache = new Map();
    render();
    return;
  }

  const [{ data: memberLeagues }, { data: members }, { data: games }, { data: leagueTournaments }, { data: chatMessages }, { data: pollVotes }, { data: seasons }] = await Promise.all([
    leagueIds.length ? authClient.from("leagues").select("*").in("id", leagueIds) : Promise.resolve({ data: [] }),
    memberLeagueIds.length ? authClient.from("league_members").select("*").in("league_id", memberLeagueIds) : Promise.resolve({ data: [] }),
    memberLeagueIds.length ? authClient.from("league_games").select("*").in("league_id", memberLeagueIds).order("created_at", { ascending: false }) : Promise.resolve({ data: [] }),
    memberLeagueIds.length ? authClient.from("league_tournaments").select("*").in("league_id", memberLeagueIds).order("updated_at", { ascending: false }) : Promise.resolve({ data: [] }),
    memberLeagueIds.length ? authClient.from("league_chat_messages").select("*").in("league_id", memberLeagueIds).order("created_at", { ascending: false }).limit(250) : Promise.resolve({ data: [] }),
    memberLeagueIds.length ? authClient.from("league_poll_votes").select("*").in("league_id", memberLeagueIds) : Promise.resolve({ data: [] }),
    memberLeagueIds.length ? authClient.from("league_seasons").select("*").in("league_id", memberLeagueIds).order("created_at", { ascending: false }) : Promise.resolve({ data: [] }),
  ]);

  leagueCache = [...new Map([...(openLeagues || []), ...(memberLeagues || [])].map((league) => [league.id, league])).values()];
  await loadLeaguePlusData(leagueIds);
  leagueMemberCache = [...new Map([...(members || []), ...(memberships || [])].map((member) => [member.id, member])).values()];
  await hydrateLeagueMemberPlayerCodes();
  leagueGameCache = (games || []).map(normalizeLeagueGame);
  leagueTournamentCache = (leagueTournaments || []).map(normalizeLeagueTournament);
  leagueChatCache = chatMessages || [];
  leagueSeasonCache = seasons || [];
  leaguePollVoteCache = pollVotes || [];
  if (activeLeagueId && !leagueCache.some((league) => league.id === activeLeagueId)) activeLeagueId = "";
  if (activeLeagueTournamentId && !leagueTournamentCache.some((tournament) => tournament.id === activeLeagueTournamentId)) activeLeagueTournamentId = "";
  buildLeagueGamePlayerCards();
  render();
}

async function hydrateLeagueMemberPlayerCodes() {
  const userIds = [...new Set(leagueMemberCache.map((member) => member.user_id).filter(Boolean))];
  if (!authClient || !userIds.length) return;
  const { data, error } = await authClient
    .from("player_profiles")
    .select("user_id, player_code, nickname, cup_color")
    .in("user_id", userIds);
  if (error) {
    console.warn(error);
    return;
  }
  const profilesByUserId = new Map((data || []).map((profile) => [profile.user_id, profile]));
  leagueMemberCache = leagueMemberCache.map((member) => {
    const profile = profilesByUserId.get(member.user_id);
    if (!profile) return member;
    return {
      ...member,
      player_code: normalizePlayerCode(member.player_code) || normalizePlayerCode(profile.player_code),
      nickname: member.nickname || profile.nickname,
      cup_color: member.cup_color || profile.cup_color,
    };
  });
}

function subscribeToLeagueChanges() {
  if (!authClient || leagueRealtimeChannel) return;
  leagueRealtimeChannel = authClient
    .channel("beer-die-leagues")
    .on("postgres_changes", { event: "*", schema: "public", table: "leagues" }, loadLeagueData)
    .on("postgres_changes", { event: "*", schema: "public", table: "league_members" }, loadLeagueData)
    .on("postgres_changes", { event: "*", schema: "public", table: "league_games" }, loadLeagueData)
    .on("postgres_changes", { event: "*", schema: "public", table: "league_tournaments" }, loadLeagueData)
    .on("postgres_changes", { event: "*", schema: "public", table: "league_seasons" }, loadLeagueData)
    .on("postgres_changes", { event: "*", schema: "public", table: "league_chat_messages" }, loadLeagueData)
    .on("postgres_changes", { event: "*", schema: "public", table: "league_poll_votes" }, loadLeagueData)
    .subscribe();
}

function clearLeagueCloudState() {
  if (leagueRealtimeChannel) {
    authClient.removeChannel(leagueRealtimeChannel);
    leagueRealtimeChannel = null;
  }
  activeLeagueId = "";
  leagueCache = [];
  leagueMemberCache = [];
  leagueGameCache = [];
  leagueTournamentCache = [];
  leagueChatCache = [];
  leagueSeasonCache = [];
  leaguePollVoteCache = [];
  leaguePlusCache = new Map();
  leaguePlanCache = new Map();
  leagueSubscriptionCache = new Map();
  activeLeagueTournamentId = "";
  showLeagueSeasonStats = false;
}

async function loadFriendData() {
  if (!authClient || !currentUser) return;
  const email = currentUser.email || "";
  const { data, error } = await authClient
    .from("friend_requests")
    .select("*")
    .or(`requester_id.eq.${currentUser.id},recipient_id.eq.${currentUser.id},recipient_email.eq.${email}`)
    .order("created_at", { ascending: false });
  if (error) {
    console.warn(error);
    friendRequestCache = [];
    renderFriends();
    return;
  }
  friendRequestCache = data || [];
  renderFriends();
}

function subscribeToFriendChanges() {
  if (!authClient || friendRealtimeChannel) return;
  friendRealtimeChannel = authClient
    .channel("sinkd-friends")
    .on("postgres_changes", { event: "*", schema: "public", table: "friend_requests" }, loadFriendData)
    .subscribe();
}

function clearFriendCloudState() {
  if (friendRealtimeChannel) {
    authClient.removeChannel(friendRealtimeChannel);
    friendRealtimeChannel = null;
  }
  friendRequestCache = [];
  renderFriends();
}

async function loadNotificationData() {
  if (!authClient || !currentUser) return;
  await purgeOldNotifications();
  const email = currentUser.email || "";
  const { data, error } = await authClient
    .from("notifications")
    .select("*")
    .or(`recipient_id.eq.${currentUser.id},recipient_email.eq.${email}`)
    .order("created_at", { ascending: false })
    .limit(80);
  if (error) {
    console.warn(error);
    notificationCache = [];
    renderNotifications();
    return;
  }
  const previousIds = new Set(knownNotificationIds);
  notificationCache = data || [];
  knownNotificationIds = new Set(notificationCache.map((notification) => notification.id));
  if (notificationsInitialized) {
    notificationCache
      .filter((notification) => !notification.read_at && !previousIds.has(notification.id))
      .slice(0, 3)
      .forEach(showBrowserNotification);
  }
  notificationsInitialized = true;
  renderNotifications();
}

async function purgeOldNotifications() {
  if (!authClient || !currentUser) return;
  const cutoff = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString();
  const { error } = await authClient
    .from("notifications")
    .delete()
    .lt("created_at", cutoff)
    .or(`recipient_id.eq.${currentUser.id},recipient_email.eq.${currentUser.email || ""}`);
  if (error) console.warn(error);
}

function subscribeToNotificationChanges() {
  if (!authClient || notificationRealtimeChannel) return;
  notificationRealtimeChannel = authClient
    .channel("sinkd-notifications")
    .on("postgres_changes", { event: "*", schema: "public", table: "notifications" }, loadNotificationData)
    .subscribe();
}

function clearNotificationCloudState() {
  if (notificationRealtimeChannel) {
    authClient.removeChannel(notificationRealtimeChannel);
    notificationRealtimeChannel = null;
  }
  notificationCache = [];
  knownNotificationIds = new Set();
  notificationsInitialized = false;
  renderNotifications();
}

async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    await navigator.serviceWorker.register("sw.js", { scope: "/" });
  } catch (error) {
    console.warn(error);
  }
}

async function enablePushNotifications(options = {}) {
  const fromPrompt = Boolean(options.fromPrompt);
  if (!("Notification" in window)) {
    alert("Push notifications are not available in this browser.");
    return;
  }
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    alert("Push notifications are not available in this browser. On iPhone, add Sinkd to your Home Screen first.");
    return;
  }
  if (!vapidPublicKey) {
    alert("Push notifications need VAPID keys added before closed-app alerts can work.");
    return;
  }
  if (Notification.permission === "granted" && pushNotificationsEnabled()) {
    localStorage.setItem("sinkdPushEnabled", "false");
    await removePushSubscription();
    updatePushButton();
    return;
  }
  const permission = await Notification.requestPermission();
  localStorage.setItem("sinkdPushEnabled", permission === "granted" ? "true" : "false");
  if (permission === "granted") await savePushSubscription();
  updatePushButton();
  if (permission !== "granted" && !fromPrompt) alert("Notifications were not enabled.");
}

function pushNotificationsEnabled() {
  return localStorage.getItem("sinkdPushEnabled") === "true" && (!("Notification" in window) || Notification.permission !== "denied");
}

function updatePushButton() {
  if (!els.enablePushBtn) return;
  const on = pushNotificationsEnabled() && (!("Notification" in window) || Notification.permission === "granted");
  els.enablePushBtn.textContent = on ? "Notifications On" : "Notifications Off";
}

async function ensureSavedPushSubscription() {
  if (!currentUser || !pushNotificationsEnabled()) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  if (!vapidPublicKey) return;
  await savePushSubscription();
}

async function savePushSubscription() {
  if (!authClient || !currentUser) return;
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;
  const registration = await navigator.serviceWorker.ready.catch(() => null);
  if (!registration) return;
  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });
  }
  const subscriptionJson = subscription.toJSON();
  const { error } = await authClient.from("push_subscriptions").upsert(
    {
      user_id: currentUser.id,
      email: currentUser.email || "",
      endpoint: subscription.endpoint,
      subscription: subscriptionJson,
      user_agent: navigator.userAgent,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "endpoint" },
  );
  if (error) console.warn(error);
}

async function removePushSubscription() {
  if (!authClient || !currentUser || !("serviceWorker" in navigator)) return;
  const registration = await navigator.serviceWorker.ready.catch(() => null);
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;
  await subscription.unsubscribe().catch(() => false);
  const { error } = await authClient.from("push_subscriptions").delete().eq("endpoint", subscription.endpoint).eq("user_id", currentUser.id);
  if (error) console.warn(error);
}

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = `${value}${padding}`.replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((character) => character.charCodeAt(0)));
}

function openRules() {
  els.rulesModal.classList.remove("hidden");
  els.rulesModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeRules() {
  els.rulesModal.classList.add("hidden");
  els.rulesModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function leagueScoringSummaryLines(league = activeLeague()) {
  const rules = {
    sinkAutoWin: Boolean(league?.sink_auto_win),
    fifaMultiplier: Boolean(league?.fifa_multiplier),
    scoring: normalizeLeagueScoringConfig(league?.scoring_rules),
  };
  return [...leagueScoringSettingFields, ...leagueCustomStatFields(league)].map(([key, label]) => {
    const rule = rules.scoring[key];
    if (!rule.enabled) return `${label}: Off`;
    if (key === "sinks" && rules.sinkAutoWin) return `${label}: Automatic win (${rule.points} points recorded)`;
    if (key === "fifas" && rules.fifaMultiplier) return `Laddering FIFAs: ${rule.points} point base (1x, 2x, then 3x max)`;
    return `${label}: ${rule.points} point${rule.points === 1 ? "" : "s"}`;
  });
}

function defaultLeagueRulesText(league = activeLeague()) {
  const scoringLine = `Scoring: ${leagueScoringSummaryLines(league).join(", ")}.`;
  return [
    scoringLine,
    "Self Sink is an automatic loss. Bounce-ins count as sinks.",
    "The die has to be at least 10 feet over the table.",
    "The die has to hit the line or the opponent's side.",
    "Body catches are awarded the point.",
    "FIFAs are playable off the side of the table. No knees allowed.",
    "Defensive field goals have to be blocked before they fall off the table.",
    "Defensive FIFAs do not have to hit the table, but they are allowed to.",
    "Call FIFA and hit the table: house penalty.",
    "If your toss is short and you catch it on the back of your hand, you are awarded your throw back.",
    "If the die hits the opponent's side and stays on, the thrower can guess the die number without looking. If correct, the thrower gets their toss back.",
    "If the die hits the opponent's side, stays on, and lands on 5, group penalty.",
  ].join("\n");
}

function openLeagueRules() {
  const league = activeLeague();
  if (!league) return;
  const customRules = cleanText(league.rules);
  const rulesText = customRules || defaultLeagueRulesText(league);
  const scoringRules = [
    league.sink_auto_win ? "Sinks are an automatic win." : "",
    league.fifa_multiplier ? "Laddering FIFAs are enabled." : "",
    ...leagueScoringSummaryLines(league),
  ].filter(Boolean);
  els.leagueRulesTitle.textContent = customRules ? `${league.name} Rules` : "House Rules We Play With";
  els.leagueRulesContent.innerHTML = `
    ${
      scoringRules.length
        ? `<h3>League Scoring Settings</h3><ul>${scoringRules.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`
        : ""
    }
    <h3>${customRules ? "Custom League Rules" : "Default House Rules"}</h3>
    <ul>
      ${rulesText
        .split("\n")
        .map(cleanText)
        .filter(Boolean)
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join("")}
    </ul>
  `;
  els.leagueRulesModal.classList.remove("hidden");
  els.leagueRulesModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function openLeagueRulesEditor() {
  const league = activeLeague();
  if (!league || !canManageActiveLeague()) return;
  leagueDetailTab = "rulesEdit";
  renderLeagueDetails();
  els.leagueRulesEditForm.elements.useAppRules.checked = !cleanText(league.rules);
  els.leagueRulesEditForm.elements.sinkAutoWin.checked = Boolean(league.sink_auto_win);
  els.leagueRulesEditForm.elements.fifaMultiplier.checked = Boolean(league.fifa_multiplier);
  syncLeagueScoringEditor(els.leagueRulesEditForm, league);
  els.leagueRulesEditForm.elements.rules.value = league.rules || "";
  toggleLeagueRulesFields(els.leagueRulesEditForm);
}

function syncLeagueScoringEditor(form, league = activeLeague()) {
  if (!form) return;
  const scoring = normalizeLeagueScoringConfig(league?.scoring_rules);
  leagueScoringSettingFields.forEach(([key]) => {
    const enabledField = form.elements[`scoreEnabled_${key}`];
    const pointsField = form.elements[`scorePoints_${key}`];
    if (enabledField) enabledField.checked = scoring[key].enabled;
    if (pointsField) pointsField.value = scoring[key].points;
  });
  const canEditCustomStats = isActiveLeagueOwner() && leagueHasMax(activeLeagueId);
  els.leagueCustomStatEditor?.classList.toggle("hidden", !canEditCustomStats);
  leagueCustomStatKeys.forEach((key) => {
    const nameField = form.elements[`customStatName_${key}`];
    const enabledField = form.elements[`customStatEnabled_${key}`];
    const pointsField = form.elements[`customStatPoints_${key}`];
    if (nameField) nameField.value = scoring[key].label;
    if (enabledField) enabledField.checked = scoring[key].enabled;
    if (pointsField) pointsField.value = scoring[key].points;
  });
}

function leagueScoringConfigFromForm(form) {
  const config = Object.fromEntries(
    leagueScoringSettingFields.map(([key]) => [
      key,
      {
        enabled: form.get(`scoreEnabled_${key}`) === "on",
        points: Math.max(0, Math.min(20, Math.round(Number(form.get(`scorePoints_${key}`)) || 0))),
      },
    ]),
  );
  const existing = normalizeLeagueScoringConfig(activeLeague()?.scoring_rules);
  leagueCustomStatKeys.forEach((key) => {
    if (isActiveLeagueOwner() && leagueHasMax(activeLeagueId)) {
      const label = cleanText(form.get(`customStatName_${key}`)).slice(0, 24);
      config[key] = {
        label,
        enabled: Boolean(label) && form.get(`customStatEnabled_${key}`) === "on",
        points: Math.max(0, Math.min(20, Math.round(Number(form.get(`customStatPoints_${key}`)) || 0))),
      };
    } else {
      config[key] = existing[key];
    }
  });
  if (form.get("sinkAutoWin") === "on") config.sinks.enabled = true;
  if (form.get("fifaMultiplier") === "on") config.fifas.enabled = true;
  return config;
}

function closeLeagueRules() {
  els.leagueRulesModal.classList.add("hidden");
  els.leagueRulesModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function toggleLeagueRulesFields(form) {
  if (!form?.elements?.useAppRules) return;
  const useAppRules = form.elements.useAppRules.checked;
  form.querySelector(".league-custom-rules")?.classList.toggle("hidden", useAppRules);
  if (form === els.leagueRulesEditForm && els.disableAppRulesBtn) {
    els.disableAppRulesBtn.classList.toggle("hidden", !useAppRules);
  }
}

function openPrivacy() {
  els.privacyModal.classList.remove("hidden");
  els.privacyModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePrivacy() {
  els.privacyModal.classList.add("hidden");
  els.privacyModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function openFeedback() {
  els.feedbackMessage.textContent = "";
  els.feedbackModal.classList.remove("hidden");
  els.feedbackModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeFeedback() {
  els.feedbackModal.classList.add("hidden");
  els.feedbackModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function openAbout() {
  els.aboutModal.classList.remove("hidden");
  els.aboutModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeAbout() {
  els.aboutModal.classList.add("hidden");
  els.aboutModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

async function submitFeedback(event) {
  event.preventDefault();
  if (!authClient || !currentUser) return;
  const form = new FormData(els.feedbackForm);
  const topic = cleanText(form.get("topic"));
  const message = cleanText(form.get("message"));
  const contact = cleanText(form.get("contact"));
  if (!message) {
    els.feedbackMessage.textContent = "Add a message first.";
    return;
  }
  els.feedbackMessage.textContent = "Sending...";
  const { error } = await authClient.from("feedback").insert({
    user_id: currentUser.id,
    email: currentUser.email || "",
    nickname: myProfileNickname(),
    topic,
    message,
    contact,
    page: activeViewName(),
    user_agent: navigator.userAgent,
  });
  if (error) {
    els.feedbackMessage.textContent = error.message;
    return;
  }
  els.feedbackForm.reset();
  els.feedbackMessage.textContent = "Feedback sent. Thank you.";
  window.setTimeout(closeFeedback, 900);
}

function activeViewName() {
  return document.querySelector(".view.active")?.id || "";
}

async function showBrowserNotification(notification) {
  if (document.visibilityState === "visible") {
    showNotificationToast(notification);
    return;
  }
  if (!pushNotificationsEnabled()) return;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const payload = {
    body: notification.message || "New notification",
    icon: notification.image_url || "assets/app-icon.png",
    badge: "assets/app-icon.png",
    tag: notification.id,
    data: { linkTarget: notification.link_target || "notifications" },
  };
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.ready.catch(() => null);
    if (registration) {
      registration.showNotification(notification.title || "Sinkd", payload);
      return;
    }
  }
  new Notification(notification.title || "Sinkd", payload);
}

function showNotificationToast(notification) {
  if (!els.notificationToastWrap) return;
  const toast = document.createElement("button");
  toast.className = `notification-toast notification-toast-${notification.type || "general"}`;
  toast.type = "button";
  toast.dataset.notificationTarget = notification.link_target || "notifications";
  const image = cleanText(notification.image_url);
  toast.innerHTML = `
    ${image ? `<img src="${escapeHtml(image)}" alt="" />` : '<span class="notification-toast-icon">S</span>'}
    <span><strong>${escapeHtml(notification.title || "Sinkd")}</strong><small>${escapeHtml(notification.message || "New notification")}</small></span>
  `;
  toast.addEventListener("click", () => {
    toast.remove();
    openNotificationTarget(toast.dataset.notificationTarget);
  });
  els.notificationToastWrap.appendChild(toast);
  window.setTimeout(() => toast.remove(), 6500);
}

function openNotificationTarget(target = "") {
  const normalized = cleanText(target) || "notifications";
  if (normalized === "friends") {
    switchView("friends");
    renderFriends();
    return;
  }
  if (normalized === "leagues") {
    switchView("leagues");
    renderLeagues();
    return;
  }
  if (normalized === "notifications") {
    switchView("notifications");
    renderNotifications();
  }
}

async function createNotification({ recipientId = null, recipientEmail = "", leagueId = null, type, title, message, linkTarget = "", imageUrl = "" }) {
  if (!authClient || !currentUser || (!recipientId && !recipientEmail)) return;
  const { data, error } = await authClient.from("notifications").insert({
    recipient_id: recipientId,
    recipient_email: cleanText(recipientEmail).toLowerCase(),
    league_id: leagueId,
    type,
    title,
    message,
    link_target: linkTarget,
    image_url: imageUrl,
    created_by: currentUser.id,
  }).select("*").single();
  if (error) console.warn(error);
  if (!error && data) await triggerPushNotification(data);
}

async function triggerPushNotification(notification) {
  if (!authClient || !notification?.id) return;
  const { error } = await authClient.functions.invoke("send-push", {
    body: { notificationId: notification.id },
  });
  if (error) console.warn(error);
}

async function createLeagueNotifications(leagueId, notification, options = {}) {
  const members = leagueMembers(leagueId).filter((member) => member.user_id || member.email);
  await Promise.all(
    members
      .filter((member) => !options.excludeCurrentUser || member.user_id !== currentUser?.id)
      .map((member) =>
        createNotification({
          recipientId: member.user_id || null,
          recipientEmail: member.email || "",
          leagueId,
          ...notification,
        }),
      ),
  );
}

async function createLeagueChatMessage(leagueId, message, type = "system", payload = {}) {
  if (!authClient || !currentUser || !leagueId || !cleanText(message)) return;
  const member = myLeagueMember(leagueId);
  const authorName = cleanText(member?.nickname || member?.display_name || myProfileNickname() || "A player");
  const { error } = await authClient.from("league_chat_messages").insert({
    league_id: leagueId,
    user_id: currentUser.id,
    author_name: authorName,
    type,
    message: cleanText(message),
    payload,
  });
  if (error) console.warn(error);
}

function openLeaguePollModal() {
  if (!canUseLeagueMaxTools()) return;
  resetLeaguePollForm();
  els.leaguePollModal?.classList.remove("hidden");
  els.leaguePollModal?.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeLeaguePollModal() {
  els.leaguePollModal?.classList.add("hidden");
  els.leaguePollModal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function resetLeaguePollForm() {
  els.leaguePollForm?.reset();
  els.leaguePollForm?.querySelectorAll("[data-poll-extra-option]").forEach((field) => field.classList.add("hidden"));
  if (els.addPollAnswerBtn) els.addPollAnswerBtn.classList.remove("hidden");
}

function revealNextPollAnswer() {
  const next = [...(els.leaguePollForm?.querySelectorAll("[data-poll-extra-option].hidden") || [])][0];
  if (!next) {
    els.addPollAnswerBtn?.classList.add("hidden");
    return;
  }
  next.classList.remove("hidden");
  next.querySelector("input")?.focus();
  const remaining = els.leaguePollForm?.querySelectorAll("[data-poll-extra-option].hidden").length || 0;
  els.addPollAnswerBtn?.classList.toggle("hidden", remaining === 0);
}

async function submitLeaguePoll(event) {
  event.preventDefault();
  if (!canUseLeagueMaxTools()) return;
  const form = new FormData(els.leaguePollForm);
  const question = cleanText(form.get("question"));
  const options = [1, 2, 3, 4, 5, 6].map((index) => cleanText(form.get(`option${index}`))).filter(Boolean);
  if (!question || options.length < 2) return;
  await createLeagueChatMessage(activeLeagueId, question, "poll", { question, options });
  closeLeaguePollModal();
  resetLeaguePollForm();
  await loadLeagueData();
}

async function voteOnLeaguePoll(pollId, optionIndex) {
  if (!authClient || !currentUser || !myLeagueMember() || !pollId || Number.isNaN(optionIndex)) return;
  const poll = leagueChatMessages().find((message) => message.id === pollId && message.type === "poll");
  const options = Array.isArray(poll?.payload?.options) ? poll.payload.options : [];
  if (optionIndex < 0 || optionIndex >= options.length) return;
  const { error } = await authClient.from("league_poll_votes").upsert(
    {
      league_id: activeLeagueId,
      poll_id: pollId,
      user_id: currentUser.id,
      option_index: optionIndex,
    },
    { onConflict: "poll_id,user_id" },
  );
  if (error) {
    alert(error.message);
    return;
  }
  await loadLeagueData();
}

async function togglePinnedChatMessage(messageId) {
  if (!canUseLeagueMaxTools() || !messageId) return;
  const message = leagueChatMessages().find((item) => item.id === messageId);
  if (!message) return;
  const { error } = await authClient
    .from("league_chat_messages")
    .update({ pinned: !message.pinned })
    .eq("id", messageId)
    .eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  await loadLeagueData();
}

function clearableLeagueChatMessages() {
  const cutoff = Date.now() - 48 * 60 * 60 * 1000;
  return leagueChatMessages().filter((message) => {
    if (message.pinned) return false;
    if (["poll", "event"].includes(message.type) && new Date(message.created_at).getTime() >= cutoff) return false;
    if (isProtectedLeagueChatUpdate(message)) return false;
    return true;
  });
}

function isProtectedLeagueChatUpdate(message) {
  if (message.type !== "system") return false;
  const text = `${message.message || ""} ${JSON.stringify(message.payload || {})}`.toLowerCase();
  return (
    text.includes("accepted into the league") ||
    text.includes("request approved") ||
    text.includes("request accepted") ||
    text.includes("request denied") ||
    text.includes("denied from the league")
  );
}

async function clearLeagueChat() {
  if (!canManageActiveLeague()) return;
  const ids = clearableLeagueChatMessages().map((message) => message.id).filter(Boolean);
  if (!ids.length) return;
  const { error } = await authClient.from("league_chat_messages").delete().in("id", ids).eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  leagueChatCache = leagueChatCache.filter((message) => !ids.includes(message.id));
  renderLeagueChat();
  renderLeagueChatBadge();
  await loadLeagueData();
}

function canDeleteLeagueChatMessage(message) {
  if (!message || !myLeagueMember(message.league_id)) return false;
  return message.user_id === currentUser?.id || isActiveLeagueOwner();
}

async function deleteLeagueChatMessage(messageId) {
  const message = leagueChatMessages().find((item) => item.id === messageId);
  if (!canDeleteLeagueChatMessage(message)) return;
  const { error } = await authClient.from("league_chat_messages").delete().eq("id", messageId).eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  leagueChatCache = leagueChatCache.filter((item) => item.id !== messageId);
  renderLeagueChat();
  renderLeagueChatBadge();
  await loadLeagueData();
}

async function saveCustomLeagueBadges() {
  if (!canUseLeagueMaxTools()) return;
  const league = activeLeague();
  const existing = customBadgeDefinitions(league);
  if (existing.length >= 3) {
    alert("Leagues MAX allows 3 custom badges.");
    return;
  }
  const name = cleanText(els.customBadgesForm?.querySelector('[name="badgeName"]')?.value);
  const stat = cleanText(els.customBadgesForm?.querySelector('[name="badgeStat"]')?.value);
  const tierCount = Math.max(1, Math.min(4, Number(els.customBadgeTiersSelect?.value) || 4));
  const tiers = customBadgeTierMap[tierCount] || customBadgeTierMap[4];
  const thresholds = tiers.map((tier, index) => Math.max(1, Number(els.customBadgeThresholds?.querySelector(`[name="threshold${index}"]`)?.value) || 0));
  if (!name || !customBadgeStatOptions[stat] || thresholds.some((value) => !value)) {
    alert("Add a badge name, stat, and a value for each tier.");
    return;
  }
  for (let index = 1; index < thresholds.length; index += 1) {
    if (thresholds[index] <= thresholds[index - 1]) {
      alert("Each badge tier value needs to be higher than the tier before it.");
      return;
    }
  }
  const badge = {
    id: `custom-${Date.now()}`,
    name,
    stat,
    tiers,
    thresholds,
  };
  const badges = [...existing, badge].slice(0, 3);
  const { error } = await authClient.from("leagues").update({ custom_badges: badges }).eq("id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  await createLeagueChatMessage(activeLeagueId, `Custom badge added: ${name}`, "system");
  els.customBadgesForm?.querySelectorAll("input").forEach((field) => {
    field.value = "";
  });
  if (els.customBadgeTiersSelect) els.customBadgeTiersSelect.value = "4";
  renderCustomBadgeThresholdInputs();
  await loadLeagueData();
}

function customBadgeDefinitions(league = activeLeague()) {
  return Array.isArray(league?.custom_badges)
    ? league.custom_badges
        .map((badge, index) => {
          if (typeof badge === "string") {
            return {
              id: `legacy-${index}`,
              name: badge,
              stat: "sinks",
              tiers: customBadgeTierMap[4],
              thresholds: [10, 25, 50, 100],
            };
          }
          const tierCount = Math.max(1, Math.min(4, Number(badge.tiers?.length) || Number(badge.tierCount) || 4));
          const tiers = Array.isArray(badge.tiers) && badge.tiers.length ? badge.tiers : customBadgeTierMap[tierCount] || customBadgeTierMap[4];
          return {
            id: badge.id || `custom-${index}`,
            name: cleanText(badge.name) || `Custom Badge ${index + 1}`,
            stat: customBadgeStatOptions[badge.stat] ? badge.stat : "sinks",
            tiers,
            thresholds: Array.isArray(badge.thresholds) ? badge.thresholds.map((value) => Math.max(1, Number(value) || 1)).slice(0, tiers.length) : [10, 25, 50, 100].slice(0, tiers.length),
          };
        })
        .slice(0, 3)
    : [];
}

function renderCustomBadgeThresholdInputs() {
  if (!els.customBadgeThresholds) return;
  const tierCount = Math.max(1, Math.min(4, Number(els.customBadgeTiersSelect?.value) || 4));
  const tiers = customBadgeTierMap[tierCount] || customBadgeTierMap[4];
  els.customBadgeThresholds.innerHTML = tiers
    .map(
      (tier, index) => `
        <label>${escapeHtml(tier)} Value <input name="threshold${index}" type="number" min="1" step="1" placeholder="${(index + 1) * 10}" /></label>
      `,
    )
    .join("");
}

function renderCustomBadgeBuilder() {
  const badges = customBadgeDefinitions();
  if (els.customBadgeList) {
    els.customBadgeList.innerHTML = badges.length
      ? badges
          .map(
            (badge) => `
              <article class="custom-badge-summary">
                <div>
                  <strong>${escapeHtml(badge.name)}</strong>
                  <span>${escapeHtml(customBadgeStatOptions[badge.stat])} - ${badge.tiers.length} tier${badge.tiers.length === 1 ? "" : "s"}</span>
                </div>
                <button class="text-button danger-text" type="button" data-delete-custom-badge="${escapeHtml(badge.id)}">Delete</button>
              </article>
            `,
          )
          .join("")
      : '<p class="empty">No custom badges yet.</p>';
  }
  if (els.saveCustomBadgesBtn) {
    els.saveCustomBadgesBtn.disabled = badges.length >= 3;
    els.saveCustomBadgesBtn.textContent = badges.length >= 3 ? "3 Badge Limit" : "Add Badge";
  }
  renderCustomBadgeThresholdInputs();
}

async function deleteCustomLeagueBadge(badgeId) {
  if (!canUseLeagueMaxTools() || !badgeId) return;
  const league = activeLeague();
  const badge = customBadgeDefinitions(league).find((item) => item.id === badgeId);
  if (!badge) return;
  showAppConfirm({
    title: "Delete custom badge?",
    message: `Delete ${badge.name}?`,
    onConfirm: async () => {
      const badges = customBadgeDefinitions(league).filter((item) => item.id !== badgeId);
      const { error } = await authClient.from("leagues").update({ custom_badges: badges }).eq("id", activeLeagueId);
      if (error) {
        alert(error.message);
        return;
      }
      await createLeagueChatMessage(activeLeagueId, `Custom badge deleted: ${badge.name}`, "system");
      await loadLeagueData();
    },
  });
}

async function postLeagueEvent() {
  if (!canUseLeagueMaxTools()) return;
  const title = cleanText(els.leagueEventForm?.querySelector('[name="title"]')?.value);
  const date = cleanText(els.leagueEventForm?.querySelector('[name="date"]')?.value);
  const details = cleanText(els.leagueEventForm?.querySelector('[name="details"]')?.value);
  if (!title || !date) return;
  const scheduledDate = new Date(date);
  if (Number.isNaN(scheduledDate.getTime())) return;
  const scheduledAt = scheduledDate.toISOString();
  const eventPayload = { title, date: scheduledAt, details };
  await createLeagueChatMessage(
    activeLeagueId,
    `Event scheduled: ${title} - ${formatScheduledDateTime(scheduledAt)}${details ? `: ${details}` : ""}`,
    "event",
    eventPayload,
  );
  els.leagueEventForm?.querySelectorAll("input, textarea").forEach((field) => {
    field.value = "";
  });
  await loadLeagueData();
}

async function markNotificationsRead(types = null) {
  if (!authClient || !currentUser) return;
  let query = authClient
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .is("read_at", null)
    .or(`recipient_id.eq.${currentUser.id},recipient_email.eq.${currentUser.email || ""}`);
  if (types?.length) query = query.in("type", types);
  const { error } = await query;
  if (error) console.warn(error);
  await loadNotificationData();
}

async function deleteAllNotifications() {
  if (!authClient || !currentUser) return;
  showAppConfirm({
    title: "Delete notifications?",
    message: "This clears your personal notification inbox.",
    onConfirm: performDeleteAllNotifications,
  });
}

async function performDeleteAllNotifications() {
  if (!authClient || !currentUser) return;
  const actionIds = [
    ...pendingLeagueInvites().map((invite) => `league:${invite.id}`),
    ...pendingIncomingFriendRequests().map((request) => `friend:${request.id}`),
  ];
  saveDismissedActionNotifications([...dismissedActionNotifications(), ...actionIds]);
  const { error } = await authClient
    .from("notifications")
    .delete()
    .or(`recipient_id.eq.${currentUser.id},recipient_email.eq.${currentUser.email || ""}`);
  if (error) console.warn(error);
  await loadNotificationData();
}

function dismissedActionNotifications() {
  try {
    return JSON.parse(localStorage.getItem("sinkdDismissedActionNotifications") || "[]");
  } catch {
    return [];
  }
}

function saveDismissedActionNotifications(ids) {
  localStorage.setItem("sinkdDismissedActionNotifications", JSON.stringify([...new Set(ids)]));
}

async function sendFriendRequest(form) {
  if (!authClient || !currentUser) return false;
  await savePlayerProfileLookup();
  const player = await findPlayerByCode(form.get("playerCode"));
  if (!player) return false;
  if (player.user_id === currentUser.id) {
    alert("You cannot invite yourself.");
    return false;
  }
  const sent = await sendFriendRequestByUserId(player.user_id, player.nickname || player.player_code || "Friend");
  if (!sent) return false;
  els.friendInviteForm.reset();
  return true;
}

async function sendFriendRequestByUserId(recipientId, recipientName = "Friend") {
  if (!authClient || !currentUser || !recipientId || recipientId === currentUser.id) return false;
  if (hasFriendConnectionByUserId(recipientId)) {
    alert("That player already has a friend request or is already your friend.");
    return false;
  }

  const { error } = await authClient.from("friend_requests").insert({
    requester_id: currentUser.id,
    requester_email: currentUser.email,
    requester_name: currentPublicName(),
    recipient_id: recipientId,
    recipient_email: "",
    recipient_name: cleanText(recipientName) || "Friend",
    status: "pending",
  });
  if (error) {
    alert(error.message);
    return false;
  }
  await createNotification({
    recipientId,
    type: "friend_request",
    title: "New friend request",
    message: `${currentPublicName()} sent you a friend request.`,
    linkTarget: "friends",
  });
  await loadFriendData();
  return true;
}

function hasFriendConnectionByEmail(email) {
  const target = cleanText(email).toLowerCase();
  return friendRequestCache.some((request) => {
    const involvesMe =
      request.requester_id === currentUser?.id ||
      request.recipient_id === currentUser?.id ||
      request.requester_email?.toLowerCase() === currentUser?.email?.toLowerCase() ||
      request.recipient_email?.toLowerCase() === currentUser?.email?.toLowerCase();
    if (!involvesMe || ["denied"].includes(request.status)) return false;
    return request.requester_email?.toLowerCase() === target || request.recipient_email?.toLowerCase() === target;
  });
}

function hasFriendConnectionByUserId(userId) {
  return friendRequestCache.some((request) => {
    if (request.status === "denied") return false;
    return (
      (request.requester_id === currentUser?.id && request.recipient_id === userId) ||
      (request.recipient_id === currentUser?.id && request.requester_id === userId)
    );
  });
}

async function updateFriendRequestStatus(requestId, status) {
  if (!authClient || !currentUser) return;
  const request = friendRequestCache.find((item) => item.id === requestId);
  const { error } = await authClient
    .from("friend_requests")
    .update({
      status,
      recipient_id: currentUser.id,
      recipient_name: currentPublicName(),
      recipient_email: currentUser.email,
      updated_at: new Date().toISOString(),
    })
    .eq("id", requestId);
  if (error) alert(error.message);
  if (!error && status === "accepted" && request) {
    await createNotification({
      recipientId: request.requester_id,
      recipientEmail: request.requester_email,
      type: "friend_request",
      title: "Friend request accepted",
      message: `${currentPublicName()} accepted your friend request.`,
      linkTarget: "friends",
    });
  }
  await loadFriendData();
}

async function unfriendRequest(requestId) {
  if (!authClient || !currentUser) return;
  const { error } = await authClient.from("friend_requests").delete().eq("id", requestId);
  if (error) alert(error.message);
  if (selectedFriendRequestId === requestId) selectedFriendRequestId = "";
  if (confirmingUnfriendRequestId === requestId) confirmingUnfriendRequestId = "";
  await loadFriendData();
}

async function inviteFriendToLeague(requestId) {
  if (!authClient || !currentUser) return;
  const request = friendRequestCache.find((item) => item.id === requestId);
  const friend = request ? friendInfo(request) : null;
  if (!friend?.userId) {
    alert("That friend needs a player code before you can invite them to a league.");
    return;
  }

  const leagues = leagueCache.filter((league) => myLeagueMember(league.id));
  if (!leagues.length) {
    alert("Join or create a league first.");
    return;
  }

  const league =
    leagues.length === 1
      ? leagues[0]
      : await chooseLeagueForInvite(leagues);
  if (!league) return;

  if (leagueMembers(league.id).some((member) => member.user_id === friend.userId)) {
    alert(`${friend.name} is already in ${league.name}.`);
    return;
  }

  const { error } = await authClient.rpc("invite_player_to_league", {
    target_league_id: league.id,
    target_user_id: friend.userId,
  });
  if (error) {
    alert(error.message);
    return;
  }
  await createNotification({
    recipientId: friend.userId,
    leagueId: league.id,
    type: "league_invite",
    title: "League invite",
    message: `${currentPublicName()} invited you to ${league.name}.`,
    linkTarget: "friends",
  });
  flashFriendLeagueInvite(requestId, league.id);
  await loadLeagueData();
  renderFriends();
}

function flashFriendLeagueInvite(requestId, leagueId) {
  const key = friendLeagueInviteKey(requestId, leagueId);
  const previousTimer = sentFriendLeagueInviteTimers.get(key);
  if (previousTimer) window.clearTimeout(previousTimer);
  sentFriendLeagueInviteKeys.add(key);
  sentFriendLeagueInviteTimers.set(
    key,
    window.setTimeout(() => {
      sentFriendLeagueInviteKeys.delete(key);
      sentFriendLeagueInviteTimers.delete(key);
      if (document.querySelector("#friendsView")?.classList.contains("active")) renderFriends();
    }, 2300),
  );
}

function flashSubmitButton(form, message, duration = 2300) {
  const button = form?.querySelector('button[type="submit"]');
  if (!button) return;
  const originalText = button.textContent;
  button.textContent = message;
  button.disabled = true;
  window.setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, duration);
}

async function runSubmitConfirmation(form, action, { saving = "Logging...", success = "Logged", restoreText = "" } = {}) {
  const button = form?.querySelector('button[type="submit"]');
  if (!button || button.disabled) return false;
  const originalText = restoreText || button.textContent;
  button.dataset.originalText = originalText;
  button.textContent = saving;
  button.disabled = true;
  button.classList.add("is-saving");
  try {
    const result = await action();
    if (result === false) {
      restoreSubmitButton(button, originalText);
      return false;
    }
    scrollAppToTop();
    button.textContent = success;
    button.classList.remove("is-saving");
    button.classList.add("is-confirmed");
    window.setTimeout(() => restoreSubmitButton(button, originalText), 1200);
    return true;
  } catch (error) {
    restoreSubmitButton(button, originalText);
    throw error;
  }
}

function restoreSubmitButton(button, text) {
  button.textContent = text || button.dataset.originalText || button.textContent;
  button.disabled = false;
  button.classList.remove("is-saving", "is-confirmed");
  delete button.dataset.originalText;
}

async function addLeagueMemberAsFriend(memberId) {
  const member = leagueMembers().find((item) => item.id === memberId);
  if (!member?.user_id || member.user_id === currentUser?.id) return;
  const sent = await sendFriendRequestByUserId(member.user_id, member.nickname || member.display_name || "Friend");
  if (sent) {
    rosterActionFeedback = { memberId, action: "friend" };
    renderLeagueStats();
  }
}

function chooseLeagueForInvite(leagues) {
  return new Promise((resolve) => {
    askAppChoice({
      title: "Choose league",
      message: "Invite this friend to which league?",
      choices: leagues.map((league) => ({ label: league.name, value: league })),
      onChoose: resolve,
    });
  });
}

async function acceptLeagueInvite(memberId) {
  if (!requireMyProfile("accept a league invite")) return;
  const invite = leagueMemberCache.find((member) => member.id === memberId);
  if (!invite) return;
  if (blocksAnotherLeagueJoin(invite.league_id)) return;
  if (leagueMembers(invite.league_id).length >= leagueMemberCapacity(invite.league_id)) {
    alert(leagueCapacityMessage(invite.league_id));
    return;
  }
  const nickname = myProfileNickname();
  const { error } = await authClient
    .from("league_members")
    .update({
      user_id: currentUser.id,
      email: currentUser.email,
      display_name: nickname || "A player",
      nickname,
      cup_color: state.myProfile?.cupColor || "#d71920",
      player_code: normalizePlayerCode(state.myProfile?.playerCode),
    })
    .eq("id", memberId);
  if (error) {
    alert(error.message);
    return;
  }
  await createLeagueChatMessage(invite.league_id, `${nickname || "A player"} joined the league.`, "system");
  await loadLeagueData();
  activeLeagueId = invite.league_id;
  switchView("leagues");
  openLeagueDetails(invite.league_id);
}

async function denyLeagueInvite(memberId) {
  if (!authClient || !currentUser) return;
  const { error } = await authClient.from("league_members").delete().eq("id", memberId);
  if (error) alert(error.message);
  await loadLeagueData();
}

async function leaveCloudLeague() {
  const member = myLeagueMember();
  if (!authClient || !member || member.role === "owner") return;
  const leagueId = activeLeagueId;
  await createLeagueChatMessage(leagueId, `${member.nickname || member.display_name || "A player"} left the league.`, "system");
  const { error } = await authClient.from("league_members").delete().eq("id", member.id);
  if (error) {
    alert(error.message);
    return;
  }
  activeLeagueId = "";
  leagueDetailTab = "games";
  confirmingLeaveLeague = false;
  await loadLeagueData();
  switchView("leagues");
}

async function createCloudLeague(form) {
  if (!currentUser) return;
  if (!requireMyProfile("create a league")) return;
  if (blocksAnotherLeagueJoin()) return;
  const leagueName = cleanText(form.get("name")) || "New League";
  if (leagueNameExists(leagueName)) {
    alert("A league with that name already exists. Pick a different name.");
    return;
  }
  const leagueId = crypto.randomUUID();
  const leaguePayload = {
    id: leagueId,
    owner_id: currentUser.id,
    name: leagueName,
    description: cleanText(form.get("description")),
    rules: form.get("useAppRules") === "on" ? "" : cleanText(form.get("rules")),
    sink_auto_win: form.get("sinkAutoWin") === "on",
    fifa_multiplier: form.get("fifaMultiplier") === "on",
    privacy: form.get("privacy") === "invite" ? "invite" : "open",
    logo_top: form.get("logoTop") || "#EFBF04",
    logo_left: form.get("logoLeft") || "#ffffff",
    logo_right: form.get("logoRight") || "#4f7fc8",
  };

  const { error } = await authClient.from("leagues").insert(leaguePayload);
  if (error) {
    alert(error.code === "23505" ? "A league with that name already exists. Pick a different name." : error.message);
    return;
  }

  const ownerName = myProfileNickname() || "Me";
  const cupColor = state.myProfile?.cupColor || "#d71920";
  await authClient
    .from("league_members")
    .update({ display_name: ownerName, nickname: ownerName, cup_color: cupColor, player_code: normalizePlayerCode(state.myProfile?.playerCode), email: currentUser.email, user_id: currentUser.id })
    .eq("league_id", leagueId)
    .eq("role", "owner");

  els.leagueForm.reset();
  toggleLeagueRulesFields(els.leagueForm);
  els.leagueForm.classList.add("hidden");
  activeLeagueId = leagueId;
  await loadLeagueData();
  openLeagueDetails(leagueId);
}

async function joinOpenLeague(leagueId) {
  if (!authClient || !currentUser) return;
  if (!requireMyProfile("join a league")) return;
  const league = leagueCache.find((item) => item.id === leagueId);
  if (!league) return;
  if (myLeagueMember(leagueId)) {
    openLeagueDetails(leagueId);
    return;
  }
  if (blocksAnotherLeagueJoin(leagueId)) return;
  if (leagueMembers(leagueId).length >= leagueMemberCapacity(leagueId)) {
    alert(leagueCapacityMessage(leagueId));
    return;
  }
  if (league.privacy !== "open") {
    await requestInviteOnlyLeague(leagueId);
    return;
  }

  const existingInvite = leagueMemberCache.find(
    (member) => member.league_id === leagueId && !member.user_id && member.email?.toLowerCase() === currentUser.email?.toLowerCase(),
  );
  if (existingInvite) {
    await acceptLeagueInvite(existingInvite.id);
    return;
  }

  const nickname = myProfileNickname() || currentPublicName();
  const { error } = await authClient.from("league_members").insert({
    league_id: leagueId,
    user_id: currentUser.id,
    email: currentUser.email,
    display_name: nickname,
    nickname,
    cup_color: state.myProfile?.cupColor || "#d71920",
    player_code: normalizePlayerCode(state.myProfile?.playerCode),
    role: "member",
  });
  if (error) {
    alert(error.code === "23505" ? "You are already connected to this league." : error.message);
    return;
  }
  await createLeagueChatMessage(leagueId, `${nickname || "A player"} joined the league.`, "system");
  activeLeagueId = leagueId;
  await loadLeagueData();
  openLeagueDetails(leagueId);
}

async function requestInviteOnlyLeague(leagueId) {
  if (!authClient || !currentUser) return;
  if (!requireMyProfile("request to join a league")) return;
  const league = leagueCache.find((item) => item.id === leagueId);
  if (!league) return;
  if (myLeagueMember(leagueId)) {
    openLeagueDetails(leagueId);
    return;
  }
  if (blocksAnotherLeagueJoin(leagueId)) return;
  if (myLeagueJoinRequest(leagueId)) {
    alert("Your request is already pending.");
    return;
  }
  if (leagueMembers(leagueId).length >= leagueMemberCapacity(leagueId)) {
    alert(leagueCapacityMessage(leagueId));
    return;
  }

  const existingInvite = leagueMemberCache.find(
    (member) => member.league_id === leagueId && !member.user_id && member.email?.toLowerCase() === currentUser.email?.toLowerCase(),
  );
  if (existingInvite) {
    alert("You already have an invite for this league in Notifications.");
    return;
  }

  const nickname = myProfileNickname() || currentPublicName();
  const { error } = await authClient.from("league_members").insert({
    league_id: leagueId,
    user_id: currentUser.id,
    email: currentUser.email,
    display_name: nickname,
    nickname,
    cup_color: state.myProfile?.cupColor || "#d71920",
    player_code: normalizePlayerCode(state.myProfile?.playerCode),
    role: "pending",
  });
  if (error) {
    alert(error.code === "23505" ? "Your request is already pending." : error.message);
    return;
  }
  await loadLeagueData();
}

async function updateCloudLeagueSettings(form) {
  if (!canManageActiveLeague()) return;
  const leagueName = cleanText(form.get("name")) || "New League";
  if (leagueNameExists(leagueName, activeLeagueId)) {
    alert("A league with that name already exists. Pick a different name.");
    return;
  }
  const { error } = await authClient
    .from("leagues")
    .update({
      name: leagueName,
      description: cleanText(form.get("description")),
      privacy: form.get("privacy") === "invite" ? "invite" : "open",
      logo_top: form.get("logoTop") || "#EFBF04",
      logo_left: form.get("logoLeft") || "#ffffff",
      logo_right: form.get("logoRight") || "#4f7fc8",
    })
    .eq("id", activeLeagueId);
  if (error) {
    alert(error.code === "23505" ? "A league with that name already exists. Pick a different name." : error.message);
    return;
  }
  await loadLeagueData();
}

async function updateCloudLeagueRules(form) {
  if (!canManageActiveLeague()) return;
  const { error } = await authClient
    .from("leagues")
    .update({
      rules: form.get("useAppRules") === "on" ? "" : cleanText(form.get("rules")),
      sink_auto_win: form.get("sinkAutoWin") === "on",
      fifa_multiplier: form.get("fifaMultiplier") === "on",
      scoring_rules: leagueScoringConfigFromForm(form),
    })
    .eq("id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  await loadLeagueData();
  leagueDetailTab = "settings";
  renderLeagueDetails();
}

async function openLeagueBilling(plan = "plus") {
  const league = activeLeague();
  if (!league || !isActiveLeagueOwner() || !authClient) return;
  const normalizedPlan = normalizeLeaguePlan(plan) === "max" ? "max" : "plus";
  const button = normalizedPlan === "max" ? els.leagueMaxBtn : els.leaguePlusBtn;
  const currentPlan = leaguePlan(league.id);
  const functionName = currentPlan === "free" ? "create-checkout" : "customer-portal";
  const originalText = button?.textContent || "";
  if (button) {
    button.disabled = true;
    button.textContent = "Opening...";
  }
  const { data, error } = await authClient.functions.invoke(functionName, { body: { leagueId: league.id, plan: normalizedPlan } });
  if (button) {
    button.disabled = false;
    button.textContent = originalText;
  }
  if (error || !data?.url) {
    alert(data?.error || error?.message || "League billing could not open.");
    return;
  }
  window.location.assign(data.url);
}

async function deleteCloudLeague() {
  if (!isActiveLeagueOwner()) return;
  const { error } = await authClient.from("leagues").delete().eq("id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }

  activeLeagueId = "";
  leagueDetailTab = "games";
  await loadLeagueData();
  switchView("leagues");
}

async function addCloudLeagueMember(form) {
  if (!canInviteActiveLeague()) return;
  await invitePlayerToLeagueByCode(activeLeagueId, form.get("playerCode"), els.leagueInviteForm);
}

async function invitePlayerFromLeagueTab(form) {
  const leagueId = cleanText(form.get("leagueId"));
  if (!leagueId || !myLeagueMember(leagueId)) {
    alert("Choose one of your leagues first.");
    return;
  }
  await invitePlayerToLeagueByCode(leagueId, form.get("playerCode"), els.leagueTabInviteForm);
}

async function invitePlayerToLeagueByCode(leagueId, playerCode, formElement = null) {
  if (!authClient || !currentUser || !leagueId || !myLeagueMember(leagueId)) return;
  const members = leagueMembers(leagueId);
  if (members.length >= leagueMemberCapacity(leagueId)) {
    alert(leagueCapacityMessage(leagueId));
    return;
  }

  await savePlayerProfileLookup();
  const player = await findPlayerByCode(playerCode);
  if (!player) return;
  if (player.user_id === currentUser?.id) {
    alert("You are already in this league.");
    return;
  }
  if (members.some((member) => member.user_id === player.user_id)) {
    alert("That member is already in this league.");
    return;
  }

  const { error } = await authClient.rpc("invite_player_to_league", {
    target_league_id: leagueId,
    target_user_id: player.user_id,
  });
  if (error) alert(error.message);
  const league = leagueCache.find((item) => item.id === leagueId);
  if (formElement && !error) {
    const button = formElement.querySelector('button[type="submit"]');
    const originalText = button?.textContent || "Send Invite";
    formElement.reset();
    if (button) {
      button.textContent = "Sent";
      button.disabled = true;
      window.setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 2300);
    }
  }
  if (!error) {
    await createNotification({
      recipientId: player.user_id,
      leagueId,
      type: "league_invite",
      title: "League invite",
      message: `${currentPublicName()} invited you to ${league?.name || "a league"}.`,
      linkTarget: "friends",
    });
  }
  await loadLeagueData();
}

async function consumePendingLeagueInvite() {
  if (!authClient || !currentUser || !pendingLeagueInviteId) return;
  const leagueId = pendingLeagueInviteId;
  pendingLeagueInviteId = "";

  let requestedInviteOnly = false;
  const existingMember = leagueMemberCache.some((member) => member.league_id === leagueId && (member.user_id === currentUser.id || member.email?.toLowerCase() === currentUser.email?.toLowerCase()));
  if (!existingMember) {
    let league = leagueCache.find((item) => item.id === leagueId);
    if (!league) {
      const { data } = await authClient.from("leagues").select("id, privacy, name").eq("id", leagueId).maybeSingle();
      league = data || null;
    }
    if (!league) {
      alert("That league invite is no longer available.");
      return;
    }
    const inviteOnly = league.privacy === "invite";
    const nickname = myProfileNickname();
    const { error } = await authClient.from("league_members").insert({
      league_id: leagueId,
      user_id: inviteOnly ? currentUser.id : null,
      email: currentUser.email,
      display_name: nickname || "A player",
      nickname: "",
      cup_color: state.myProfile?.cupColor || "#d71920",
      player_code: normalizePlayerCode(state.myProfile?.playerCode),
      role: inviteOnly ? "pending" : "member",
    });
    if (error && error.code !== "23505") {
      alert(error.message);
      return;
    }
    requestedInviteOnly = inviteOnly && !error;
    if (!inviteOnly && !error) {
      await createNotification({
        recipientEmail: currentUser.email,
        leagueId,
        type: "league_invite",
        title: "League invite added",
        message: "Your league invite is ready to accept.",
        linkTarget: "friends",
      });
    }
  }

  const url = new URL(window.location.href);
  url.searchParams.delete("leagueInvite");
  window.history.replaceState({}, document.title, `${url.pathname}${url.search}${url.hash}`);
  await loadLeagueData();
  switchView("friends");
  alert(requestedInviteOnly
    ? "Request sent. A commissioner or co-leader has to approve you."
    : "League invite added to your inbox. Accept it from League Invites when you're ready.");
}

async function syncMyLeagueProfile() {
  const nickname = myProfileNickname();
  if (!authClient || !currentUser || !nickname) return;
  const cupColor = state.myProfile?.cupColor || "#d71920";
  const requestedPartnerUserId = cleanText(state.myProfile?.preferredPartnerUserId);
  const preferredPartnerUserId = preferredPartnerCandidates().some((member) => member.user_id === requestedPartnerUserId)
    ? requestedPartnerUserId
    : "";

  const { error: rpcError } = await authClient.rpc("update_my_league_profile", {
    profile_name: nickname,
    profile_cup_color: cupColor,
    profile_player_code: normalizePlayerCode(state.myProfile?.playerCode),
    profile_preferred_partner_user_id: preferredPartnerUserId || null,
  });
  if (!rpcError) {
    await loadLeagueData();
    return;
  }

  const matchingMembers = leagueMemberCache.filter((member) => member.user_id === currentUser.id);

  if (matchingMembers.length) {
    await Promise.all(
      matchingMembers.map((member) =>
        authClient
          .from("league_members")
          .update({
            display_name: nickname,
            nickname,
            cup_color: cupColor,
            player_code: normalizePlayerCode(state.myProfile?.playerCode),
            preferred_partner_user_id: preferredPartnerUserId || null,
            user_id: currentUser.id,
            email: currentUser.email,
          })
          .eq("id", member.id),
      ),
    );
  }

  await loadLeagueData();
}

function rpcFunctionMissing(error) {
  const code = String(error?.code || "");
  const message = String(error?.message || "");
  return code === "PGRST202" || code === "42883" || /could not find the function/i.test(message) || /schema cache/i.test(message);
}

async function migrateCloudPlayerName(oldName, newName) {
  if (!authClient || !currentUser || profileKey(oldName) === profileKey(newName)) return;
  const cleanOld = cleanText(oldName);
  const cleanNew = cleanText(newName);
  const { error } = await authClient.rpc("rename_my_league_player_name", {
    old_name: cleanOld,
    new_name: cleanNew,
  });
  if (!error) {
    await loadLeagueData();
    return;
  }
  if (!rpcFunctionMissing(error)) {
    console.error(error);
    alert(error.message || "Could not move your old league games to your new name.");
    return;
  }
  await migrateCloudPlayerNameFromClientCache(cleanOld, cleanNew);
}

async function migrateCloudPlayerNameFromClientCache(oldName, newName) {
  const myLeagueIds = myActiveLeagueMemberships().map((member) => member.league_id);
  if (!myLeagueIds.length) return;

  const gameUpdates = leagueGameCache
    .filter((game) => myLeagueIds.includes(game.league_id || game.leagueId))
    .map((game) => ({ original: game, copy: cloneData(game) }))
    .filter(({ copy }) => renamePlayerInGame(copy, oldName, newName));

  await Promise.all(
    gameUpdates.map(({ original, copy }) =>
      authClient
        .from("league_games")
        .update({
          team_a_players: copy.teams[0].players,
          team_b_players: copy.teams[1].players,
          player_stats: copy.playerStats,
          self_sink_player: copy.selfSinkPlayer || "",
        })
        .eq("id", original.id),
    ),
  );

  const tournamentUpdates = leagueTournamentCache
    .filter((tournament) => myLeagueIds.includes(tournament.league_id || tournament.leagueId))
    .map((tournament) => ({ original: tournament, copy: cloneData(tournament) }))
    .filter(({ copy }) => renamePlayerInTournament(copy, oldName, newName));

  await Promise.all(
    tournamentUpdates.map(({ original, copy }) =>
      authClient
        .from("league_tournaments")
        .update({ data: leagueTournamentPayload(copy), updated_at: new Date().toISOString() })
        .eq("id", original.id),
    ),
  );

  if (gameUpdates.length || tournamentUpdates.length) await loadLeagueData();
}

function renamePlayerInTournament(tournament, oldName, newName) {
  let changed = false;
  (tournament.teams || []).forEach((team) => {
    team.players = (team.players || []).map((player) => {
      if (profileKey(player) !== profileKey(oldName)) return player;
      changed = true;
      return newName;
    });
    team.name = (team.players || []).join(" / ") || team.name;
  });
  (tournament.rounds || []).forEach((round) => {
    (round.matches || []).forEach((match) => {
      ["teamA", "teamB", "winner"].forEach((slot) => {
        if (!match[slot]?.players) return;
        match[slot].players = match[slot].players.map((player) => {
          if (profileKey(player) !== profileKey(oldName)) return player;
          changed = true;
          return newName;
        });
        match[slot].name = match[slot].players.join(" / ") || match[slot].name;
      });
      matchLoggedGames(match).forEach((game) => {
        if (renamePlayerInGame(game, oldName, newName)) changed = true;
      });
    });
  });
  return changed;
}

async function updateCloudLeagueMemberRole(memberId, role) {
  if (!isActiveLeagueOwner()) return;
  const { error } = await authClient.from("league_members").update({ role }).eq("id", memberId).neq("role", "owner");
  if (error) alert(error.message);
  await loadLeagueData();
}

async function promoteLeagueRosterMember(memberId) {
  if (!isActiveLeagueOwner()) return;
  const member = leagueMembers().find((item) => item.id === memberId);
  if (!member || member.user_id === currentUser?.id) return;
  const nextRole = member.role === "member" ? "ref" : member.role === "ref" ? "co_leader" : "";
  if (!nextRole) return;
  await updateCloudLeagueMemberRole(memberId, nextRole);
}

async function demoteLeagueRosterMember(memberId) {
  if (!isActiveLeagueOwner()) return;
  const member = leagueMembers().find((item) => item.id === memberId);
  if (!member || member.user_id === currentUser?.id) return;
  const nextRole = member.role === "co_leader" ? "ref" : member.role === "ref" ? "member" : "";
  if (!nextRole) return;
  await updateCloudLeagueMemberRole(memberId, nextRole);
}

async function approveLeagueJoinRequest(memberId) {
  if (!canManageActiveLeague()) return;
  const request = leagueMemberCache.find((member) => member.id === memberId && member.role === "pending");
  if (!request) return;
  if (leagueMembers(request.league_id).length >= leagueMemberCapacity(request.league_id)) {
    alert(leagueCapacityMessage(request.league_id));
    return;
  }
  const { error } = await authClient.from("league_members").update({ role: "member" }).eq("id", memberId).eq("role", "pending");
  if (error) {
    alert(error.message);
    return;
  }
  await createNotification({
    recipientId: request.user_id,
    leagueId: request.league_id,
    type: "league_invite",
    title: "League request approved",
    message: `You're in ${activeLeague()?.name || "the league"}.`,
    linkTarget: "leagues",
  });
  await createLeagueChatMessage(request.league_id, `${request.nickname || request.display_name || "A player"} was accepted into the league.`, "system");
  await loadLeagueData();
}

async function removeCloudLeagueMember(memberId) {
  if (!canManageActiveLeague()) return;
  const member = leagueMembers().find((item) => item.id === memberId);
  const allowedRoles = isActiveLeagueOwner() ? ["member", "pending", "ref", "co_leader"] : ["member", "pending", "ref"];
  if (!member || member.user_id === currentUser?.id || !allowedRoles.includes(member.role)) return;
  if (member.role === "pending") {
    await createLeagueChatMessage(activeLeagueId, `${member.nickname || member.display_name || "A player"} request denied from the league.`, "system");
  }
  const { error } = await authClient.from("league_members").delete().eq("id", memberId).in("role", allowedRoles);
  if (error) alert(error.message);
  await loadLeagueData();
}

async function transferCloudLeagueOwnership(memberId) {
  if (!isActiveLeagueOwner()) return;
  const league = activeLeague();
  const newOwner = leagueMembers().find((member) => member.id === memberId);
  const oldOwner = myLeagueMember();
  if (!league || !newOwner || !oldOwner) return;
  if (newOwner.role === "owner" || !newOwner.user_id || newOwner.user_id === currentUser?.id) {
    alert("Choose another connected league member.");
    return;
  }

  const { error } = await authClient.rpc("transfer_league_ownership", {
    target_member_id: newOwner.id,
  });
  if (error) {
    alert(error.message || "Could not transfer ownership.");
    return;
  }

  showingTransferOwnership = false;
  await loadLeagueData();
}

async function logCloudLeagueGame(form) {
  const isEdit = Boolean(editingLeagueGameId);
  if (isEdit) {
    if (!canEditActiveLeagueGames()) return false;
  } else if (!canLogActiveLeagueGames()) {
    return false;
  }
  const beforeStats = computeLeagueStats();
  const beforeAchievementRanks = leagueAchievementRanks(beforeStats);
  const beforeLeaders = leagueRankingLeaders(computeLeagueStats(leagueDisplayStatGames()));
  const game = readLeagueGameForm(form);
  if (rejectDuplicatePlayers(game.teams.flatMap((team) => team.players))) return false;
  if (rejectUndecidedGame(game)) return false;
  const existingGame = editingLeagueGameId ? leagueGames().find((item) => item.id === editingLeagueGameId) : null;
  const payload = {
    league_id: activeLeagueId,
    season_id: existingGame?.seasonId || activeLeagueSeason()?.id || null,
    logged_by: currentUser.id,
    team_a_players: game.teams[0].players,
    team_b_players: game.teams[1].players,
    team_a_score: game.teams[0].score,
    team_b_score: game.teams[1].score,
    winner_index: game.winnerIndex,
    player_stats: game.playerStats,
    self_sink_player: game.selfSinkPlayer,
    self_sink_team: game.selfSinkTeam,
  };
  const request = editingLeagueGameId
    ? authClient.from("league_games").update(payload).eq("id", editingLeagueGameId)
    : authClient.from("league_games").insert(payload);
  const { error } = await request;
  if (error) {
    alert(error.message);
    return false;
  }

  resetLeagueGameForm();
  await loadLeagueData();
  const afterStats = computeLeagueStats();
  const afterSeasonStats = computeLeagueStats(leagueDisplayStatGames());
  const winner = game.teams[game.winnerIndex];
  await createLeagueChatMessage(activeLeagueId, `${winner.name} logged a ${winner.score}-${game.teams[game.winnerIndex === 0 ? 1 : 0].score} league win.`, "system");
  await notifyLeagueAchievementUnlocks(beforeAchievementRanks, afterStats);
  await notifyLeagueRankingChanges(beforeLeaders, leagueRankingLeaders(afterSeasonStats));
  return true;
}

async function createCloudLeagueTournament(form) {
  if (!canLogActiveLeagueGames()) return;
  const name = cleanText(form.get("name"));
  const teams = leagueTournamentTeamsFromBuilder();
  if (!name) {
    alert("Add a tournament name.");
    return;
  }
  if (teams.length < 2) {
    alert("Add at least two complete teams.");
    return;
  }
  const selectedPlayers = teams.flatMap((team) => team.players);
  if (new Set(selectedPlayers.map((player) => player.toLowerCase())).size !== selectedPlayers.length) {
    alert("Each player can only be selected once in the tournament.");
    return;
  }

  const tournament = createTournament(name, teams, form.get("gamesToWin"));
  const payload = {
    league_id: activeLeagueId,
    season_id: activeLeagueSeason()?.id || null,
    created_by: currentUser.id,
    data: leagueTournamentPayload(tournament),
  };
  const { data, error } = await authClient.from("league_tournaments").insert(payload).select("id").single();
  if (error) {
    alert(error.message);
    return;
  }

  activeLeagueTournamentId = data.id;
  els.leagueTournamentForm.reset();
  resetLeagueTournamentTeamBuilder();
  await loadLeagueData();
}

async function saveCloudLeagueTournament(tournament) {
  if (!tournament || !canLogActiveLeagueGames()) return;
  const { error } = await authClient
    .from("league_tournaments")
    .update({ data: leagueTournamentPayload(tournament), updated_at: new Date().toISOString() })
    .eq("id", tournament.id);
  if (error) alert(error.message);
}

async function deleteCloudLeagueTournament(tournamentId) {
  const { error } = await authClient.from("league_tournaments").delete().eq("id", tournamentId);
  if (error) {
    alert(error.message);
    return;
  }
  activeLeagueTournamentId = "";
  await loadLeagueData();
}

async function deleteCloudLeagueGame(gameId) {
  if (!canEditActiveLeagueGames()) return;
  const { error } = await authClient.from("league_games").delete().eq("id", gameId).eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }

  if (activeLeagueGameDetailId === gameId) {
    activeLeagueGameDetailId = "";
    backToLeagueGames("past");
  }
  if (editingLeagueGameId === gameId) {
    resetLeagueGameForm();
  }
  await loadLeagueData();
}

function leagueTournamentPayload(tournament) {
  return {
    name: tournament.name,
    winsRequired: tournament.winsRequired || 1,
    winsByRound: tournament.winsByRound || [tournament.winsRequired || 1],
    teams: tournament.teams,
    rounds: tournament.rounds,
    activeMatchId: tournament.activeMatchId || "",
  };
}

async function logLeagueTournamentMatch(tournamentId, matchId, form) {
  if (!canLogActiveLeagueGames()) return false;
  const tournament = leagueTournaments().find((item) => item.id === tournamentId);
  const match = tournament?.rounds.flatMap((round) => round.matches).find((item) => item.id === matchId);
  if (!tournament || !match || match.winner) return false;

  const beforeStats = computeLeagueStats();
  const beforeAchievementRanks = leagueAchievementRanks(beforeStats);
  const beforeLeaders = leagueRankingLeaders(computeLeagueStats(leagueDisplayStatGames()));
  const game = readTournamentGameForm(form, match, tournament.id, true);
  game.source = "league_tournament";
  game.leagueId = activeLeagueId;
  game.leagueTournamentId = tournament.id;
  applyLeagueGameRules(game);
  if (rejectUndecidedGame(game)) return false;
  const seriesComplete = addTournamentGameToMatch(tournament, match, game);
  if (seriesComplete) {
    advanceWinner(tournament, match);
    advanceByes(tournament);
  }
  tournament.activeMatchId = playableTournamentMatches(tournament)[0]?.id || match.id;
  await saveCloudLeagueTournament(tournament);
  await loadLeagueData();
  const afterStats = computeLeagueStats();
  const afterSeasonStats = computeLeagueStats(leagueDisplayStatGames());
  await createLeagueChatMessage(activeLeagueId, `${match.winner?.name || game.teams[game.winnerIndex].name} ${seriesComplete ? "advanced" : "won a game"} in ${tournament.name}.`, "system");
  await notifyLeagueAchievementUnlocks(beforeAchievementRanks, afterStats);
  await notifyLeagueRankingChanges(beforeLeaders, leagueRankingLeaders(afterSeasonStats));
  return true;
}

function resetLeagueGameForm() {
  editingLeagueGameId = "";
  els.leagueGameForm.reset();
  resetCounters(els.leagueGameForm);
  buildLeagueGamePlayerCards();
  els.leagueGameForm.editingLeagueGameId.value = "";
  els.leagueGameFormTitle.textContent = "Log League Game";
  els.leagueGameSubmitBtn.textContent = "Log League Game";
  els.cancelLeagueGameEditBtn.classList.add("hidden");
}

function resetLocalGames() {
  const selectedPlayers = currentRegularPlayerSelections();
  const preservedPlayers = collectAllPlayerNames(selectedPlayers);
  state.regularGames = [];
  state.bigGames = [];
  state.tournaments = [];
  state.players = preservedPlayers;
  state.activeTournamentId = "";
  saveState();
  buildRegularPlayerCards();
  buildBigGamePlayerCards();
  restoreRegularPlayerSelections(selectedPlayers);
  render();
}

function startLeagueGameEdit(gameId) {
  if (!canEditActiveLeagueGames()) return;
  const game = leagueGames().find((item) => item.id === gameId);
  if (!game) return;
  leagueDetailTab = "games";
  editingLeagueGameId = game.id;
  els.tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === "leagues"));
  els.views.forEach((view) => view.classList.toggle("active", view.id === "leagueDetailsView"));
  renderLeagueDetails();
  els.leagueGameForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function populateLeagueGameForm(game) {
  buildLeagueGamePlayerCards();
  const form = els.leagueGameForm;
  form.teamAScore.value = game.teams[0].score || 0;
  form.teamBScore.value = game.teams[1].score || 0;
  form.editingLeagueGameId.value = game.id;
  const players = [...game.teams[0].players, ...game.teams[1].players];
  players.forEach((playerName, index) => {
    const playerNumber = index + 1;
    const stats = game.playerStats?.[playerName] || emptyLeagueStats();
    const select = form.elements[`leaguePlayer${playerNumber}_name`];
    if (select) select.value = playerName;
    leagueGameStatFields().forEach(([key]) => {
      const input = form.elements[`leaguePlayer${playerNumber}_${key}`];
      if (input) input.value = stats[key] || 0;
    });
  });
  updateFormScoreFromCounters(form);
  refreshAutoWinSinkButtons(form);

  form.selfSinkPlayer.value = "";
  form.selfSinkTeam.value = "";
  form.querySelectorAll("[data-self-sink]").forEach((button) => button.classList.remove("active"));
  if (game.selfSinkPlayer) {
    const selfSinkIndex = players.findIndex((playerName) => playerName === game.selfSinkPlayer);
    if (selfSinkIndex >= 0) {
      const button = form.querySelector(`[data-self-sink][data-player-number="${selfSinkIndex + 1}"]`);
      if (button) {
        button.classList.add("active");
        form.selfSinkPlayer.value = String(selfSinkIndex + 1);
        form.selfSinkTeam.value = button.dataset.teamIndex;
      }
    }
  }

  els.leagueGameFormTitle.textContent = "Edit League Game";
  els.leagueGameSubmitBtn.textContent = "Save Game";
  els.cancelLeagueGameEditBtn.classList.remove("hidden");
}

function readLeagueGameForm(form) {
  const selfSinkTeam = form.get("selfSinkTeam") === "" ? null : Number(form.get("selfSinkTeam"));
  const selfSinkPlayer = form.get("selfSinkPlayer") === "" ? null : Number(form.get("selfSinkPlayer"));
  const players = [1, 2, 3, 4].map((number) => ({
    name: cleanText(form.get(`leaguePlayer${number}_name`)),
    stats: readLeaguePlayerStats(form, `leaguePlayer${number}`),
  }));

  if (selfSinkPlayer) players[selfSinkPlayer - 1].stats.selfSinks += 1;

  const teamA = buildGameTeam(players.slice(0, 2), Number(form.get("teamAScore")) || 0);
  const teamB = buildGameTeam(players.slice(2, 4), Number(form.get("teamBScore")) || 0);
  const winnerIndex = decideWinnerIndex({ teamAScore: teamA.score, teamBScore: teamB.score, selfSinkTeam });
  return applyLeagueGameRules({
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    source: "league",
    leagueId: activeLeagueId,
    teams: [teamA, teamB],
    winnerIndex,
    playerStats: Object.fromEntries(players.map((player) => [player.name, player.stats])),
    selfSinkPlayer: selfSinkPlayer ? players[selfSinkPlayer - 1]?.name : "",
    selfSinkTeam,
  });
}

function applyLeagueGameRules(game) {
  const rules = leagueScoringRules();
  game.teams.forEach((team) => {
    Object.values(team.playerStats || {}).forEach((stats) => {
      stats.points = pointsFromLeagueStats(stats);
    });
    team.stats = sumStats(Object.values(team.playerStats || {}));
  });
  game.winnerIndex = decideWinnerIndex({
    teamAScore: game.teams[0]?.score,
    teamBScore: game.teams[1]?.score,
    selfSinkTeam: game.selfSinkTeam,
    sinkAutoWin: Boolean(rules.sinkAutoWin),
    teamASinks: game.teams[0]?.stats?.sinks || 0,
    teamBSinks: game.teams[1]?.stats?.sinks || 0,
  });
  return game;
}

function buildGameTeam(players, score) {
  return {
    name: players.map((player) => player.name).join(" / "),
    players: players.map((player) => player.name),
    playerStats: Object.fromEntries(players.map((player) => [player.name, player.stats])),
    score,
    stats: sumStats(players.map((player) => player.stats)),
  };
}

function normalizeLeagueGame(row) {
  const playerStats = row.player_stats || {};
  const teamAPlayers = row.team_a_players || [];
  const teamBPlayers = row.team_b_players || [];
  const teamAStats = Object.fromEntries(teamAPlayers.map((player) => [player, playerStats[player] || emptyLeagueStats()]));
  const teamBStats = Object.fromEntries(teamBPlayers.map((player) => [player, playerStats[player] || emptyLeagueStats()]));
  return {
    id: row.id,
    createdAt: row.created_at,
    created_at: row.created_at,
    source: "league",
    leagueId: row.league_id,
    league_id: row.league_id,
    seasonId: row.season_id || null,
    season_id: row.season_id || null,
    loggedBy: row.logged_by || "",
    logged_by: row.logged_by || "",
    teams: [
      {
        name: teamAPlayers.join(" / "),
        players: teamAPlayers,
        score: row.team_a_score || 0,
        playerStats: teamAStats,
        stats: sumStats(Object.values(teamAStats)),
      },
      {
        name: teamBPlayers.join(" / "),
        players: teamBPlayers,
        score: row.team_b_score || 0,
        playerStats: teamBStats,
        stats: sumStats(Object.values(teamBStats)),
      },
    ],
    winnerIndex: row.winner_index,
    selfSinkPlayer: row.self_sink_player || "",
    selfSinkTeam: row.self_sink_team,
    playerStats,
  };
}

function normalizeLeagueTournament(row) {
  const data = row.data || {};
  return {
    ...data,
    id: row.id,
    leagueId: row.league_id,
    league_id: row.league_id,
    seasonId: row.season_id || null,
    season_id: row.season_id || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    createdBy: row.created_by,
    teams: data.teams || [],
    rounds: data.rounds || [],
    winsRequired: Number(data.winsRequired) || 1,
    winsByRound: data.winsByRound || [Number(data.winsRequired) || 1],
    activeMatchId: data.activeMatchId || "",
  };
}

function emptyLeagueStats() {
  return Object.fromEntries(leagueAggregateStatFields.map(([key]) => [key, 0]));
}

function profileNameFromEmail(email) {
  return cleanText(email).split("@")[0] || "Player";
}

function currentPublicName() {
  return myProfileNickname() || "A player";
}

function leagueGameLoggerName(game) {
  const loggerId = game?.loggedBy || game?.logged_by;
  if (!loggerId) return "Unknown";
  const member = leagueMemberCache.find((item) => item.league_id === game.leagueId && item.user_id === loggerId);
  if (member?.display_name) return member.display_name;
  if (loggerId === currentUser?.id) return currentPublicName();
  return "League member";
}

function requireMyProfile(action = "use leagues") {
  if (myProfileNickname()) return true;
  showAppConfirm({
    title: "Set up My Profile first",
    message: `Add your nickname before you ${action}. That keeps league rosters and invites clean.`,
    confirmLabel: "My Profile",
    cancelLabel: "Cancel",
    onConfirm: () => switchView("profiles"),
  });
  return false;
}

function render() {
  updateAccountLabel();
  renderTournamentSelect();
  renderRegularGames();
  renderBigGames();
  renderLeagues();
  renderLeagueDetails();
  renderLeagueGameDetail();
  renderBracket();
  renderMatchHistory();
  renderStats();
  renderProfiles();
  renderSettings();
  renderQuickRematch();
  renderGamePointButtons();
  renderFriends();
  renderNotifications();
}

function updateAccountLabel() {
  els.userEmail.textContent = currentUser ? myProfileNickname() || "Me" : "";
}

function renderQuickRematch() {
  els.quickRematchBtn.disabled = !state.regularGames.length;
}

function renderGamePointButtons() {
  const localPoint = localGamePoint();
  if (els.localGamePointBtn) els.localGamePointBtn.textContent = `Game Point: ${localPoint}`;
  if (els.localGamePointText) els.localGamePointText.textContent = String(localPoint);
  if (els.bigGamePointText) els.bigGamePointText.textContent = String(localPoint);
  const canConfigureLeaguePoint = canConfigureActiveLeagueGamePoint();
  if (els.leagueGamePointText) els.leagueGamePointText.textContent = String(activeLeagueGamePoint());
  if (els.leagueGamePointBtn) {
    els.leagueGamePointBtn.classList.toggle("hidden", !canConfigureLeaguePoint);
    els.leagueGamePointBtn.textContent = `Game Point: ${activeLeagueGamePoint()}`;
  }
  applyGamePointTarget(els.regularForm, localPoint);
  applyGamePointTarget(els.bigGameForm, localPoint);
  applyGamePointTarget(els.leagueGameForm, activeLeagueGamePoint());
}

function applyGamePointTarget(form, point) {
  form?.querySelectorAll('input[name="teamAScore"], input[name="teamBScore"]').forEach((input) => {
    input.dataset.gamePoint = String(point);
    input.title = `Game point: ${point}`;
  });
}

function validGamePoint(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 11;
  return Math.max(1, Math.min(99, Math.round(number)));
}

function localGamePoint() {
  return validGamePoint(state.localGamePoint || 11);
}

function activeLeagueGamePoint() {
  const leagueId = activeLeagueId || activeLeague()?.id || "";
  return validGamePoint(state.leagueGamePoints?.[leagueId] || 11);
}

function canConfigureActiveLeagueGamePoint() {
  return ["owner", "co_leader", "ref"].includes(myLeagueMember()?.role);
}

function openGamePointModal(context = "local") {
  gamePointContext = context === "league" ? "league" : "local";
  if (gamePointContext === "league" && !canConfigureActiveLeagueGamePoint()) return;
  gamePointDraft = gamePointContext === "league" ? activeLeagueGamePoint() : localGamePoint();
  renderGamePointModal();
  els.gamePointModal.classList.remove("hidden");
  els.gamePointModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeGamePointModal() {
  els.gamePointModal.classList.add("hidden");
  els.gamePointModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function adjustGamePointDraft(amount) {
  gamePointDraft = validGamePoint(gamePointDraft + amount);
  renderGamePointModal();
}

function renderGamePointModal() {
  els.gamePointValue.textContent = String(gamePointDraft);
}

function saveGamePointDraft() {
  const point = validGamePoint(gamePointDraft);
  if (gamePointContext === "league") {
    if (!canConfigureActiveLeagueGamePoint()) {
      closeGamePointModal();
      return;
    }
    state.leagueGamePoints ||= {};
    state.leagueGamePoints[activeLeagueId] = point;
    saveState();
    closeGamePointModal();
    renderGamePointButtons();
    leagueDetailTab = "games";
    renderLeagueDetails();
    scrollAppToTop();
    return;
  }
  state.localGamePoint = point;
  saveState();
  closeGamePointModal();
  renderGamePointButtons();
}

function renderTournamentSelect() {
  if (!state.tournaments.length) {
    els.tournamentSelect.innerHTML = '<option value="">No tournaments yet</option>';
    els.tournamentSummary.innerHTML = "";
    return;
  }

  if (!activeTournament()) state.activeTournamentId = state.tournaments[0].id;
  els.tournamentSelect.innerHTML = state.tournaments
    .map((tournament) => `<option value="${tournament.id}">${escapeHtml(tournament.name)}</option>`)
    .join("");
  els.tournamentSelect.value = activeTournament().id;
}

function renderRegularGames() {
  if (!state.regularGames.length) {
    els.regularGamesList.innerHTML = '<p class="empty">No regular games logged yet.</p>';
    return;
  }

  els.regularGamesList.innerHTML = state.regularGames
    .slice(0, 8)
    .map((game) => gameCard(game))
    .join("");
}

function renderBigGames() {
  if (!state.bigGames.length) {
    els.bigGamesList.innerHTML = '<p class="empty">No big games logged yet.</p>';
  } else {
    els.bigGamesList.innerHTML = state.bigGames
      .slice(0, 8)
      .map((game) => gameCard(game))
      .join("");
  }

  const players = Object.values(computeBigGameStats())
    .filter((player) => player.overall.games)
    .sort(
      (a, b) =>
        b.overall.points - a.overall.points ||
        b.overall.tableHits - a.overall.tableHits ||
        b.overall.sinks - a.overall.sinks,
    );

  els.bigGameLeaders.innerHTML = players.length
    ? players.slice(0, 5).map(bigGameLeaderCard).join("")
    : '<p class="empty">No big game stats yet.</p>';
}

function gameCard(game) {
  const winner = game.teams[game.winnerIndex];
  const selfSinkNote = game.selfSinkPlayer
    ? `<div class="meta-line self-sink-note">${escapeHtml(game.selfSinkPlayer)} self sank. ${escapeHtml(winner.name)} wins.</div>`
    : "";
  const deleteButton =
    game.source === "regular"
      ? `<button class="text-button danger-text" type="button" data-delete-regular="${game.id}">Remove</button>`
      : game.source === "big"
        ? `<button class="text-button danger-text" type="button" data-delete-big="${game.id}">Remove</button>`
        : "";
  const leagueDetailTarget = game.source === "league" ? ` data-view-league-game="${game.id}" tabindex="0" role="button"` : "";
  return `
    <article class="game-card"${leagueDetailTarget}>
      ${gameScoreboard(game)}
      ${selfSinkNote}
      <div class="meta-line logged-winner-line">Winner: ${escapeHtml(winner.name)} - ${formatDate(game.createdAt)}</div>
      <div class="card-actions game-history-actions">${deleteButton}</div>
    </article>
  `;
}

function statSummary(team) {
  if (team.stats.tableHits || team.stats.points || team.stats.fgOffense || team.stats.fgDefense) {
    return `${escapeHtml(team.name)}: ${team.score} score, ${team.stats.tableHits || 0} table hits, ${team.stats.sinks || 0} sinks, ${team.stats.tinks || 0} tinks`;
  }
  return `${escapeHtml(team.name)}: ${team.stats.sinks} sinks, ${team.stats.tinks} tinks`;
}

function gameScoreboard(game) {
  return `
    <div class="logged-scoreboard">
      ${game.teams.map((team, index) => loggedScoreTeam(team, index === game.winnerIndex)).join('<span class="logged-score-divider">-</span>')}
    </div>
  `;
}

function loggedScoreTeam(team, isWinner) {
  return `
    <div class="logged-score-team ${isWinner ? "winner" : "loser"}">
      <b>${team.score}</b>
      <span>${escapeHtml(team.name)}</span>
    </div>
  `;
}

function loggedGameStats(game) {
  return `
    <div class="logged-game-stats">
      ${game.teams.map(loggedTeamStats).join("")}
    </div>
  `;
}

function loggedTeamStats(team) {
  const stats = team.stats || {};
  const isLongFormat = stats.tableHits || stats.points || stats.fgOffense || stats.fgDefense || stats.fifas || stats.selfSinks;
  const items = isLongFormat
    ? [
        ["Score", team.score],
        ["Hits", stats.tableHits || 0],
        ["Sinks", stats.sinks || 0],
        ["Tinks", stats.tinks || 0],
        ["FG Off", stats.fgOffense || 0],
        ["FG Def", stats.fgDefense || 0],
        ["FIFAs", stats.fifas || 0],
        ["Self", stats.selfSinks || 0],
      ]
    : [
        ["Sinks", stats.sinks || 0],
        ["Tinks", stats.tinks || 0],
      ];
  return `
    <div class="logged-team-stats">
      <strong>${escapeHtml(team.name)}</strong>
      <div>
        ${items.map(([label, value]) => `<span class="logged-stat-chip"><b>${escapeHtml(value)}</b><small>${escapeHtml(label)}</small></span>`).join("")}
      </div>
    </div>
  `;
}

function renderBracket() {
  const tournament = activeTournament();
  if (!tournament) {
    els.bracket.innerHTML = '<section class="panel"><p class="empty">Create a tournament to see the bracket.</p></section>';
    return;
  }

  const champion = tournament.rounds.at(-1).matches[0]?.winner;
  const completedMatches = tournament.rounds.flatMap((round) => round.matches).filter((match) => match.winner && match.teamA && match.teamB).length;
  els.tournamentSummary.innerHTML = `
    <div class="summary-item"><b>${tournament.teams.length}</b><span>Teams</span></div>
    <div class="summary-item"><b>${completedMatches}</b><span>Matches</span></div>
    <div class="summary-item"><b>${escapeHtml(champion?.name || "Open")}</b><span>Champion</span></div>
  `;

  const readyMatches = readyTournamentMatches(tournament);
  const match = selectedTournamentMatch(tournament);
  const currentForm = els.bracket.querySelector(".match-form");
  const currentDraft = currentForm?.dataset.matchId === match?.id ? captureFormDraft(currentForm) : {};
  if (!readyMatches.length || !match) {
    els.bracket.innerHTML = '<section class="panel"><p class="empty">Waiting for the next matchup.</p></section>';
    return;
  }

  els.bracket.innerHTML = `
    <section class="panel tournament-match-picker">
      <label>
        Matchup
        <select data-tournament-match-select>
          ${readyMatches.map((item) => tournamentMatchOption(tournament, item, match.id)).join("")}
        </select>
      </label>
    </section>
    ${matchCard(tournament, match)}
  `;

  const form = els.bracket.querySelector(".match-form");
  restoreFormDraft(form, currentDraft);
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    await runSubmitConfirmation(
      form,
      () => logTournamentMatch(tournament.id, form.dataset.matchId, new FormData(form)),
      { success: "Logged", restoreText: "Log Tournament Game" },
    );
  });
}

function tournamentMatchOption(tournament, match, activeMatchId) {
  return `
    <option value="${match.id}" ${match.id === activeMatchId ? "selected" : ""}>
      ${escapeHtml(tournamentMatchLabel(tournament, match))}${match.winner ? " - Complete" : matchLoggedGames(match).length ? " - In Progress" : ""}
    </option>
  `;
}

function tournamentMatchLabel(tournament, match) {
  const roundNameText = tournament.rounds[match.roundIndex]?.name || `Round ${match.roundIndex + 1}`;
  return `${roundNameText}, Game ${match.matchIndex + 1}: ${match.teamA?.name || "TBD"} vs ${match.teamB?.name || "TBD"}`;
}

function matchCard(tournament, match) {
  const canLog = match.teamA && match.teamB && !match.winner;
  const pending = !match.teamA || !match.teamB;
  const seriesWins = matchSeriesWins(match);
  const winsRequired = winsRequiredForMatch(tournament, match);
  const teamsHtml = [match.teamA, match.teamB]
    .map((team) => {
      const isWinner = match.winner?.id === team?.id;
      return `<div class="team-line ${isWinner ? "winner" : ""}">
        <span>${escapeHtml(team?.name || "TBD")}</span>
        <span>${matchLoggedGames(match).length ? `${seriesWins[team?.id === match.teamA?.id ? 0 : 1]} / ${winsRequired}` : ""}</span>
      </div>`;
    })
    .join("");

  let formHtml = "";
  if (canLog) {
    formHtml = tournamentMatchForm(match);
  }

  return `
    <article class="match-card ${pending ? "pending" : ""}">
      <strong>${escapeHtml(tournamentMatchLabel(tournament, match))}</strong>
      ${teamsHtml}
      ${matchLoggedGames(match).length ? `<div class="meta-line">${seriesWins[0]}-${seriesWins[1]} series${match.winner ? ` - ${escapeHtml(match.winner.name)} advances` : ""}</div>` : ""}
      ${formHtml}
    </article>
  `;
}

function tournamentMatchForm(match, leagueMode = false) {
  return `
    <form class="match-form tournament-big-form" data-match-id="${match.id}">
      <p class="score-helper">Track the scoring plays first. Final scores are at the bottom and still update automatically, or you can type them manually.</p>
      <div class="match-player-stats">
        ${tournamentPlayerStatsForm(match, leagueMode)}
      </div>
      <input type="hidden" name="selfSinkPlayer" value="" />
      <input type="hidden" name="selfSinkTeam" value="" />
      <div class="score-grid score-grid-bottom">
        <label>
          ${escapeHtml(match.teamA.name)} Score
          <input name="teamAScore" type="number" min="0" value="0" required />
        </label>
        <label>
          ${escapeHtml(match.teamB.name)} Score
          <input name="teamBScore" type="number" min="0" value="0" required />
        </label>
      </div>
      <button class="primary-button" type="submit">Log Tournament Game</button>
    </form>
  `;
}

function tournamentPlayerStatsForm(match, leagueMode = false) {
  let playerNumber = 1;
  const sinkAutoWin = leagueMode && leagueScoringRules().sinkAutoWin;
  const teamAPlayers = match.teamA.players
    .map((player, index) => staticBigPlayerStatCard(player, `tournamentPlayer${index + 1}`, playerNumber++, 0, sinkAutoWin, leagueMode))
    .join("");
  const teamBPlayers = match.teamB.players
    .map((player, index) => staticBigPlayerStatCard(player, `tournamentPlayer${match.teamA.players.length + index + 1}`, playerNumber++, 1, sinkAutoWin, leagueMode))
    .join("");

  return `
    <section class="regular-team-group">
      <h3>${escapeHtml(match.teamA.name)}</h3>
      ${teamAPlayers}
    </section>
    <section class="regular-team-group">
      <h3>${escapeHtml(match.teamB.name)}</h3>
      ${teamBPlayers}
    </section>
  `;
}

function logTournamentMatch(tournamentId, matchId, form) {
  const tournament = state.tournaments.find((item) => item.id === tournamentId);
  const match = tournament.rounds.flatMap((round) => round.matches).find((item) => item.id === matchId);
  if (!match || match.winner) return;

  const game = readTournamentGameForm(form, match, tournament.id);
  if (rejectUndecidedGame(game)) return false;
  const seriesComplete = addTournamentGameToMatch(tournament, match, game);
  if (seriesComplete) {
    advanceWinner(tournament, match);
    advanceByes(tournament);
  }
  tournament.activeMatchId = playableTournamentMatches(tournament)[0]?.id || match.id;
  saveState();
  render();
}

function addTournamentGameToMatch(tournament, match, game) {
  match.games = matchLoggedGames(match);
  match.games.push(game);
  match.game = game;
  const seriesWins = matchSeriesWins(match);
  const winsRequired = winsRequiredForMatch(tournament, match);
  if (seriesWins[game.winnerIndex] >= winsRequired) {
    match.winner = game.winnerIndex === 0 ? match.teamA : match.teamB;
    return true;
  }
  return false;
}

function advanceWinner(tournament, match) {
  const nextRound = tournament.rounds[match.roundIndex + 1];
  if (!nextRound) return;
  const nextMatch = nextRound.matches[Math.floor(match.matchIndex / 2)];
  const slot = match.matchIndex % 2 === 0 ? "teamA" : "teamB";
  nextMatch[slot] = match.winner;
}

function advanceByes(tournament) {
  tournament.rounds[0].matches.forEach((match) => {
    if (!match.winner && ((match.teamA && !match.teamB) || (!match.teamA && match.teamB))) {
      match.winner = match.teamA || match.teamB;
      advanceWinner(tournament, match);
    }
  });
}

function renderMatchHistory() {
  const tournament = activeTournament();
  if (!tournament) {
    els.tournamentMatchesList.innerHTML = '<p class="empty">No tournament selected.</p>';
    return;
  }

  const games = tournament.rounds.flatMap((round) => round.matches.flatMap(matchLoggedGames));
  if (!games.length) {
    els.tournamentMatchesList.innerHTML = '<p class="empty">No tournament matches logged yet.</p>';
    return;
  }

  els.tournamentMatchesList.innerHTML = games
    .slice()
    .reverse()
    .map((game) => gameCard(game))
    .join("");
}

function renderLeagues() {
  if (!currentUser) {
    els.leagueTabInviteForm?.classList.add("hidden");
    els.leagueSearchInput?.closest(".league-search-field")?.classList.add("hidden");
    els.leagueList.innerHTML = '<p class="empty">Sign in to view leagues.</p>';
    return;
  }

  renderLeagueTabInviteForm();
  els.leagueSearchInput?.closest(".league-search-field")?.classList.toggle("hidden", !leagueCache.length);
  if (els.leagueSearchInput && els.leagueSearchInput.value !== leagueSearchQuery) els.leagueSearchInput.value = leagueSearchQuery;
  const leagues = filteredLeagues();
  els.leagueList.innerHTML = leagues.length
    ? leagues.map(leagueCard).join("")
    : leagueCache.length
      ? '<section class="panel"><p class="empty">No leagues match that search.</p></section>'
      : '<section class="panel"><p class="empty">No leagues yet. Create one to get started.</p></section>';
}

function filteredLeagues() {
  const query = cleanText(leagueSearchQuery).toLowerCase();
  if (!query) return leagueCache;
  return leagueCache.filter((league) => `${league.name || ""} ${league.description || ""}`.toLowerCase().includes(query));
}

function renderLeagueTabInviteForm() {
  if (!els.leagueTabInviteForm) return;
  const myLeagues = leagueCache.filter((league) => myLeagueMember(league.id));
  els.leagueTabInviteForm.classList.toggle("hidden", !myLeagues.length);
  const select = els.leagueTabInviteForm.querySelector('[name="leagueId"]');
  if (!select) return;
  const selected = select.value || activeLeagueId || myLeagues[0]?.id || "";
  select.innerHTML = myLeagues.map((league) => `<option value="${league.id}">${escapeHtml(league.name)}</option>`).join("");
  select.value = myLeagues.some((league) => league.id === selected) ? selected : myLeagues[0]?.id || "";
}

function renderFriends() {
  const friends = acceptedFriends();
  document.querySelector("#friendsBadge")?.classList.add("hidden");
  renderFriendInviteTools();

  els.friendsList.innerHTML = friends.length
    ? friends.map(friendRow).join("")
    : '<p class="empty">No friends added yet.</p>';
}

function renderFriendInviteTools() {
  if (!els.friendQrBox || !els.toggleFriendQrBtn) return;
  const link = friendInviteLink();
  els.toggleFriendQrBtn.textContent = showingFriendQr ? "Hide QR Code" : "Show QR Code";
  els.friendQrBox.classList.toggle("hidden", !showingFriendQr);
  els.friendQrBox.innerHTML = showingFriendQr
    ? `<img src="${qrCodeUrl(link)}" alt="QR code to add ${escapeHtml(currentPublicName())}" /><span>Scan to add ${escapeHtml(currentPublicName())}</span>`
    : "";
}

function renderNotifications() {
  const actionNotifications = [
    ...pendingLeagueInvites().map((invite) => ({ actionType: "league_invite", actionId: `league:${invite.id}`, created_at: invite.created_at, data: invite })),
    ...pendingIncomingFriendRequests().map((request) => ({ actionType: "friend_request", actionId: `friend:${request.id}`, created_at: request.created_at, data: request })),
  ].filter((item) => !dismissedActionNotifications().includes(item.actionId));
  const passiveNotifications = notificationCache.filter((notification) => {
    if (!["friend_request", "league_invite"].includes(notification.type)) return true;
    const title = notification.title?.toLowerCase() || "";
    return title !== "new friend request" && title !== "league invite";
  });
  const rows = [...actionNotifications, ...passiveNotifications].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  const unreadCount = notificationCache.filter((notification) => !notification.read_at).length + actionNotifications.length;
  updateProfileTabBadge(unreadCount);
  const notificationsBadge = document.querySelector("#notificationsBadge");
  if (notificationsBadge) {
    notificationsBadge.textContent = unreadCount;
    notificationsBadge.classList.toggle("hidden", unreadCount === 0);
  }
  updatePushButton();
  if (!els.notificationList) return;
  els.notificationList.innerHTML = rows.length
    ? rows.map((item) => (item.actionType ? actionNotificationRow(item) : notificationRow(item))).join("")
    : '<p class="empty">No notifications yet.</p>';
}

function updateProfileTabBadge(count = 0) {
  const profileBadge = document.querySelector("#profileTabBadge");
  if (!profileBadge) return;
  const total = Math.max(0, Number(count) || 0) + (shouldShowPreferredPartnerReminder() ? 1 : 0);
  profileBadge.textContent = total > 99 ? "99+" : String(total);
  profileBadge.classList.toggle("hidden", total === 0);
}

function actionNotificationRow(item) {
  if (item.actionType === "league_invite") return leagueInviteNotificationRow(item.data);
  return friendRequestNotificationRow(item.data);
}

async function dismissNotificationAction(button, action) {
  const row = button.closest(".notification-row");
  row?.classList.add("is-dismissing");
  await new Promise((resolve) => window.setTimeout(resolve, 240));
  await action();
  renderNotifications();
}

function notificationRow(notification) {
  const league = leagueCache.find((item) => item.id === notification.league_id);
  const image = cleanText(notification.image_url);
  return `
    <article class="notification-row ${notification.read_at ? "" : "unread"} ${image ? "has-image" : ""}" data-notification-target="${escapeHtml(notification.link_target || "notifications")}">
      ${image ? `<img class="notification-badge-image" src="${escapeHtml(image)}" alt="" />` : ""}
      <div>
        <strong>${escapeHtml(notification.title)}</strong>
        <span>${escapeHtml(notification.message)}</span>
        <small>${escapeHtml(league?.name || notification.typeLabel || notificationTypeLabel(notification.type))} - ${formatDate(notification.created_at)}</small>
      </div>
    </article>
  `;
}

function notificationTypeLabel(type) {
  return {
    achievement: "Achievement",
    friend_request: "Friend Request",
    league_invite: "League Invite",
    ranking: "Ranking Update",
  }[type] || "Notification";
}

function pendingIncomingFriendRequests() {
  const email = currentUser?.email?.toLowerCase();
  return friendRequestCache.filter(
    (request) =>
      request.status === "pending" &&
      request.requester_id !== currentUser?.id &&
      (request.recipient_id === currentUser?.id || request.recipient_email?.toLowerCase() === email),
  );
}

function pendingLeagueInvites() {
  const email = currentUser?.email?.toLowerCase();
  return leagueMemberCache.filter((member) => member.email?.toLowerCase() === email && !member.user_id);
}

function acceptedFriends() {
  return friendRequestCache.filter(
    (request) =>
      request.status === "accepted" &&
      (request.requester_id === currentUser?.id || request.recipient_id === currentUser?.id || request.recipient_email?.toLowerCase() === currentUser?.email?.toLowerCase()),
  );
}

function leagueInviteRow(member) {
  const league = leagueCache.find((item) => item.id === member.league_id);
  return `
    <article class="friend-row">
      <div>
        <strong>${escapeHtml(league?.name || "League Invite")}</strong>
        <span>${escapeHtml(league?.description || "You were invited.")}</span>
      </div>
      <div class="friend-actions">
        <button class="text-button" type="button" data-league-invite-accept="${member.id}">Accept</button>
        <button class="text-button danger-text" type="button" data-league-invite-deny="${member.id}">Deny</button>
      </div>
    </article>
  `;
}

function leagueInviteNotificationRow(member) {
  const league = leagueCache.find((item) => item.id === member.league_id);
  return `
    <article class="notification-row unread">
      <div>
        <strong>League invite</strong>
        <span>${escapeHtml(league?.name || "You were invited to a league.")}</span>
        <small>${formatDate(member.created_at)}</small>
      </div>
      <div class="friend-actions">
        <button class="text-button" type="button" data-league-invite-accept="${member.id}">Accept</button>
        <button class="text-button danger-text" type="button" data-league-invite-deny="${member.id}">Deny</button>
      </div>
    </article>
  `;
}

function friendRequestRow(request) {
  const name = publicFriendRequestName(request);
  return `
    <article class="friend-row">
      <div>
        <strong>${escapeHtml(name)}</strong>
        <span>Wants to add you.</span>
      </div>
      <div class="friend-actions">
        <button class="text-button" type="button" data-friend-accept="${request.id}">Accept</button>
        <button class="text-button danger-text" type="button" data-friend-deny="${request.id}">Deny</button>
      </div>
    </article>
  `;
}

function friendRequestNotificationRow(request) {
  const name = publicFriendRequestName(request);
  return `
    <article class="notification-row unread">
      <div>
        <strong>Friend request</strong>
        <span>${escapeHtml(name)} wants to add you.</span>
        <small>${formatDate(request.created_at)}</small>
      </div>
      <div class="friend-actions">
        <button class="text-button" type="button" data-friend-accept="${request.id}">Accept</button>
        <button class="text-button danger-text" type="button" data-friend-deny="${request.id}">Deny</button>
      </div>
    </article>
  `;
}

function friendRow(request) {
  const friend = friendInfo(request);
  const stats = localStatsForPlayer(friend.name);
  const selected = selectedFriendRequestId === request.id;
  const confirming = confirmingUnfriendRequestId === request.id;
  const myLeagues = leagueCache.filter((league) => myLeagueMember(league.id));
  const sentInvite = friend.userId
    ? myLeagues.find((league) => sentFriendLeagueInviteKeys.has(friendLeagueInviteKey(request.id, league.id)))
    : null;
  const inviteableLeagues = friend.userId
    ? myLeagues.filter((league) => !leagueMembers(league.id).some((member) => member.user_id === friend.userId))
    : [];
  const inviteButton = sentInvite
    ? `<button class="small-button secondary-button" type="button" disabled>Sent</button>`
    : inviteableLeagues.length
    ? `<button class="small-button secondary-button" type="button" data-invite-friend-league="${request.id}">Invite to League</button>`
    : "";
  return `
    <button class="friend-row friend-card ${selected ? "selected" : ""}" type="button" data-friend-card="${request.id}">
      <div>
        <strong>${escapeHtml(friend.name)}</strong>
        <span>Tap for stats</span>
      </div>
      ${
        selected
          ? `
            <div class="profile-stat-grid">
              <div><b>${stats.games}</b><span>Games</span></div>
              <div><b>${stats.wins}-${stats.losses}</b><span>Record</span></div>
              <div><b>${formatPercent(winPercent(stats))}</b><span>Win %</span></div>
              <div><b>${stats.sinks}</b><span>Sinks</span></div>
              <div><b>${stats.tinks}</b><span>Tinks</span></div>
              <div><b>${stats.fifas}</b><span>FIFAs</span></div>
            </div>
            ${
              confirming
                ? `<div class="friend-confirm"><span>Are you sure?</span><div class="friend-actions"><button class="small-button danger-button" type="button" data-unfriend-confirm="${request.id}">Yes</button><button class="small-button secondary-button" type="button" data-unfriend-cancel="${request.id}">Cancel</button></div></div>`
                : `<div class="friend-actions friend-actions-stacked"><button class="primary-button roster-profile-button" type="button" data-friend-profile="${request.id}">See Profile</button>${inviteButton}<button class="small-button danger-button" type="button" data-unfriend="${request.id}">Unfriend</button></div>`
            }
          `
          : ""
      }
    </button>
  `;
}

function localStatsForPlayer(playerName) {
  return computePlayerStats()[profileKey(playerName)]?.overall || emptyBucket();
}

function friendInfo(request) {
  const isSender = request.requester_id === currentUser?.id;
  return {
    name: isSender ? cleanText(request.recipient_name) || "Friend" : cleanText(request.requester_name) || "Friend",
    email: isSender ? request.recipient_email : request.requester_email,
    userId: isSender ? request.recipient_id : request.requester_id,
  };
}

function publicFriendRequestName(request) {
  return cleanText(request.requester_name) || "A player";
}

async function openFriendProfile(requestId) {
  const request = friendRequestCache.find((item) => item.id === requestId);
  if (!request) return;
  const friend = friendInfo(request);
  const cloudProfile = await loadFriendPublicProfile(friend.userId);
  const name = cleanText(cloudProfile?.nickname || friend.name || "Friend");
  const code = normalizePlayerCode(cloudProfile?.player_code);
  const stats = localStatsForPlayer(friend.name);
  const statItems = [
    ["Games", stats.games],
    ["Record", `${stats.wins}-${stats.losses}`],
    ["Win %", formatPercent(winPercent(stats))],
    ["Current Streak", streakLabel(stats)],
    ["Score", stats.points],
    ["Table Hits", stats.tableHits],
    ["Sinks", stats.sinks],
    ["Tinks", stats.tinks],
    ["FG Offense", stats.fgOffense],
    ["FG Defense", stats.fgDefense],
    ["FIFAs", stats.fifas],
    ["Self Sinks", stats.selfSinks],
    ["Tourney Record", `${stats.tournamentWins || 0}-${stats.tournamentLosses || 0}`],
  ];

  els.rosterProfileTitle.textContent = name;
  els.rosterProfileContent.innerHTML = `
    <article class="profile-card roster-profile-card">
      <div class="profile-identity">
        <span class="profile-cup-badge" style="--cup-color:${escapeHtml(cloudProfile?.cup_color || "#d71920")}">${cupSvg()}</span>
        <div>
          <strong>${escapeHtml(name)}</strong>
          <span>${escapeHtml(friend.name === name ? "Friend" : friend.name)}</span>
          ${code ? `<span class="player-code roster-player-code">${escapeHtml(code)}</span>` : ""}
        </div>
      </div>
      <div class="profile-stat-grid">
        ${statItems.map(([label, value]) => `<div><b>${escapeHtml(value)}</b><span>${escapeHtml(label)}</span></div>`).join("")}
      </div>
    </article>
  `;
  els.rosterProfileModal.classList.remove("hidden");
  els.rosterProfileModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

async function loadFriendPublicProfile(userId) {
  if (!authClient || !userId) return null;
  const { data, error } = await authClient
    .from("player_profiles")
    .select("user_id, player_code, nickname, cup_color")
    .eq("user_id", userId)
    .limit(1)
    .maybeSingle();
  if (error) {
    console.warn(error);
    return null;
  }
  return data;
}

function friendLeagueInviteKey(requestId, leagueId) {
  return `${requestId}:${leagueId}`;
}

function leagueCard(league) {
  const members = leagueMembers(league.id);
  const capacity = leagueMemberCapacity(league.id);
  const role = myLeagueMember(league.id)?.role || "";
  const isMember = Boolean(role);
  const isInAnotherLeague = myActiveLeagueMemberships().some((member) => member.league_id !== league.id);
  const requested = Boolean(myLeagueJoinRequest(league.id));
  const isFull = members.length >= capacity;
  const action = isMember
    ? ""
    : isInAnotherLeague
      ? ""
    : requested
      ? `<button class="small-button secondary-button league-card-action" type="button" disabled>Requested</button>`
      : league.privacy === "open"
        ? `<button class="small-button league-card-action" type="button" data-join-league="${league.id}" ${isFull ? "disabled" : ""}>${isFull ? "Full" : "Join"}</button>`
        : `<button class="small-button secondary-button league-card-action" type="button" data-request-league="${league.id}" ${isFull ? "disabled" : ""}>${isFull ? "Full" : "Request to Join?"}</button>`;
  return `
    <article class="league-card-button ${isMember ? "league-card-member" : ""}">
      <button class="league-card-main" type="button" data-open-league="${league.id}">
        ${cubeBadge(league)}
        <span>
          <strong>${escapeHtml(league.name)}</strong>
          <small>${escapeHtml(league.description || "No description")} </small>
          <em>${league.privacy === "invite" ? "Invite Only" : "Open"} - ${isMember ? `${members.length}/${capacity} - Tap to enter` : requested ? "Request pending" : isInAnotherLeague ? "Leave your league to join" : "Join to view data"}${leagueHasPlus(league.id) ? ` - ${leaguePlanLabel(league.id)}` : ""}${role ? ` - ${displayRole(role, league.id)}` : ""}</em>
        </span>
      </button>
      ${action}
    </article>
  `;
}

function renderLeagueDetails() {
  const league = activeLeague();
  if (!league) return;
  const members = leagueMembers();
  const member = myLeagueMember();
  const isMember = Boolean(member);
  const role = member?.role || "";
  const canManage = canManageActiveLeague();
  const canLog = canLogActiveLeagueGames();
  const canInvite = canInviteActiveLeague();
  const isOwner = isActiveLeagueOwner();
  els.backToLeaguesBtn.classList.toggle("hidden", isMember);
  const guestTabs = ["stats", "rankings"];
  if (leagueDetailTab === "invite") leagueDetailTab = "stats";
  if (leagueDetailTab === "history") leagueDetailTab = "past";
  if (!isMember && !guestTabs.includes(leagueDetailTab)) leagueDetailTab = "stats";

  els.leagueDetailTabs.forEach((tab) => {
    const tabName = tab.dataset.leagueDetailTab;
    const managerOnly = false;
    const loggerOnly = false;
    const guestHidden = !isMember && !guestTabs.includes(tabName);
    tab.classList.toggle("hidden", guestHidden);
    tab.classList.toggle("active", tabName === leagueDetailTab);
    tab.disabled = guestHidden || (managerOnly && !canManage) || (loggerOnly && !canLog);
  });
  els.leagueDetailPanels.forEach((panel) => {
    if (panel.id === "leagueRulesEditPanel") {
      panel.classList.toggle("hidden", !canManage);
      panel.classList.toggle("active", canManage && leagueDetailTab === "rulesEdit");
      return;
    }
    const tabName = panel.id.replace(/^league/, "").replace(/Panel$/, "");
    const normalizedTabName = tabName.charAt(0).toLowerCase() + tabName.slice(1);
    const guestHidden = !isMember && !guestTabs.includes(normalizedTabName);
    panel.classList.toggle("hidden", guestHidden);
    panel.classList.toggle("active", !guestHidden && panel.id === `league${capitalize(leagueDetailTab)}Panel`);
  });
  if (leagueDetailTab === "rulesEdit" && canManage) {
    els.leagueRulesEditForm.elements.useAppRules.checked = !cleanText(league.rules);
    els.leagueRulesEditForm.elements.sinkAutoWin.checked = Boolean(league.sink_auto_win);
    els.leagueRulesEditForm.elements.fifaMultiplier.checked = Boolean(league.fifa_multiplier);
    syncLeagueScoringEditor(els.leagueRulesEditForm, league);
    els.leagueRulesEditForm.elements.rules.value = league.rules || "";
    toggleLeagueRulesFields(els.leagueRulesEditForm);
  }

  els.leagueDetailHero.innerHTML = `
    <div class="league-head">
      ${cubeBadge(league)}
      <div>
        <h2>${escapeHtml(league.name)}</h2>
        <p>${escapeHtml(league.description || "No description yet.")}</p>
        <div class="meta-line">${member ? `${members.length}/${leagueMemberCapacity(league.id)} members` : "Join this league to view league data"} - ${league.privacy === "invite" ? "Invite Only" : "Open"}${leagueHasPlus(league.id) ? ` - ${leaguePlanLabel(league.id)}` : ""}${role ? ` - Your role: ${displayRole(role, league.id)}` : ""}</div>
      </div>
    </div>
  `;

  renderLeagueGames();
  renderLeagueTournaments();
  renderLeagueStats();
  renderLeagueStatsTable();
  renderLeagueRankings();
  renderLeaguePast();
  renderLeagueChat();
  renderLeagueChatBadge();
  renderLeagueSettings();
  renderLeagueMembers();
  renderLeagueInviteTools();
}

function renderLeagueGames() {
  const canLog = canLogActiveLeagueGames();
  els.leagueGameForm.classList.toggle("hidden", !canLog);
  renderGamePointButtons();
  buildLeagueGamePlayerCards();
  const games = leagueGames();
  els.leagueQuickRematchBtn.disabled = !games.length;
  els.leagueGameHistory.innerHTML = games.length
    ? games.map((game) => gameCard(game)).join("")
    : '<p class="empty">No league games logged yet.</p>';
  const editingGame = editingLeagueGameId ? games.find((game) => game.id === editingLeagueGameId) : null;
  if (editingGame && canEditActiveLeagueGames()) {
    populateLeagueGameForm(editingGame);
  } else if (editingLeagueGameId) {
    resetLeagueGameForm();
  }
}

function leagueSeasons() {
  return leagueSeasonCache
    .filter((season) => season.league_id === activeLeagueId)
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
}

function activeLeagueSeason(leagueId = activeLeagueId) {
  return leagueSeasonCache.find((season) => season.league_id === leagueId && season.status === "active") || null;
}

function scheduledLeagueSeasons(leagueId = activeLeagueId) {
  return leagueSeasonCache
    .filter((season) => season.league_id === leagueId && season.status === "scheduled")
    .sort((a, b) => new Date(a.starts_at || a.created_at) - new Date(b.starts_at || b.created_at));
}

function archivedLeagueSeasons() {
  return leagueSeasons().filter((season) => season.status === "archived");
}

function canControlLeagueSeasons() {
  return isActiveLeagueOwner() && leagueHasMax(activeLeagueId);
}

async function startLeagueSeasonNow(seasonId = "") {
  if (!canControlLeagueSeasons()) return;
  const active = activeLeagueSeason();
  if (active) {
    alert("End the current season before starting another one.");
    return;
  }
  const fallbackName = `Season ${leagueSeasons().length + 1}`;
  const scheduled = scheduledLeagueSeasons().find((season) => !seasonId || season.id === seasonId) || null;
  const payload = scheduled
    ? { status: "active", starts_at: new Date().toISOString(), ended_at: null }
    : {
        league_id: activeLeagueId,
        name: fallbackName,
        status: "active",
        starts_at: new Date().toISOString(),
        created_by: currentUser.id,
      };
  const query = scheduled
    ? authClient.from("league_seasons").update(payload).eq("id", scheduled.id).eq("league_id", activeLeagueId)
    : authClient.from("league_seasons").insert(payload);
  const { error } = await query;
  if (error) {
    alert(error.message);
    return;
  }
  const ownerName = cleanText(myLeagueMember()?.nickname || myLeagueMember()?.display_name || myProfileNickname() || "The Owner");
  const seasonName = scheduled?.name || fallbackName;
  await createLeagueChatMessage(activeLeagueId, `${ownerName} has started ${seasonName}.`, "system", {
    seasonId: scheduled?.id || null,
    seasonName,
    seasonStatus: "active",
  });
  await loadLeagueData();
}

async function endActiveLeagueSeason() {
  if (!canControlLeagueSeasons()) return;
  const season = activeLeagueSeason();
  if (!season) return;
  const { error } = await authClient
    .from("league_seasons")
    .update({ status: "archived", ended_at: new Date().toISOString() })
    .eq("id", season.id)
    .eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  const ownerName = cleanText(myLeagueMember()?.nickname || myLeagueMember()?.display_name || myProfileNickname() || "The Owner");
  await createLeagueChatMessage(activeLeagueId, `${ownerName} ended ${season.name}. The season is now archived.`, "system", {
    seasonId: season.id,
    seasonName: season.name,
    seasonStatus: "archived",
  });
  await loadLeagueData();
}

async function scheduleLeagueSeason(form) {
  if (!canControlLeagueSeasons()) return;
  const name = cleanText(form.get("seasonName")) || `Season ${leagueSeasons().length + 1}`;
  const date = cleanText(form.get("seasonDate"));
  const endDate = cleanText(form.get("seasonEndDate"));
  const startsAt = date ? new Date(date).toISOString() : null;
  const scheduledEndsAt = endDate ? new Date(endDate).toISOString() : null;
  if (!startsAt || Number.isNaN(new Date(startsAt).getTime())) {
    alert("Choose a valid planned start date.");
    return;
  }
  if (scheduledEndsAt && new Date(scheduledEndsAt) <= new Date(startsAt)) {
    alert("The planned end needs to be after the planned start.");
    return;
  }
  const existing = scheduledLeagueSeasons()[0] || null;
  const payload = {
    league_id: activeLeagueId,
    created_by: currentUser.id,
    name,
    status: "scheduled",
    starts_at: startsAt,
    scheduled_ends_at: scheduledEndsAt,
  };
  const query = existing
    ? authClient.from("league_seasons").update(payload).eq("id", existing.id).eq("league_id", activeLeagueId)
    : authClient.from("league_seasons").insert(payload);
  const { error } = await query;
  if (error) {
    alert(error.message);
    return;
  }
  const scheduleWindow = `to start ${formatScheduledDateTime(startsAt)}${scheduledEndsAt ? ` and end ${formatScheduledDateTime(scheduledEndsAt)}` : ""}`;
  await createLeagueChatMessage(activeLeagueId, `${name} ${existing ? "schedule updated" : "scheduled"} ${scheduleWindow}.`, "system", {
    seasonId: existing?.id || null,
    seasonName: name,
    seasonStatus: "scheduled",
    startsAt,
    scheduledEndsAt,
  });
  await loadLeagueData();
}

async function cancelScheduledLeagueSeason(seasonId) {
  if (!canControlLeagueSeasons() || !seasonId) return;
  const season = scheduledLeagueSeasons().find((item) => item.id === seasonId);
  if (!season) return;
  const { error } = await authClient.from("league_seasons").delete().eq("id", season.id).eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  await createLeagueChatMessage(activeLeagueId, `${season.name} was removed from the season schedule.`, "system", {
    seasonName: season.name,
    seasonStatus: "cancelled",
  });
  await loadLeagueData();
}

function unfinishedLeagueTournamentsForSeason(seasonId) {
  if (!seasonId) return [];
  return leagueTournaments().filter((tournament) => tournament.seasonId === seasonId && playableTournamentMatches(tournament).length);
}

function dateTimeLocalValue(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

async function scheduleLeagueMatchOrTournament(form) {
  if (!canControlLeagueSeasons()) return;
  const scheduleType = cleanText(form.get("scheduleType")) === "tournament" ? "tournament" : "match";
  const title = cleanText(form.get("title"));
  const date = cleanText(form.get("date"));
  const details = cleanText(form.get("details"));
  if (!title || !date) return;
  const scheduledDate = new Date(date);
  if (Number.isNaN(scheduledDate.getTime())) return;
  const scheduledAt = scheduledDate.toISOString();
  const typeLabel = scheduleType === "tournament" ? "Tournament" : "Match";
  const eventPayload = { title, date: scheduledAt, details, scheduleType };
  const message = `${typeLabel} scheduled: ${title} - ${formatScheduledDateTime(scheduledAt)}${details ? `: ${details}` : ""}`;
  if (editingLeagueScheduleEventId) {
    const existing = leagueChatMessages().find(
      (item) => item.id === editingLeagueScheduleEventId && item.type === "event",
    );
    if (!existing) {
      resetLeagueScheduleEventForm();
      return;
    }
    const { error } = await authClient
      .from("league_chat_messages")
      .update({ message, payload: eventPayload })
      .eq("id", existing.id)
      .eq("league_id", activeLeagueId);
    if (error) {
      alert(error.message);
      return;
    }
  } else {
    await createLeagueChatMessage(activeLeagueId, message, "event", eventPayload);
  }
  resetLeagueScheduleEventForm();
  await loadLeagueData();
}

function editScheduledLeagueEvent(messageId) {
  if (!canControlLeagueSeasons()) return;
  const event = leagueChatMessages().find((message) => message.id === messageId && message.type === "event");
  if (!event || !els.leagueScheduleForm) return;
  const payload = event.payload || {};
  editingLeagueScheduleEventId = event.id;
  els.leagueScheduleForm.elements.scheduleType.value = payload.scheduleType === "tournament" ? "tournament" : "match";
  els.leagueScheduleForm.elements.title.value = payload.title || "";
  els.leagueScheduleForm.elements.date.value = dateTimeLocalValue(payload.date);
  els.leagueScheduleForm.elements.details.value = payload.details || "";
  if (els.saveLeagueScheduleBtn) els.saveLeagueScheduleBtn.textContent = "Save Changes";
  els.cancelLeagueScheduleEditBtn?.classList.remove("hidden");
  els.leagueScheduleForm.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetLeagueScheduleEventForm() {
  editingLeagueScheduleEventId = "";
  els.leagueScheduleForm?.reset();
  if (els.saveLeagueScheduleBtn) els.saveLeagueScheduleBtn.textContent = "Schedule";
  els.cancelLeagueScheduleEditBtn?.classList.add("hidden");
}

async function cancelScheduledLeagueEvent(messageId) {
  if (!canControlLeagueSeasons() || !messageId) return;
  const event = leagueChatMessages().find((message) => message.id === messageId && message.type === "event");
  if (!event) return;
  const { error } = await authClient
    .from("league_chat_messages")
    .delete()
    .eq("id", event.id)
    .eq("league_id", activeLeagueId);
  if (error) {
    alert(error.message);
    return;
  }
  if (editingLeagueScheduleEventId === event.id) resetLeagueScheduleEventForm();
  await loadLeagueData();
}

async function deleteArchivedLeagueSeason(seasonId) {
  if (!canControlLeagueSeasons() || !seasonId) return;
  const season = archivedLeagueSeasons().find((item) => item.id === seasonId);
  if (!season) return;
  const { error } = await authClient
    .from("league_seasons")
    .delete()
    .eq("id", season.id)
    .eq("league_id", activeLeagueId)
    .eq("status", "archived");
  if (error) {
    alert(error.message);
    return;
  }
  await loadLeagueData();
}

function renderLeaguePast() {
  const isMax = leagueHasMax(activeLeagueId);
  const ownerControls = canControlLeagueSeasons();
  const active = activeLeagueSeason();
  const scheduledSeasons = scheduledLeagueSeasons();
  const scheduledEvents = leagueChatMessages().filter((message) => message.type === "event");
  if (editingLeagueScheduleEventId && !scheduledEvents.some((message) => message.id === editingLeagueScheduleEventId)) {
    resetLeagueScheduleEventForm();
  }
  els.leagueSeasonLock?.classList.toggle("hidden", isMax);
  if (els.leagueSeasonLock) {
    els.leagueSeasonLock.innerHTML = `
      <strong>Seasons are a Leagues MAX feature.</strong>
      <span>Track active seasons, schedule matchups and tournaments, then archive season history cleanly.</span>
      ${isActiveLeagueOwner() ? '<button class="small-button max-plan-button plan-upgrade-button" type="button" data-season-max-upgrade>Upgrade to Leagues MAX</button>' : ""}
    `;
  }
  els.leagueSeasonTools?.classList.toggle("hidden", !isMax);
  els.openPastSeasonsBtn?.classList.toggle("hidden", !isMax);
  els.leagueGameHistory?.classList.toggle("hidden", !isMax);
  if (!isMax) return;

  if (els.leagueSeasonStatus) {
    els.leagueSeasonStatus.innerHTML = active
      ? `<strong>${escapeHtml(active.name)}</strong><span>Active since ${formatDate(active.starts_at || active.created_at)}</span>`
      : `<strong>No active season</strong><span>${scheduledSeasons.length ? `${scheduledSeasons.length} scheduled season${scheduledSeasons.length === 1 ? "" : "s"}` : "Start one when your league is ready."}</span>`;
  }
  els.leagueSeasonOwnerControls?.classList.toggle("hidden", !ownerControls);
  els.leagueSeasonScheduleForm?.classList.toggle("hidden", !ownerControls);
  els.leagueScheduleForm?.classList.toggle("hidden", !ownerControls);
  if (els.startLeagueSeasonBtn) els.startLeagueSeasonBtn.disabled = Boolean(active);
  if (els.endLeagueSeasonBtn) els.endLeagueSeasonBtn.disabled = !active;
  if (els.leagueSeasonScheduleForm && ownerControls) {
    const scheduled = scheduledSeasons[0] || null;
    els.leagueSeasonScheduleForm.elements.seasonName.value = scheduled?.name || "";
    els.leagueSeasonScheduleForm.elements.seasonDate.value = dateTimeLocalValue(scheduled?.starts_at);
    els.leagueSeasonScheduleForm.elements.seasonEndDate.value = dateTimeLocalValue(scheduled?.scheduled_ends_at);
    const submit = els.leagueSeasonScheduleForm.querySelector('[type="submit"]');
    if (submit) submit.textContent = scheduled ? "Update Schedule" : "Save Schedule";
  }
  if (els.leagueScheduledList) {
    const seasonRows = scheduledSeasons.map((season) => seasonScheduleCard(season));
    const eventRows = scheduledEvents.map(scheduleEventCard);
    els.leagueScheduledList.innerHTML = seasonRows.length || eventRows.length
      ? [...seasonRows, ...eventRows].join("")
      : '<p class="empty">No scheduled seasons, matches, or tournaments yet.</p>';
  }
  if (els.pastSeasonsList) {
    const archived = archivedLeagueSeasons();
    els.pastSeasonsList.innerHTML = archived.length
      ? archived.map(archivedSeasonCard).join("")
      : '<p class="empty">No archived seasons yet.</p>';
  }
}

function seasonScheduleCard(season) {
  const ownerActions = canControlLeagueSeasons()
    ? `<div class="season-schedule-actions">
        <button class="small-button export-button" type="button" data-start-scheduled-season="${season.id}">Start Now</button>
        <button class="small-button danger-button" type="button" data-cancel-scheduled-season="${season.id}">Cancel</button>
      </div>`
    : "";
  return `
    <article class="season-schedule-card">
      <div>
        <strong>${escapeHtml(season.name)}</strong>
        <span>Planned start${season.starts_at ? ` - ${formatDate(season.starts_at)}` : " not set"}</span>
        ${season.scheduled_ends_at ? `<small>Planned end - ${formatDate(season.scheduled_ends_at)}</small>` : ""}
      </div>
      <div>
        <b>Scheduled</b>
        ${ownerActions}
      </div>
    </article>
  `;
}

function scheduleEventCard(message) {
  const payload = message.payload || {};
  const type = payload.scheduleType === "tournament" ? "Tournament" : "Match";
  const ownerActions = canControlLeagueSeasons()
    ? `<div class="season-schedule-actions">
        <button class="small-button secondary-button" type="button" data-edit-scheduled-event="${message.id}">Edit</button>
        <button class="small-button danger-button" type="button" data-cancel-scheduled-event="${message.id}">Cancel</button>
      </div>`
    : "";
  return `
    <article class="season-schedule-card">
      <div>
        <strong>${escapeHtml(payload.title || message.message)}</strong>
        <span>${escapeHtml(type)}${payload.date ? ` - ${formatDate(payload.date)}` : ""}</span>
        ${payload.details ? `<small>${escapeHtml(payload.details)}</small>` : ""}
      </div>
      <div class="season-card-side">
        <b>${escapeHtml(type)}</b>
        ${ownerActions}
      </div>
    </article>
  `;
}

function archivedSeasonCard(season) {
  const games = leagueSeasonStatGames(activeLeagueId, season.id);
  const players = Object.values(computeLeagueStats(games).players).sort(
    (a, b) => b.wins - a.wins || winPercent(b) - winPercent(a) || b.points - a.points,
  );
  const leader = players[0] || null;
  const deleteAction = canControlLeagueSeasons()
    ? `<button class="small-button danger-button archived-season-delete" type="button" data-delete-archived-season="${season.id}">Delete</button>`
    : "";
  return `
    <article class="season-schedule-card archived-season-card">
      <div>
        <strong>${escapeHtml(season.name)}</strong>
        <span>${season.starts_at ? formatDate(season.starts_at) : "Started"} - ${season.ended_at ? formatDate(season.ended_at) : "Ended"}</span>
        <small>${games.length} game${games.length === 1 ? "" : "s"}${leader ? ` - Leader: ${escapeHtml(leader.name)} (${leader.wins}-${leader.losses})` : ""}</small>
      </div>
      <div class="season-card-side">
        <b>Archived</b>
        ${deleteAction}
      </div>
    </article>
  `;
}

function openPastSeasons() {
  renderLeaguePast();
  els.pastSeasonsModal.classList.remove("hidden");
  els.pastSeasonsModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePastSeasons() {
  els.pastSeasonsModal.classList.add("hidden");
  els.pastSeasonsModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function renderLeagueTournaments() {
  const tournaments = leagueTournaments();
  const canLog = canLogActiveLeagueGames();
  const canManage = canManageActiveLeague();
  els.leagueTournamentForm.classList.toggle("hidden", !canLog);
  if (canLog) ensureLeagueTournamentTeamBuilder();
  els.deleteLeagueTournamentBtn.hidden = !canManage || !tournaments.length;

  if (!tournaments.length) {
    activeLeagueTournamentId = "";
    els.leagueTournamentSelect.innerHTML = '<option value="">No league tournaments yet</option>';
    els.leagueTournamentSummary.innerHTML = "";
    els.leagueTournamentBracket.innerHTML = '<p class="empty">Create a league tournament to see the bracket.</p>';
    els.leagueTournamentMatchesList.innerHTML = '<p class="empty">No league tournament matches logged yet.</p>';
    return;
  }

  const tournament = activeLeagueTournament();
  ensureActiveTournamentMatch(tournament);
  els.leagueTournamentSelect.innerHTML = tournaments
    .map((item) => `<option value="${item.id}" ${item.id === tournament.id ? "selected" : ""}>${escapeHtml(item.name)}</option>`)
    .join("");

  const champion = tournament.rounds.at(-1).matches[0]?.winner;
  const completedMatches = tournament.rounds.flatMap((round) => round.matches).filter((match) => match.winner && match.teamA && match.teamB).length;
  els.leagueTournamentSummary.innerHTML = `
    <div class="summary-item"><b>${tournament.teams.length}</b><span>Teams</span></div>
    <div class="summary-item"><b>${completedMatches}</b><span>Matches</span></div>
    <div class="summary-item"><b>${escapeHtml(champion?.name || "Open")}</b><span>Champion</span></div>
  `;

  const readyMatches = readyTournamentMatches(tournament);
  const match = selectedTournamentMatch(tournament);
  const currentForm = els.leagueTournamentBracket.querySelector(".league-tournament-match-form");
  const currentDraft =
    currentForm?.dataset.tournamentId === tournament.id && currentForm?.dataset.matchId === match?.id
      ? captureFormDraft(currentForm)
      : {};
  if (!readyMatches.length || !match) {
    els.leagueTournamentBracket.innerHTML = '<p class="empty">Waiting for the next matchup.</p>';
  } else {
    els.leagueTournamentBracket.innerHTML = `
      <section class="tournament-match-picker">
        <label>
          Matchup
          <select data-league-tournament-match-select>
            ${readyMatches.map((item) => tournamentMatchOption(tournament, item, match.id)).join("")}
          </select>
        </label>
      </section>
      ${leagueTournamentMatchCard(tournament, match, canLog)}
    `;
    restoreFormDraft(els.leagueTournamentBracket.querySelector(".league-tournament-match-form"), currentDraft);
  }

  const games = tournament.rounds.flatMap((round) => round.matches.flatMap(matchLoggedGames));
  els.leagueTournamentMatchesList.innerHTML = games.length
    ? games
        .slice()
        .reverse()
        .map((game) => gameCard(game))
        .join("")
    : '<p class="empty">No league tournament matches logged yet.</p>';
}

function leagueTournamentMatchCard(tournament, match, canLog) {
  const canLogMatch = canLog && match.teamA && match.teamB && !match.winner;
  const pending = !match.teamA || !match.teamB;
  const seriesWins = matchSeriesWins(match);
  const winsRequired = winsRequiredForMatch(tournament, match);
  const teamsHtml = [match.teamA, match.teamB]
    .map((team) => {
      const isWinner = match.winner?.id === team?.id;
      return `<div class="team-line ${isWinner ? "winner" : ""}">
        <span>${escapeHtml(team?.name || "TBD")}</span>
        <span>${matchLoggedGames(match).length ? `${seriesWins[team?.id === match.teamA?.id ? 0 : 1]} / ${winsRequired}` : ""}</span>
      </div>`;
    })
    .join("");

  return `
    <article class="match-card ${pending ? "pending" : ""}">
      <strong>${escapeHtml(tournamentMatchLabel(tournament, match))}</strong>
      ${teamsHtml}
      ${matchLoggedGames(match).length ? `<div class="meta-line">${seriesWins[0]}-${seriesWins[1]} series${match.winner ? ` - ${escapeHtml(match.winner.name)} advances` : ""}</div>` : ""}
      ${canLogMatch ? leagueTournamentMatchForm(tournament, match) : ""}
    </article>
  `;
}

function leagueTournamentMatchForm(tournament, match) {
  let form = tournamentMatchForm(match, true)
    .replace('class="match-form tournament-big-form"', `class="match-form tournament-big-form league-tournament-match-form" data-tournament-id="${tournament.id}"`)
    .replace("Log Tournament Game", "Log League Tournament Game");
  const rules = leagueScoringRules();
  if (rules.fifaMultiplier) form = form.replaceAll(">FIFAs<", ">Laddering FIFAs<");
  return form;
}

function renderLeagueGameDetail() {
  if (!activeLeagueGameDetailId) {
    els.leagueGameDetail.innerHTML = '<p class="empty">Choose a league game to view.</p>';
    return;
  }

  const game = leagueGames().find((item) => item.id === activeLeagueGameDetailId);
  if (!game) {
    els.leagueGameDetail.innerHTML = '<p class="empty">That game is no longer available.</p>';
    return;
  }

  const winner = game.teams[game.winnerIndex];
  const editButton = canEditActiveLeagueGames()
    ? `<button class="primary-button compact-action-button" type="button" data-detail-edit-league-game="${game.id}">Edit Game</button>`
    : "";
  const deleteButton = canEditActiveLeagueGames()
    ? `<button class="danger-button compact-action-button" type="button" data-detail-delete-league-game="${game.id}">Delete Game</button>`
    : "";
  const detailActions = editButton || deleteButton
    ? `<div class="match-detail-actions">${editButton}${deleteButton}</div>`
    : "";
  const selfSinkNote = game.selfSinkPlayer
    ? `<div class="meta-line self-sink-note">${escapeHtml(game.selfSinkPlayer)} self sank. ${escapeHtml(winner.name)} wins.</div>`
    : "";

  els.leagueGameDetail.innerHTML = `
    <div class="section-head match-detail-head">
      <div>
        <h2>${escapeHtml(game.teams[0].name)} vs ${escapeHtml(game.teams[1].name)}</h2>
        <p>${formatDate(game.createdAt || game.created_at)}</p>
        <p>Logged by ${escapeHtml(leagueGameLoggerName(game))}</p>
      </div>
      ${detailActions}
    </div>
    ${gameScoreboard(game)}
    <div class="meta-line logged-winner-line">Winner: ${escapeHtml(winner.name)}</div>
    ${selfSinkNote}
    <div class="match-detail-grid">
      ${game.teams.map((team, index) => leagueGameTeamDetail(team, index)).join("")}
    </div>
  `;
}

function leagueGameTeamDetail(team, index) {
  return `
    <section class="match-detail-team">
      <h3>Team ${index + 1}</h3>
      <div class="meta-line">${escapeHtml(team.name)} - ${team.score} points</div>
      ${team.players.map((player) => leagueGamePlayerDetail(player, team.playerStats?.[player] || gamePlayerStatsFallback(player))).join("")}
    </section>
  `;
}

function leagueGamePlayerDetail(player, stats) {
  return `
    <article class="match-detail-player">
      <strong>${escapeHtml(player)}</strong>
      <div class="match-stat-grid">
        ${leagueGameDetailStatFields()
          .map(([key, label]) => `<span><b>${stats[key] || 0}</b><small>${label}</small></span>`)
          .join("")}
      </div>
    </article>
  `;
}

function gamePlayerStatsFallback(player) {
  const game = leagueGames().find((item) => item.id === activeLeagueGameDetailId);
  return game?.playerStats?.[player] || emptyLeagueStats();
}

function renderLeagueStats() {
  const games = leagueDisplayStatGames();
  const stats = computeLeagueStats(games);
  const players = leagueMembers()
    .map((member) => ({ ...member, stats: statsForLeagueMember(stats.players, member, games) }))
    .sort(
      (a, b) =>
        b.stats.wins - a.stats.wins ||
        winPercent(b.stats) - winPercent(a.stats) ||
        b.stats.sinks - a.stats.sinks ||
        (a.nickname || a.display_name).localeCompare(b.nickname || b.display_name),
    );

  els.leaguePlayerStats.innerHTML = players.length
    ? players.map(leagueRosterCard).join("")
    : '<p class="empty">No league members yet.</p>';
  renderLeagueCompare(players);
  renderLeagueRosterDetail(players);
}

function renderLeagueStatsTable() {
  const customFields = leagueCustomStatFields();
  if (els.leagueStatsHeadRow) {
    els.leagueStatsHeadRow.innerHTML = [
      "Player",
      "League W-L",
      "Win %",
      "Current Streak",
      "Table Hits",
      "Sinks",
      "Tinks",
      "FG Off",
      "FG Def",
      "FIFAs",
      ...customFields.map(([, label]) => label),
      "Self Sinks",
      "Tourney W/L",
    ]
      .map((label) => `<th>${escapeHtml(label)}</th>`)
      .join("");
  }
  const columnCount = 12 + customFields.length;
  const activeSeason = activeLeagueSeason();
  if (!activeSeason) showLeagueSeasonStats = false;
  if (els.leagueSeasonStatsToggle) {
    els.leagueSeasonStatsToggle.disabled = !activeSeason;
    els.leagueSeasonStatsToggle.checked = Boolean(activeSeason && showLeagueSeasonStats);
    els.leagueSeasonStatsToggle.title = activeSeason ? `Show stats from ${activeSeason.name}` : "Start a season to view season-only stats";
  }

  if (!myLeagueMember()) {
    els.leagueExportBtn.classList.add("hidden");
    els.leagueSeasonStatsToggle?.closest("label")?.classList.add("hidden");
    els.leagueWeeklyReportBtn.classList.add("hidden");
    els.leagueStatsTable.innerHTML = `<tr><td colspan="${columnCount}">Join this league to view or export league stats.</td></tr>`;
    return;
  }

  els.leagueExportBtn.classList.remove("hidden");
  els.leagueSeasonStatsToggle?.closest("label")?.classList.remove("hidden");
  els.leagueWeeklyReportBtn.classList.remove("hidden");
  const games = showLeagueSeasonStats ? leagueSeasonStatGames(activeLeagueId, activeSeason?.id) : leagueStatGames();
  const stats = computeLeagueStats(games);
  const players = Object.values(stats.players).sort((a, b) => b.wins - a.wins || winPercent(b) - winPercent(a) || b.sinks - a.sinks);
  els.leagueStatsTable.innerHTML = players.length
    ? players.map(leaguePlayerStatsRow).join("")
    : `<tr><td colspan="${columnCount}">${showLeagueSeasonStats ? "No games logged in the active season yet." : "No league games logged yet."}</td></tr>`;
}

function renderLeagueRankings() {
  const stats = computeLeagueStats(leagueDisplayStatGames());
  const players = Object.values(stats.players);
  const byOverall = [...players].sort((a, b) => b.wins - a.wins || winPercent(b) - winPercent(a) || b.sinks - a.sinks);
  const bySinks = [...players].sort((a, b) => b.sinks - a.sinks || b.wins - a.wins);
  const byPoints = [...players].sort((a, b) => b.points - a.points || b.wins - a.wins);
  const byFifas = [...players].sort((a, b) => b.fifas - a.fifas || b.points - a.points);
  const bySelfSinks = [...players].filter((player) => player.selfSinks > 0).sort((a, b) => b.selfSinks - a.selfSinks || a.wins - b.wins);

  els.leagueOverallRankings.innerHTML = rankingCards(byOverall, (player) => `${player.wins}-${player.losses} record`);
  els.leagueSinkRankings.innerHTML = rankingCards(bySinks, (player) => `${player.sinks} sinks`);
  els.leaguePlayerRankings.innerHTML = rankingCards(byPoints, (player) => `${player.points} points`);
  els.leagueWinRankings.innerHTML = rankingCards(byFifas, (player) => `${player.fifas} FIFAs`);
  els.leagueLiabilitiesPanel.classList.toggle("hidden", !bySelfSinks.length);
  els.leagueLiabilityRankings.innerHTML = bySelfSinks.length
    ? rankingCards(bySelfSinks, (player) => `${player.selfSinks} self sinks`)
    : "";
}

function renderLeagueChat() {
  const member = myLeagueMember();
  els.leagueChatForm.classList.toggle("hidden", !member);
  els.clearLeagueChatBtn?.classList.toggle("hidden", !canManageActiveLeague() || !leagueChatMessages().length);
  els.createLeaguePollBtn?.classList.toggle("hidden", !canUseLeagueMaxTools());
  const shouldStickToBottom =
    leagueDetailTab === "chat" &&
    (els.leagueChatList.scrollHeight - els.leagueChatList.scrollTop - els.leagueChatList.clientHeight < 80 ||
      !els.leagueChatList.dataset.hasRendered);
  const messages = leagueChatMessages();
  const pinnedMessages = messages.filter((message) => message.pinned);
  if (els.pinnedChatBox) {
    els.pinnedChatBox.classList.toggle("hidden", !pinnedMessages.length);
    els.pinnedChatBox.innerHTML = pinnedMessages.length
      ? `<strong>Pinned</strong>${pinnedMessages.slice(-2).map(pinnedChatItem).join("")}`
      : "";
  }
  const requests = member ? leagueJoinRequests().map((request) => ({ ...request, chatItemType: "join_request" })) : [];
  const rows = [
    ...messages.map((message) => ({ ...message, chatItemType: "message" })),
    ...requests,
  ].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  els.leagueChatList.innerHTML = rows.length
    ? rows.map((item) => (item.chatItemType === "join_request" ? leagueJoinRequestChatRow(item) : leagueChatRow(item))).join("")
    : '<p class="empty">No league chat yet.</p>';
  els.leagueChatList.dataset.hasRendered = "true";
  if (shouldStickToBottom) {
    window.requestAnimationFrame(() => {
      els.leagueChatList.scrollTop = els.leagueChatList.scrollHeight;
    });
  }
  if (leagueDetailTab === "chat") rememberLeagueChatSeen();
}

function renderLeagueChatBadge() {
  if (!els.leagueChatBadge) return;
  const count = leagueChatUnreadCount();
  els.leagueChatBadge.textContent = count > 99 ? "99+" : String(count);
  els.leagueChatBadge.classList.toggle("hidden", count === 0);
}

function leagueChatRow(message) {
  const isSystem = message.type !== "user";
  const isSent = !isSystem && message.user_id === currentUser?.id;
  const directionClass = isSystem ? `system ${message.type === "poll" ? "poll" : message.type === "event" ? "event" : ""}` : isSent ? "sent" : "received";
  const pinAction = canUseLeagueMaxTools()
    ? `<button class="chat-action-button pin-chat-button" type="button" data-pin-chat="${message.id}">${message.pinned ? "Unpin" : "Pin"}</button>`
    : "";
  const deleteAction = canDeleteLeagueChatMessage(message)
    ? `<button class="chat-action-button danger delete-chat-button" type="button" data-delete-chat="${message.id}">Delete</button>`
    : "";
  return `
    <article class="league-chat-row ${directionClass}" data-chat-row="${message.id}">
      <div>
        <strong>${escapeHtml(leagueChatTitle(message))}</strong>
        <span>${formatDate(message.created_at)}</span>
      </div>
      ${leagueChatMessageBody(message)}
      ${(pinAction || deleteAction) ? `<div class="chat-row-actions">${pinAction}${deleteAction}</div>` : ""}
    </article>
  `;
}

function leagueChatTitle(message) {
  if (message.type === "poll") return "Poll";
  if (message.type === "event") return "Scheduled Event";
  if (message.type !== "user") return "League Update";
  return message.author_name || "A player";
}

function leagueChatMessageBody(message) {
  const payload = message.payload || {};
  if (message.type === "poll") {
    const options = Array.isArray(payload.options) ? payload.options : [];
    const votes = leaguePollVoteCache.filter((vote) => vote.poll_id === message.id);
    const myVote = votes.find((vote) => vote.user_id === currentUser?.id);
    const totalVotes = votes.length;
    return `
      <p>${escapeHtml(payload.question || message.message)}</p>
      <div class="poll-option-list">
        ${options
          .map((option, index) => {
            const count = votes.filter((vote) => Number(vote.option_index) === index).length;
            const percent = totalVotes ? Math.round((count / totalVotes) * 100) : 0;
            const selected = Number(myVote?.option_index) === index;
            return `
              <button class="poll-option-button ${selected ? "selected" : ""}" type="button" data-poll-vote="${message.id}" data-poll-option="${index}">
                <span>${escapeHtml(option)}</span>
                <b>${count} - ${percent}%</b>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }
  if (message.type === "event") {
    const typeLabel = payload.scheduleType === "tournament" ? "Tournament" : payload.scheduleType === "match" ? "Match" : "Event";
    return `
      <p>${escapeHtml(typeLabel)}: ${escapeHtml(payload.title || message.message)}</p>
      <div class="event-chat-meta">
        <span>${escapeHtml(payload.date ? `Scheduled for ${formatScheduledDateTime(payload.date)}` : "")}</span>
        ${payload.details ? `<small>${escapeHtml(payload.details)}</small>` : ""}
      </div>
    `;
  }
  return `<p>${escapeHtml(message.message)}</p>`;
}

function pinnedChatItem(message) {
  const payload = message.payload || {};
  const label = message.type === "poll" ? payload.question || message.message : message.type === "event" ? payload.title || message.message : message.message;
  const typeLabel = payload.scheduleType === "tournament" ? "Tournament" : payload.scheduleType === "match" ? "Match" : "Event";
  const content = message.type === "event"
    ? `<div class="pinned-chat-content">
        <p>${escapeHtml(typeLabel)}: ${escapeHtml(label)}</p>
        ${payload.date ? `<span>Scheduled for ${escapeHtml(formatScheduledDateTime(payload.date))}</span>` : ""}
        ${payload.details ? `<small>${escapeHtml(payload.details)}</small>` : ""}
      </div>`
    : `<div class="pinned-chat-content"><p>${escapeHtml(label)}</p></div>`;
  const unpin = canUseLeagueMaxTools()
    ? `<button class="chat-action-button pinned-unpin-button" type="button" data-pin-chat="${message.id}">Unpin</button>`
    : "";
  return `<div class="pinned-chat-item">${content}${unpin}</div>`;
}

function leagueJoinRequestChatRow(member) {
  const actions = canManageActiveLeague()
    ? `<div class="member-actions">
        <button class="text-button" type="button" data-league-request-approve="${member.id}">Approve</button>
        <button class="text-button danger-text" type="button" data-league-request-deny="${member.id}">Deny</button>
      </div>`
    : "";
  return `
    <article class="league-chat-row system join-request-chat-row">
      <div>
        <strong>Join Request</strong>
        <span>${formatDate(member.created_at)}</span>
      </div>
      <p>${escapeHtml(member.nickname || member.display_name || "A player")} wants to join this league.</p>
      ${actions}
    </article>
  `;
}

function renderLeagueSettings() {
  const league = activeLeague();
  const canManage = canManageActiveLeague();
  const isOwner = isActiveLeagueOwner();
  const member = myLeagueMember();
  els.leagueSettingsForm.classList.toggle("hidden", !member);
  els.leagueSettingsForm.querySelectorAll(".manager-setting").forEach((item) => item.classList.toggle("hidden", !canManage));
  els.leaveLeagueBtn.hidden = isOwner || !member || confirmingLeaveLeague;
  els.leaveLeagueConfirm.classList.toggle("hidden", isOwner || !member || !confirmingLeaveLeague);
  els.deleteLeagueBtn.hidden = !isOwner;
  const currentPlan = leaguePlan(league?.id);
  const hasPlus = currentPlan === "plus" || currentPlan === "max";
  const hasMax = currentPlan === "max";
  const subscription = leagueSubscriptionCache.get(league?.id);
  els.leaguePlusSetting?.classList.toggle("hidden", !isOwner);
  if (els.leaguePlusTitle) els.leaguePlusTitle.textContent = "League Plan";
  if (els.leaguePlusStatus) {
    els.leaguePlusStatus.textContent = currentPlan === "max"
      ? subscription?.stripe_customer_id
        ? "Leagues MAX - up to 100 members"
        : "Commissioner access - Leagues MAX"
      : currentPlan === "plus"
      ? subscription?.stripe_customer_id
        ? "League Plus - up to 24 members"
        : "Owner access - League Plus"
      : "Free league - up to 8 members";
  }
  if (els.leaguePlusBtn) {
    const canOpenBilling = isOwner && currentPlan === "free";
    els.leaguePlusBtn.classList.toggle("hidden", !canOpenBilling);
    els.leaguePlusBtn.textContent = "Upgrade to League Plus";
  }
  if (els.leagueMaxBtn) {
    const canOpenMax = isOwner && (!hasMax || Boolean(subscription?.stripe_customer_id));
    els.leagueMaxBtn.classList.toggle("hidden", !canOpenMax);
    els.leagueMaxBtn.textContent = hasMax ? "Manage Leagues MAX" : hasPlus ? "Upgrade to Leagues MAX" : "Upgrade to Leagues MAX";
  }
  els.commissionerTools?.classList.toggle("hidden", !canUseLeagueMaxTools());
  if (els.commissionerToolsStatus) {
    els.commissionerToolsStatus.textContent = hasMax ? "Leagues MAX" : "Upgrade required";
  }
  const transferCandidates = leagueMembers().filter((item) => item.role !== "owner" && item.user_id && item.user_id !== currentUser?.id);
  if (!isOwner || !transferCandidates.length) showingTransferOwnership = false;
  els.ownerTransferControls?.classList.toggle("hidden", !isOwner || !transferCandidates.length);
  els.transferOwnershipBtn?.classList.toggle("hidden", showingTransferOwnership);
  els.transferOwnershipPicker?.classList.toggle("hidden", !showingTransferOwnership);
  if (els.transferOwnershipSelect) {
    els.transferOwnershipSelect.innerHTML = transferCandidates.length
      ? transferCandidates.map((item) => `<option value="${item.id}">${escapeHtml(item.nickname || item.display_name)} - ${displayRole(item.role)}</option>`).join("")
      : '<option value="">No eligible members</option>';
  }
  if (els.confirmTransferOwnershipBtn) els.confirmTransferOwnershipBtn.disabled = !transferCandidates.length;
  els.editLeagueRulesBtn.classList.toggle("hidden", !canManage);
  if (!league || !canManage) return;
  els.leagueSettingsForm.elements.name.value = league.name;
  els.leagueSettingsForm.elements.description.value = league.description || "";
  els.leagueSettingsForm.elements.privacy.value = league.privacy;
  els.leagueSettingsForm.elements.logoTop.value = league.logo_top || "#EFBF04";
  els.leagueSettingsForm.elements.logoLeft.value = league.logo_left || "#ffffff";
  els.leagueSettingsForm.elements.logoRight.value = league.logo_right || "#4f7fc8";
  updateLeagueSettingsSaveVisibility();
  renderCustomBadgeBuilder();
  els.leagueRulesSummary.textContent = league.rules
    ? "This league is using custom rules."
    : "This league is using the default House Rules We Play With.";
}

function leagueSettingsHaveChanges() {
  const league = activeLeague();
  const form = els.leagueSettingsForm;
  if (!league || !form || !canManageActiveLeague()) return false;
  return (
    cleanText(form.elements.name.value) !== cleanText(league.name) ||
    cleanText(form.elements.description.value) !== cleanText(league.description) ||
    form.elements.privacy.value !== league.privacy ||
    form.elements.logoTop.value.toLowerCase() !== (league.logo_top || "#EFBF04").toLowerCase() ||
    form.elements.logoLeft.value.toLowerCase() !== (league.logo_left || "#ffffff").toLowerCase() ||
    form.elements.logoRight.value.toLowerCase() !== (league.logo_right || "#4f7fc8").toLowerCase()
  );
}

function updateLeagueSettingsSaveVisibility() {
  els.saveLeagueSettingsBtn?.classList.toggle("hidden", !leagueSettingsHaveChanges());
}

function renderLeagueMembers() {
  const canManage = canManageActiveLeague();
  const canInvite = canInviteActiveLeague();
  const isOwner = isActiveLeagueOwner();
  els.leagueInviteForm.classList.toggle("hidden", !canInvite);
  const stats = computeLeagueStats();
  const memberRows = leagueMembers()
    .map((member) => ({ ...member, stats: statsForLeagueMember(stats.players, member) }))
    .sort((a, b) => b.stats.wins - a.stats.wins || winPercent(b.stats) - winPercent(a.stats) || b.stats.sinks - a.stats.sinks)
    .map((member) => leagueMemberRow(member, canManage, isOwner))
    .join("");
  els.leagueMemberList.innerHTML = memberRows || '<p class="empty">No league members yet.</p>';
}

function renderLeagueInviteTools() {
  const league = activeLeague();
  if (!league || !canInviteActiveLeague()) return;
  if (!els.leagueInviteLink || !els.toggleLeagueQrBtn || !els.leagueQrBox) return;
  const link = leagueInviteLink(league.id);
  els.leagueInviteLink.value = link;
  els.toggleLeagueQrBtn.textContent = showingLeagueQr ? "Hide QR Code" : "Show QR Code";
  els.leagueQrBox.classList.toggle("hidden", !showingLeagueQr);
  els.leagueQrBox.innerHTML = showingLeagueQr
    ? `<img src="${qrCodeUrl(link)}" alt="QR code for ${escapeHtml(league.name)} invite" /><span>Scan to join ${escapeHtml(league.name)}</span>`
    : "";
}

function leagueInviteLink(leagueId) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("leagueInvite", leagueId);
  return url.toString();
}

function qrCodeUrl(value) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=12&data=${encodeURIComponent(value)}`;
}

async function copyLeagueInviteLink() {
  const link = els.leagueInviteLink.value || leagueInviteLink(activeLeagueId);
  try {
    await navigator.clipboard.writeText(link);
    els.copyLeagueInviteBtn.textContent = "Copied";
    window.setTimeout(() => {
      els.copyLeagueInviteBtn.textContent = "Copy";
    }, 1400);
  } catch {
    els.leagueInviteLink.select();
    document.execCommand("copy");
  }
}

function cubeBadge(league = {}) {
  return `
    <span class="die-badge-shell">
      ${diceLogo({
        topColor: league.logo_top || "#EFBF04",
        leftColor: league.logo_left || "#ffffff",
        rightColor: league.logo_right || "#4f7fc8",
      })}
    </span>
  `;
}

function diceLogo({
  topColor = "#EFBF04",
  leftColor = "#ffffff",
  rightColor = "#4f7fc8",
  outlineColor = "rgba(3, 9, 21, 0.96)",
  size = 128,
} = {}) {
  return `
    <svg class="league-cube" width="${escapeHtml(size)}" height="${escapeHtml(size)}" viewBox="0 0 128 128" aria-hidden="true" style="--outline-color:${escapeHtml(outlineColor)}">
      <g class="league-cube-faces">
        <g class="topFace">
          <path class="league-cube-fill league-cube-top" fill="${escapeHtml(topColor)}" d="M64 12 112 36 64 60 16 36Z"></path>
          <path class="league-cube-shade league-cube-top-shade" d="M64 12 112 36 64 60 16 36Z"></path>
        </g>
        <g class="leftFace">
          <path class="league-cube-fill league-cube-left" fill="${escapeHtml(leftColor)}" d="M16 36 64 60v56L16 92Z"></path>
          <path class="league-cube-shade league-cube-left-shade" d="M16 36 64 60v56L16 92Z"></path>
        </g>
        <g class="rightFace">
          <path class="league-cube-fill league-cube-right" fill="${escapeHtml(rightColor)}" d="M112 36 64 60v56l48-24Z"></path>
          <path class="league-cube-shade league-cube-right-shade" d="M112 36 64 60v56l48-24Z"></path>
        </g>
        <path class="league-cube-edge" d="M64 12 112 36v56l-48 24-48-24V36Z"></path>
        <path class="league-cube-seam" d="M16 36 64 60 112 36M64 60v56"></path>
      </g>
      <path class="league-cube-highlight" d="M27 36 64 18 101 36"></path>
    </svg>
  `;
}

function profileCupBadge(profile = {}) {
  return `
    <span class="profile-cup-badge" style="--cup-color:${escapeHtml(profile.cupColor || "#d71920")}">
      ${cupSvg()}
    </span>
  `;
}

function cupSvg() {
  return '<img class="cup-vector" src="assets/red-solo.svg" alt="" />';
}

function leagueMemberRow(member, canManage, isOwner) {
  const canPromote = canManage && ["member", "ref"].includes(member.role);
  const canMakeRef = canManage && member.role === "member";
  const canDemote = canManage && ["co_leader", "ref"].includes(member.role);
  const canTransfer = isOwner && member.role === "co_leader" && member.user_id;
  const canRemove = canManage && member.role !== "owner";
  return `
    <article class="league-member-row">
      <div>
        <strong>${escapeHtml(member.display_name)}</strong>
        <span>${member.nickname ? `${escapeHtml(member.nickname)} - ` : ""}${displayRole(member.role)} - ${member.stats?.wins || 0}-${member.stats?.losses || 0}</span>
      </div>
      <div class="member-actions">
        ${canPromote ? `<button class="text-button" type="button" data-league-promote="${member.id}">Promote</button>` : ""}
        ${canMakeRef ? `<button class="text-button" type="button" data-league-ref="${member.id}">Make Ref</button>` : ""}
        ${canDemote ? `<button class="text-button" type="button" data-league-demote="${member.id}">Demote</button>` : ""}
        ${canTransfer ? `<button class="text-button" type="button" data-league-transfer="${member.id}">Transfer</button>` : ""}
        ${canRemove ? `<button class="text-button danger-text" type="button" data-league-remove="${member.id}">Kick</button>` : ""}
      </div>
    </article>
  `;
}

function leagueRosterCard(member) {
  const stats = member.stats || emptyBucket();
  const isSelected = member.id === selectedLeagueRosterMemberId;
  const isSelf = member.user_id === currentUser?.id;
  const canPromote = isActiveLeagueOwner() && !isSelf && ["member", "ref"].includes(member.role);
  const canDemote = isActiveLeagueOwner() && !isSelf && ["ref", "co_leader"].includes(member.role);
  const canKick =
    !isSelf &&
    (["member", "ref"].includes(member.role) ? canManageActiveLeague() : member.role === "co_leader" && isActiveLeagueOwner());
  const actions =
    canPromote || canDemote || canKick
      ? `<div class="roster-management-actions">
          ${canPromote ? `<button class="small-button secondary-button" type="button" data-roster-promote="${escapeHtml(member.id)}">Promote</button>` : ""}
          ${canDemote ? `<button class="small-button secondary-button" type="button" data-roster-demote="${escapeHtml(member.id)}">Demote</button>` : ""}
          ${canKick ? `<button class="small-button danger-button" type="button" data-roster-kick="${escapeHtml(member.id)}">Kick</button>` : ""}
        </div>`
      : "";
  return `
    <article class="league-roster-item">
      <div class="league-roster-card-shell">
        <button class="league-roster-card ${isSelected ? "selected" : ""}" type="button" data-roster-member="${escapeHtml(member.id)}">
          <div class="league-roster-player">
            <span class="roster-cup-badge" style="--cup-color:${escapeHtml(member.cup_color || "#d71920")}">${cupSvg()}</span>
            <div>
              <strong>${escapeHtml(member.nickname || member.display_name)}</strong>
              <span>${member.nickname ? escapeHtml(member.display_name) : "No nickname"} - ${displayRole(member.role)}</span>
            </div>
          </div>
          <div class="league-roster-stats">
            <div><b>${stats.wins}-${stats.losses}</b><span>Record</span></div>
            <div><b>${formatPercent(winPercent(stats))}</b><span>Win %</span></div>
            <div><b>${stats.sinks}</b><span>Sinks</span></div>
            <div><b>${escapeHtml(streakLabel(stats))}</b><span>Streak</span></div>
          </div>
        </button>
        ${actions}
      </div>
      ${isSelected ? leagueRosterDetailCard(member) : ""}
    </article>
  `;
}

function renderLeagueCompare(players = []) {
  if (!players.length) {
    els.leagueCompareForm.classList.add("hidden");
    els.leagueCompareResult.innerHTML = "";
    return;
  }

  els.leagueCompareForm.classList.toggle("hidden", players.length < 2);
  if (players.length < 2) {
    els.leagueCompareResult.innerHTML = '<p class="empty">Add one more league member to compare stats.</p>';
    return;
  }

  const [playerASelect, playerBSelect] = [els.leagueCompareForm.elements.playerA, els.leagueCompareForm.elements.playerB];
  const currentA = playerASelect.value || players[0]?.id || "";
  const currentB = playerBSelect.value || players.find((player) => player.id !== currentA)?.id || players[1]?.id || "";
  const options = players.map((player) => `<option value="${escapeHtml(player.id)}">${escapeHtml(player.nickname || player.display_name)}</option>`).join("");
  playerASelect.innerHTML = options;
  playerBSelect.innerHTML = options;
  playerASelect.value = players.some((player) => player.id === currentA) ? currentA : players[0].id;
  playerBSelect.value = players.some((player) => player.id === currentB && player.id !== playerASelect.value)
    ? currentB
    : players.find((player) => player.id !== playerASelect.value)?.id || players[1].id;

  const playerA = players.find((player) => player.id === playerASelect.value);
  const playerB = players.find((player) => player.id === playerBSelect.value);
  if (!playerA || !playerB) {
    els.leagueCompareResult.innerHTML = "";
    return;
  }

  els.leagueCompareResult.innerHTML = `
    <div class="compare-grid">
      ${leagueCompareCard(playerA)}
      ${leagueCompareCard(playerB)}
    </div>
  `;
}

function leagueCompareCard(player) {
  const stats = player.stats || emptyBucket();
  const rows = [
    ["Record", `${stats.wins}-${stats.losses}`],
    ["Win %", formatPercent(winPercent(stats))],
    ["Current Streak", streakLabel(stats)],
    ["Table Hits", stats.tableHits],
    ["Sinks", stats.sinks],
    ["Tinks", stats.tinks],
    ["FG Off.", stats.fgOffense],
    ["FG Def.", stats.fgDefense],
    ["FIFAs", stats.fifas],
    ...leagueCustomStatFields().map(([key, label]) => [label, stats[key] || 0]),
    ["Self Sinks", stats.selfSinks],
  ];
  return `
    <article class="compare-card">
      <strong>${escapeHtml(player.nickname || player.display_name)}</strong>
      ${rows.map(([label, value]) => `<div><span>${escapeHtml(label)}</span><b>${escapeHtml(value)}</b></div>`).join("")}
    </article>
  `;
}

function renderLeagueRosterDetail(players) {
  if (!players.length) {
    selectedLeagueRosterMemberId = "";
    els.leagueRosterDetail.innerHTML = "";
    return;
  }

  const selected = players.find((player) => player.id === selectedLeagueRosterMemberId);
  if (!selected) {
    els.leagueRosterDetail.innerHTML = "";
    return;
  }

  els.leagueRosterDetail.innerHTML = "";
}

function leagueRosterDetailCard(selected) {
  const stats = selected.stats || emptyBucket();
  const statItems = [
    ["Games", stats.games],
    ["Record", `${stats.wins}-${stats.losses}`],
    ["Win %", formatPercent(winPercent(stats))],
    ["Current Streak", streakLabel(stats)],
    ["Table Hits", stats.tableHits],
    ["Sinks", stats.sinks],
    ["Tinks", stats.tinks],
    ["FG Offense", stats.fgOffense],
    ["FG Defense", stats.fgDefense],
    ["FIFAs", stats.fifas],
    ...leagueCustomStatFields().map(([key, label]) => [label, stats[key] || 0]),
    ["Self Sinks", stats.selfSinks],
    ["Tourney Record", `${stats.tournamentWins || 0}-${stats.tournamentLosses || 0}`],
  ];

  return `
    <article class="league-player-detail-card">
      <div class="profile-stat-grid">
        ${statItems.map(([label, value]) => `<div><b>${escapeHtml(value)}</b><span>${escapeHtml(label)}</span></div>`).join("")}
      </div>
      <button class="primary-button roster-profile-button" type="button" data-roster-profile="${escapeHtml(selected.id)}">See Profile</button>
    </article>
  `;
}

function openRosterProfile(memberId) {
  activeRosterProfileMemberId = memberId;
  renderRosterProfile();
  els.rosterProfileModal.classList.remove("hidden");
  els.rosterProfileModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeRosterProfile() {
  activeRosterProfileMemberId = "";
  els.rosterProfileModal.classList.add("hidden");
  els.rosterProfileModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function rosterProfileMember() {
  if (!activeRosterProfileMemberId) return null;
  const stats = computeLeagueStats();
  return leagueMembers()
    .map((member) => ({ ...member, stats: statsForLeagueMember(stats.players, member) }))
    .find((member) => member.id === activeRosterProfileMemberId);
}

function renderRosterProfile() {
  const member = rosterProfileMember();
  if (!member) {
    els.rosterProfileTitle.textContent = "Player Profile";
    els.rosterProfileContent.innerHTML = '<p class="empty">That player is not available anymore.</p>';
    return;
  }

  const stats = member.stats || emptyBucket();
  const isSelf = member.user_id === currentUser?.id;
  const code = normalizePlayerCode(member.player_code);
  const friendSent = rosterActionFeedback?.memberId === member.id && rosterActionFeedback.action === "friend";
  const partnerName = memberPreferredPartnerName(member);
  const statItems = [
    ["Games", stats.games],
    ["Record", `${stats.wins}-${stats.losses}`],
    ["Win %", formatPercent(winPercent(stats))],
    ["Current Streak", streakLabel(stats)],
    ["Table Hits", stats.tableHits],
    ["Sinks", stats.sinks],
    ["Tinks", stats.tinks],
    ["FG Offense", stats.fgOffense],
    ["FG Defense", stats.fgDefense],
    ["FIFAs", stats.fifas],
    ...leagueCustomStatFields().map(([key, label]) => [label, stats[key] || 0]),
    ["Self Sinks", stats.selfSinks],
    ["Tourney Record", `${stats.tournamentWins || 0}-${stats.tournamentLosses || 0}`],
  ];

  els.rosterProfileTitle.textContent = member.nickname || member.display_name || "Player Profile";
  els.rosterProfileContent.innerHTML = `
    <article class="profile-card roster-profile-card">
      <div class="profile-identity">
        <span class="profile-cup-badge" style="--cup-color:${escapeHtml(member.cup_color || "#d71920")}">${cupSvg()}</span>
        <div>
          <strong>${escapeHtml(member.nickname || member.display_name)}</strong>
          <span>${partnerName ? `Preferred partner: ${escapeHtml(partnerName)}` : "Preferred partner: -"}</span>
          <span>${displayRole(member.role)}</span>
          ${code ? `<span class="player-code roster-player-code">${escapeHtml(code)}</span>` : ""}
        </div>
      </div>
      <div class="profile-stat-grid">
        ${statItems.map(([label, value]) => `<div><b>${escapeHtml(value)}</b><span>${escapeHtml(label)}</span></div>`).join("")}
      </div>
      ${
        isSelf
          ? ""
          : `<div class="roster-detail-actions">
              <button class="small-button secondary-button" type="button" data-add-friend="${escapeHtml(member.id)}">${friendSent ? "Sent" : "Add Friend"}</button>
            </div>`
      }
      ${leagueBadgeSection(stats)}
    </article>
  `;
}

function computeLeagueStats(games = leagueStatGames()) {
  const players = {};
  const teams = {};
  games.forEach((game) => {
    game.teams.forEach((team, teamIndex) => {
      const won = game.winnerIndex === teamIndex;
      const teamKey = team.players.join(" / ").toLowerCase();
      if (!teams[teamKey]) {
        teams[teamKey] = { name: team.players.join(" / "), wins: 0, losses: 0, totalPoints: 0, games: 0 };
      }
      teams[teamKey].games += 1;
      teams[teamKey].wins += won ? 1 : 0;
      teams[teamKey].losses += won ? 0 : 1;
      teams[teamKey].totalPoints += team.score || 0;

      team.players.forEach((playerName) => {
        const key = playerName.toLowerCase();
        if (!players[key]) players[key] = { name: playerName, ...emptyBucket() };
        addGameToBucket(players[key], statsForPlayerInGame(game, team, playerName), won);
        if (game.source === "league_tournament") {
          players[key].tournamentWins += won ? 1 : 0;
          players[key].tournamentLosses += won ? 0 : 1;
        }
      });
    });
  });
  Object.values(players).forEach((player) => {
    player.streak = currentLeagueStreak(player.name, games);
  });
  return { players, teams };
}

function statsForLeagueMember(players, member, games = leagueStatGames()) {
  const bucket = emptyBucket();
  const aliases = [member.display_name, member.nickname];
  if (member.user_id === currentUser?.id) aliases.push(...profileNameAliases());
  mergePlayerNames(aliases).forEach((name) => {
    mergeStatBucket(bucket, players[profileKey(name)]);
  });
  bucket.name = member.nickname || member.display_name || bucket.name;
  bucket.streak = currentLeagueStreak(member.display_name, games);
  return bucket;
}

function computeMyLifetimeStats(nickname = myProfileNickname()) {
  const lifetime = emptyBucket();
  const localAllStats = computePlayerStats();
  const localKeys = mergePlayerNames([nickname, ...profileNameAliases()]).map(profileKey);
  localKeys.forEach((key) => mergeStatBucket(lifetime, localAllStats[key]?.overall));

  leagueCache.forEach((league) => {
    const member = myLeagueMember(league.id);
    if (!member) return;
    const leagueStats = computeLeagueStatsForLeague(league.id);
    const keys = mergePlayerNames([member.display_name, member.nickname, ...profileNameAliases()]).map(profileKey).filter(Boolean);
    keys.forEach((key) => mergeStatBucket(lifetime, leagueStats.players[key]));
  });

  return lifetime;
}

function computeLeagueStatsForLeague(leagueId) {
  return withActiveLeague(leagueId, () => computeLeagueStats());
}

function withActiveLeague(leagueId, callback) {
  const previousLeagueId = activeLeagueId;
  activeLeagueId = leagueId;
  try {
    return callback();
  } finally {
    activeLeagueId = previousLeagueId;
  }
}

function mergeStatBucket(target, source) {
  if (!source) return target;
  Object.keys(emptyBucket()).forEach((key) => {
    if (typeof target[key] === "number") target[key] += Number(source[key]) || 0;
  });
  target.streak = source.streak || target.streak;
  return target;
}

function currentLeagueStreak(playerName, games = leagueStatGames()) {
  const target = cleanText(playerName).toLowerCase();
  let streakType = "";
  let count = 0;

  for (const game of games) {
    const teamIndex = game.teams.findIndex((team) => team.players.some((player) => player.toLowerCase() === target));
    if (teamIndex === -1) continue;
    const result = game.winnerIndex === teamIndex ? "W" : "L";
    if (!streakType) streakType = result;
    if (result !== streakType) break;
    count += 1;
  }

  return count ? { type: streakType, count, label: `${streakType}${count}` } : { type: "", count: 0, label: "-" };
}

function streakLabel(stats = {}) {
  return stats.streak?.label || "-";
}

function leaguePlayerStatsRow(player) {
  const customCells = leagueCustomStatFields().map(([key]) => `<td>${player[key] || 0}</td>`).join("");
  return `
    <tr>
      <td>${escapeHtml(player.name)}</td>
      <td>${player.wins}-${player.losses}</td>
      <td>${formatPercent(winPercent(player))}</td>
      <td>${escapeHtml(streakLabel(player))}</td>
      <td>${player.tableHits}</td>
      <td>${player.sinks}</td>
      <td>${player.tinks}</td>
      <td>${player.fgOffense}</td>
      <td>${player.fgDefense}</td>
      <td>${player.fifas}</td>
      ${customCells}
      <td>${player.selfSinks}</td>
      <td>${player.tournamentWins || 0}-${player.tournamentLosses || 0}</td>
    </tr>
  `;
}

function rankingCards(items, detailFn) {
  return items.length
    ? items
        .slice(0, 5)
        .map(
          (item, index) => `
            <article class="stat-card">
              <strong>${index + 1}. ${escapeHtml(item.name)}</strong>
              <span>${detailFn(item)}</span>
            </article>
          `,
        )
        .join("")
    : '<p class="empty">No rankings yet.</p>';
}

function winPercent(item) {
  return item.games ? item.wins / item.games : 0;
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function capitalize(value) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

function renderStats() {
  const allStats = computePlayerStats();
  const players = Object.values(allStats).sort((a, b) => b.overall.wins - a.overall.wins || b.overall.sinks - a.overall.sinks);

  els.overallLeaders.innerHTML = players.length
    ? players.slice(0, 5).map((player) => statCard(player, "overall")).join("")
    : '<p class="empty">No player stats yet.</p>';

  const tournament = activeTournament();
  const tournamentPlayers = Object.values(computePlayerStats(tournament?.id)).sort(
    (a, b) => b.tournament.wins - a.tournament.wins || b.tournament.sinks - a.tournament.sinks,
  );

  els.tournamentStats.innerHTML = tournamentPlayers.length
    ? tournamentPlayers.map((player) => statCard(player, "tournament")).join("")
    : '<p class="empty">No tournament stats yet.</p>';

  els.playerStatsTable.innerHTML = players.length
    ? players.map(playerRow).join("")
    : '<tr><td colspan="12">No games logged yet.</td></tr>';
}

function renderProfiles() {
  const profile = state.myProfile;
  const nickname = myProfileNickname();
  const hasProfile = !!nickname;
  const membership = myActiveLeagueMemberships()[0] || null;
  const partnerCandidates = preferredPartnerCandidates();
  const preferredPartnerUserId = selectedPreferredPartnerUserId(profile);
  const preferredPartner = preferredPartnerName(preferredPartnerUserId, membership?.league_id);
  const showPartnerReminder = shouldShowPreferredPartnerReminder();
  els.profileForm.classList.toggle("hidden", hasProfile && !editingMyProfile);
  els.profileForm.elements.nickname.value = nickname;
  const preferredPartnerField = els.profileForm.querySelector(".preferred-partner-field");
  preferredPartnerField?.classList.toggle("hidden", !membership);
  els.preferredPartnerAlert?.classList.toggle("hidden", !showPartnerReminder);
  const preferredPartnerSelect = els.profileForm.elements.preferredPartnerUserId;
  if (preferredPartnerSelect) {
    preferredPartnerSelect.innerHTML = [
      '<option value="">No preferred partner</option>',
      ...partnerCandidates.map(
        (member) => `<option value="${escapeHtml(member.user_id)}">${escapeHtml(member.nickname || member.display_name)}</option>`,
      ),
    ].join("");
    preferredPartnerSelect.value = preferredPartnerUserId;
  }
  els.profileForm.elements.cupColor.value = profile?.cupColor || "#d71920";
  els.profileForm.elements.notes.value = profile?.notes || "";

  if (!hasProfile) {
    els.profileList.innerHTML = '<p class="empty">Fill out your profile once to unlock your personal stats.</p>';
    return;
  }

  const personalStats = computeMyLifetimeStats(nickname);
  const playerCode = ensureMyPlayerCode();
  const lookupSyncKey = `${currentUser?.id || ""}:${playerCode}:${nickname}:${profile?.cupColor || ""}`;
  if (currentUser && lookupSyncKey !== lastPlayerProfileLookupSyncKey) {
    saveCurrentProfileForUser();
    saveState();
    void savePlayerProfileLookup();
  }
  els.profileList.innerHTML = `
    <article class="profile-card">
      <div class="profile-identity">
          ${profileCupBadge(profile)}
        <div>
          <strong>${escapeHtml(nickname)}</strong>
          ${
            membership
              ? `<span class="profile-partner-line">
                  <span>${preferredPartner ? `Preferred partner: ${escapeHtml(preferredPartner)}` : "Preferred partner: -"}</span>
                  ${showPartnerReminder ? '<b class="preferred-partner-alert">Add a preferred partner</b>' : ""}
                </span>`
              : ""
          }
          <span class="player-code">${escapeHtml(playerCode)}</span>
        </div>
      </div>
      ${profile.notes ? `<p>${escapeHtml(profile.notes)}</p>` : ""}
      <button class="small-button secondary-button" type="button" data-edit-profile>Edit Profile</button>
      <div class="profile-stat-grid">
        <div><b>${personalStats.wins}-${personalStats.losses}</b><span>Record</span></div>
        <div><b>${personalStats.sinks}</b><span>Sinks</span></div>
        <div><b>${personalStats.tinks}</b><span>Tinks</span></div>
        <div><b>${personalStats.points}</b><span>Score</span></div>
        <div><b>${personalStats.tableHits}</b><span>Table Hits</span></div>
        <div><b>${personalStats.fgOffense}</b><span>FG Off</span></div>
        <div><b>${personalStats.fgDefense}</b><span>FG Def</span></div>
        <div><b>${personalStats.fifas}</b><span>FIFAs</span></div>
        <div><b>${personalStats.selfSinks}</b><span>Self Sinks</span></div>
      </div>
      <div class="profile-action-row">
        <button class="primary-button notification-button" id="showNotificationsBtn" type="button">
          Notifications
          <span class="notification-badge hidden" id="notificationsBadge">0</span>
        </button>
        <button class="primary-button notification-button" id="showFriendsBtn" type="button">
          Friends
          <span class="notification-badge hidden" id="friendsBadge">0</span>
        </button>
      </div>
      ${achievementSection(personalStats, "League Badges")}
    </article>
  `;
  renderNotifications();
}

function achievementSection(stats, title) {
  const secretCards = secretAchievementDefinitions.map((definition) => secretAchievementCard(definition, stats)).join("");
  return `
    <section class="achievement-section">
      <h3>${escapeHtml(title)}</h3>
      <div class="league-badge-grid">
        ${achievementDefinitions.map((definition) => achievementProgressCard(definition, stats)).join("")}
        ${secretCards}
      </div>
    </section>
  `;
}

function leagueBadgeSection(stats) {
  const secretCards = secretAchievementDefinitions.map((definition) => secretAchievementCard(definition, stats)).join("");
  const customCards = customBadgeDefinitions().map((definition) => customBadgeProgressCard(definition, stats)).join("");
  return `
    <section class="achievement-section league-badge-section">
      <h3>League Badges</h3>
      <div class="league-badge-grid">
        ${achievementDefinitions.map((definition) => achievementProgressCard(definition, stats)).join("")}
        ${secretCards}
        ${customCards}
      </div>
    </section>
  `;
}

function customBadgeProgressCard(definition, stats) {
  const value = Number(stats?.[definition.stat]) || 0;
  const rank = definition.thresholds.reduce((count, threshold) => (value >= threshold ? count + 1 : count), 0);
  const rankName = rank ? definition.tiers[rank - 1] : "Locked";
  const tierClass = rank ? rankName.toLowerCase() : "locked";
  const nextThreshold = definition.thresholds[Math.min(rank, definition.thresholds.length - 1)];
  const finalThreshold = definition.thresholds.at(-1) || 1;
  const fraction = rank >= definition.thresholds.length
    ? `${value}/${finalThreshold} ${customBadgeStatOptions[definition.stat]}`
    : `${value}/${nextThreshold} ${customBadgeStatOptions[definition.stat]}`;
  return `
    <article class="league-badge-card achievement-${tierClass}">
      <div class="league-badge-body">
        <img class="league-badge-single ${rank ? "earned" : "locked"}" src="${achievementBadgeSrc(tierClass)}" alt="${escapeHtml(`${rankName} ${definition.name}`)}" />
        <strong>${escapeHtml(definition.name)}</strong>
        <span>${escapeHtml(rankName)}</span>
      </div>
      <div class="league-badge-footer">
        <div class="league-badge-dots" aria-hidden="true">
          ${achievementTiers.map((tier) => `<i class="badge-dot badge-dot-${tier.toLowerCase()} ${definition.tiers.slice(0, rank).includes(tier) ? "earned" : ""}"></i>`).join("")}
        </div>
      </div>
      <b class="league-badge-progress">${escapeHtml(fraction)}</b>
    </article>
  `;
}

function achievementProgressCard(definition, stats) {
  const value = Number(stats?.[definition.key]) || 0;
  const rank = achievementRankValue(value, definition.thresholds);
  const tierIndex = Math.max(0, Math.min(rank - 1, achievementTiers.length - 1));
  const tier = achievementTiers[tierIndex];
  const tierClass = tier.toLowerCase();
  const goalIndex = Math.min(rank, definition.thresholds.length - 1);
  const goal = definition.thresholds[goalIndex];
  const nextRank = rank >= achievementTiers.length ? "Diamond" : achievementTiers[goalIndex];
  const fraction = rank >= achievementTiers.length
    ? `${value}/${goal} ${definition.statLabel || definition.label}`
    : `${value}/${goal} ${definition.statLabel || definition.label} to ${nextRank}`;
  const rankName = achievementRankLabel(rank) || "Locked";
  return `
    <article class="league-badge-card achievement-${rank ? tierClass : "locked"}">
      <div class="league-badge-body">
        <img class="league-badge-single ${rank ? "earned" : "locked"}" src="${achievementBadgeSrc(tierClass)}" alt="${escapeHtml(`${rankName} ${definition.label}`)}" />
        <strong>${escapeHtml(definition.label)}</strong>
        <span>${escapeHtml(rankName)}</span>
      </div>
      <div class="league-badge-footer">
        <div class="league-badge-dots" aria-hidden="true">
          ${achievementTiers.map((item, index) => `<i class="badge-dot badge-dot-${item.toLowerCase()} ${rank >= index + 1 ? "earned" : ""}"></i>`).join("")}
        </div>
      </div>
      <b class="league-badge-progress">${escapeHtml(fraction)}</b>
    </article>
  `;
}

function secretAchievementCard(definition, stats) {
  const value = Number(stats?.[definition.key]) || 0;
  if (value < definition.threshold) return "";
  const tierClass = cleanText(definition.tierClass);
  return `
    <article class="league-badge-card achievement-${tierClass} secret-badge-card">
      <div class="league-badge-body">
        <img class="league-badge-single earned" src="${achievementBadgeSrc(tierClass)}" alt="${escapeHtml(definition.label)}" />
        <strong>${escapeHtml(definition.label)}</strong>
        <span>Secret Badge</span>
      </div>
      <div class="league-badge-footer">
        <div class="league-badge-dots secret-badge-dots" aria-hidden="true">
          <i class="badge-dot badge-dot-diamond earned"></i>
        </div>
      </div>
      <b class="league-badge-progress">${escapeHtml(`${value}/${definition.threshold} self sinks`)}</b>
    </article>
  `;
}

function achievementCard(definition, stats) {
  const value = Number(stats?.[definition.key]) || 0;
  const progress = achievementProgress(value, definition.thresholds);
  const badgeSrc = achievementBadgeSrc(progress.tierClass);
  if (!badgeSrc) return "";
  return `
    <article class="achievement-card achievement-${progress.tierClass}" title="${escapeHtml(`${progress.label} ${definition.label}`)}">
      <img src="${badgeSrc}" alt="${escapeHtml(`${progress.label} ${definition.label}`)}" />
    </article>
  `;
}

function achievementBadgeSrc(tierClass) {
  return {
    copper: "assets/badge-copper.png",
    silver: "assets/badge-silver.png",
    gold: "assets/badge-gold.png",
    diamond: "assets/badge-diamond.png",
  }[tierClass] || "";
}

function achievementProgress(value, thresholds) {
  const diamond = thresholds[3];
  if (value >= diamond) {
    const repeats = Math.floor(value / diamond);
    const next = diamond * (repeats + 1);
    return {
      label: repeats > 1 ? `Diamond x${repeats}` : "Diamond",
      tierClass: "diamond",
      progressText: `${value}/${next} to Diamond x${repeats + 1}`,
    };
  }

  let tierIndex = -1;
  thresholds.forEach((threshold, index) => {
    if (value >= threshold) tierIndex = index;
  });

  const nextIndex = tierIndex + 1;
  return {
    label: tierIndex >= 0 ? achievementTiers[tierIndex] : "Locked",
    tierClass: tierIndex >= 0 ? achievementTiers[tierIndex].toLowerCase() : "locked",
    progressText: `${value}/${thresholds[nextIndex]} to ${achievementTiers[nextIndex]}`,
  };
}

function achievementRankValue(value, thresholds) {
  const diamond = thresholds[3];
  if (value >= diamond) return 4 + Math.floor(value / diamond) - 1;
  let rank = 0;
  thresholds.forEach((threshold, index) => {
    if (value >= threshold) rank = index + 1;
  });
  return rank;
}

function achievementRankLabel(rank) {
  if (rank <= 0) return "";
  if (rank <= 4) return achievementTiers[rank - 1];
  return `Diamond x${rank - 3}`;
}

function achievementRankClass(rank) {
  if (rank <= 0) return "locked";
  if (rank >= 4) return "diamond";
  return achievementTiers[rank - 1].toLowerCase();
}

function leagueAchievementRanks(stats) {
  return Object.fromEntries(
    Object.entries(stats.players).map(([key, player]) => [
      key,
      {
        ...Object.fromEntries(achievementDefinitions.map((definition) => [definition.key, achievementRankValue(player[definition.key] || 0, definition.thresholds)])),
        ...Object.fromEntries(secretAchievementDefinitions.map((definition) => [definition.label, secretAchievementUnlocked(player, definition) ? 1 : 0])),
      },
    ]),
  );
}

function secretAchievementUnlocked(player, definition) {
  return (Number(player?.[definition.key]) || 0) >= definition.threshold;
}

async function notifyLeagueAchievementUnlocks(beforeRanks, afterStats) {
  const league = activeLeague();
  if (!league) return;
  const members = leagueMembers();
  const messages = [];
  Object.entries(afterStats.players).forEach(([playerKey, player]) => {
    const member = members.find((item) => cleanText(item.display_name).toLowerCase() === playerKey || cleanText(item.nickname).toLowerCase() === playerKey);
    if (!member?.user_id && !member?.email) return;
    achievementDefinitions.forEach((definition) => {
      const beforeRank = beforeRanks[playerKey]?.[definition.key] || 0;
      const afterRank = achievementRankValue(player[definition.key] || 0, definition.thresholds);
      if (afterRank <= beforeRank || afterRank <= 0) return;
      messages.push({
        recipientId: member.user_id || null,
        recipientEmail: member.email || "",
        leagueId: league.id,
        type: "achievement",
        title: `${achievementRankLabel(afterRank)} ${definition.label}`,
        message: `${member.nickname || member.display_name} unlocked ${achievementRankLabel(afterRank)} ${definition.label} in ${league.name}.`,
        linkTarget: "leagues",
        imageUrl: achievementBadgeSrc(achievementRankClass(afterRank)),
      });
    });
    secretAchievementDefinitions.forEach((definition) => {
      const beforeUnlocked = beforeRanks[playerKey]?.[definition.label] || 0;
      const afterUnlocked = secretAchievementUnlocked(player, definition) ? 1 : 0;
      if (beforeUnlocked || !afterUnlocked) return;
      messages.push({
        recipientId: member.user_id || null,
        recipientEmail: member.email || "",
        leagueId: league.id,
        type: "achievement",
        title: definition.label,
        message: `${member.nickname || member.display_name} unlocked the secret ${definition.label} badge in ${league.name}.`,
        linkTarget: "leagues",
        imageUrl: achievementBadgeSrc(definition.tierClass),
      });
    });
  });
  await Promise.all(messages.map((message) => createNotification(message)));
}

function leagueRankingLeaders(stats) {
  const players = Object.values(stats.players);
  const teams = Object.values(stats.teams);
  const topOf = (items, sorter) => [...items].filter((item) => item.games).sort(sorter)[0]?.name || "";
  return {
    overall: topOf(players, (a, b) => b.wins - a.wins || b.sinks - a.sinks),
    winPercent: topOf(players, (a, b) => winPercent(b) - winPercent(a) || b.wins - a.wins),
    sinks: topOf(players, (a, b) => b.sinks - a.sinks || b.wins - a.wins),
    teams: topOf(teams, (a, b) => b.wins - a.wins || winPercent(b) - winPercent(a)),
  };
}

async function notifyLeagueRankingChanges(beforeLeaders, afterLeaders) {
  const league = activeLeague();
  if (!league) return;
  const labels = {
    overall: "Overall Leaderboard",
    winPercent: "Win Percentage",
    sinks: "Total Sinks",
    teams: "Team Rankings",
  };
  const changes = Object.entries(afterLeaders).filter(([key, leader]) => leader && beforeLeaders[key] && leader !== beforeLeaders[key]);
  await Promise.all(changes.map(([key, leader]) => createLeagueChatMessage(league.id, `${leader} took #1 in ${labels[key]}.`, "system")));
}

function renderSettings() {
  updatePushButton();
  syncThemeForm();
  const players = collectLocalPlayerNames();
  els.settingsPlayersList.innerHTML = players.length
    ? players
        .map(
          (player) => {
            const protectedProfile = isMyProfileName(player);
            return `
            <article class="settings-player-row">
              <strong>${protectedProfile ? "Me" : escapeHtml(player)}</strong>
              ${
                protectedProfile
                  ? '<span class="meta-line">My Profile</span>'
                  : `<button class="text-button danger-text" type="button" data-delete-player="${escapeHtml(player)}">Delete</button>`
              }
            </article>
          `;
          },
        )
        .join("")
    : '<p class="empty">No players saved yet.</p>';
}

function computePlayerStats(tournamentId = "") {
  const stats = {};
  const games = [
    ...state.regularGames,
    ...state.bigGames,
    ...state.tournaments.flatMap((tournament) =>
      tournament.rounds.flatMap((round) => round.matches.flatMap(matchLoggedGames)),
    ),
  ].filter((game) => !tournamentId || game.tournamentId === tournamentId);

  games.forEach((game) => {
    game.teams.forEach((team, teamIndex) => {
      team.players.forEach((playerName) => {
        const player = getPlayerStats(stats, playerName);
        const bucket = game.source === "tournament" ? player.tournament : player.overall;
        const overallBucket = player.overall;
        const playerStats = statsForPlayerInGame(game, team, playerName, team.stats);
        addGameToBucket(bucket, playerStats, game.winnerIndex === teamIndex);
        if (game.source === "tournament") addGameToBucket(overallBucket, playerStats, game.winnerIndex === teamIndex);
      });
    });
  });
  Object.values(stats).forEach((player) => {
    player.overall.streak = currentPlayerStreak(player.name, games);
    player.tournament.streak = currentPlayerStreak(player.name, games.filter((game) => game.source === "tournament"));
  });

  return stats;
}

function currentPlayerStreak(playerName, games) {
  const target = cleanText(playerName).toLowerCase();
  let streakType = "";
  let count = 0;
  const newestFirst = [...games].sort((a, b) => new Date(b.createdAt || b.created_at) - new Date(a.createdAt || a.created_at));

  for (const game of newestFirst) {
    const teamIndex = game.teams.findIndex((team) => team.players.some((player) => player.toLowerCase() === target));
    if (teamIndex === -1) continue;
    const result = game.winnerIndex === teamIndex ? "W" : "L";
    if (!streakType) streakType = result;
    if (result !== streakType) break;
    count += 1;
  }

  return count ? { type: streakType, count, label: `${streakType}${count}` } : { type: "", count: 0, label: "-" };
}

function computeBigGameStats() {
  const stats = {};
  state.bigGames.forEach((game) => {
    game.teams.forEach((team, teamIndex) => {
      team.players.forEach((playerName) => {
        const player = getPlayerStats(stats, playerName);
        const playerStats = statsForPlayerInGame(game, team, playerName, team.stats);
        addGameToBucket(player.overall, playerStats, game.winnerIndex === teamIndex);
      });
    });
  });
  return stats;
}

function getPlayerStats(stats, playerName) {
  const key = playerName.toLowerCase();
  if (!stats[key]) {
    stats[key] = {
      name: playerName,
      overall: emptyBucket(),
      tournament: emptyBucket(),
    };
  }
  return stats[key];
}

function emptyBucket() {
  return {
    wins: 0,
    losses: 0,
    tournamentWins: 0,
    tournamentLosses: 0,
    games: 0,
    ...Object.fromEntries(leagueAggregateStatFields.map(([key]) => [key, 0])),
  };
}

function addGameToBucket(bucket, gameStats, won) {
  bucket.games += 1;
  bucket.wins += won ? 1 : 0;
  bucket.losses += won ? 0 : 1;
  leagueAggregateStatFields.forEach(([key]) => {
    bucket[key] += gameStats[key] || 0;
  });
}

function statsForPlayerInGame(game, team, playerName, fallback = emptyLeagueStats()) {
  const stats = { ...(team.playerStats?.[playerName] || fallback || emptyLeagueStats()) };
  const selfSinkName = cleanText(game.selfSinkPlayer).toLowerCase();
  if (selfSinkName && selfSinkName === cleanText(playerName).toLowerCase() && !stats.selfSinks) {
    stats.selfSinks = 1;
  }
  return stats;
}

function statCard(player, bucketName) {
  const bucket = player[bucketName];
  return `
    <article class="stat-card">
      <strong>${escapeHtml(player.name)}</strong>
      <b>${bucket.wins}-${bucket.losses}</b>
      <span>${bucket.sinks} sinks - ${bucket.tinks} tinks</span>
    </article>
  `;
}

function bigGameLeaderCard(player) {
  const bucket = player.overall;
  return `
    <article class="stat-card">
      <strong>${escapeHtml(player.name)}</strong>
      <b>${bucket.points}</b>
      <span>${bucket.tableHits} table hits - ${bucket.sinks} sinks - ${bucket.tinks} tinks</span>
    </article>
  `;
}

function playerRow(player) {
  const overall = player.overall;
  const tournament = player.tournament;
  return `
    <tr>
      <td>${escapeHtml(player.name)}</td>
      <td>${overall.wins}-${overall.losses}</td>
      <td>${tournament.wins}-${tournament.losses}</td>
      <td>${escapeHtml(streakLabel(overall))}</td>
      <td>${overall.points}</td>
      <td>${overall.tableHits}</td>
      <td>${overall.sinks}</td>
      <td>${overall.tinks}</td>
      <td>${overall.fgOffense}</td>
      <td>${overall.fgDefense}</td>
      <td>${overall.fifas}</td>
      <td>${overall.selfSinks}</td>
    </tr>
  `;
}

function exportData() {
  openStatReport(statReportHtml(), "stat report");
}

function exportLeagueStats() {
  if (!activeLeague()) {
    alert("Open a league first.");
    return;
  }
  if (!myLeagueMember()) {
    alert("You can only export data for leagues you are in.");
    return;
  }
  openStatReport(statReportHtml({ leagueOnly: true }), "league stat report");
}

function exportLeagueWeeklyReport() {
  if (!activeLeague()) {
    alert("Open a league first.");
    return;
  }
  if (!myLeagueMember()) {
    alert("You can only create weekly reports for leagues you are in.");
    return;
  }
  if (!leagueHasMax(activeLeagueId)) {
    alert("Weekly reports are a Leagues MAX feature.");
    return;
  }
  openStatReport(leagueWeeklyReportHtml(), "league weekly report");
}

function openStatReport(html, label) {
  const report = window.open("", "_blank");
  if (!report) {
    alert(`Allow popups to export the ${label}.`);
    return;
  }
  report.document.write(html);
  report.document.close();
  report.focus();
}

function leagueWeeklyReportHtml() {
  const league = activeLeague();
  const theme = normalizeTheme(state.appTheme);
  const allGames = leagueStatGames();
  const weeklyGames = weeklyLeagueReportGames(allGames);
  const weeklyStats = computeLeagueStatsFromGames(weeklyGames);
  const weeklyPlayers = Object.values(weeklyStats.players);
  const standings = [...weeklyPlayers].sort(sortPlayersByRecord).slice(0, 4);
  const mvp = [...weeklyPlayers].sort(sortWeeklyMvp).at(0) || standings[0] || { name: "No games yet", ...emptyBucket() };
  const sinkLeader = topPlayerBy(weeklyPlayers, "sinks");
  const scoreLeader = topPlayerBy(weeklyPlayers, "points");
  const returnLeader = topPlayerBy(weeklyPlayers, "fgDefense");
  const hotStreak = topStreak(weeklyPlayers, "W");
  const coldStreak = topStreak(weeklyPlayers, "L");
  const biggestRiser = [...weeklyPlayers].sort((a, b) => b.wins - a.wins || b.points - a.points || b.sinks - a.sinks).at(0);
  const achievement = topLeagueAchievement(weeklyPlayers);
  const match = matchOfTheWeek(weeklyGames);
  const weekRange = leagueWeeklyReportDateRange();
  const logo = weeklyReportLogoSvg(theme);

  return `
    <!doctype html>
    <html>
      <head>
        <title>${escapeHtml(league.name)} Weekly Report</title>
        <style>
          @page{size:9in 16in;margin:0}
          *{box-sizing:border-box}
          :root{--bg:${theme.background};--panel:${theme.panel};--accent:${theme.accent};--ink:${theme.text};--line:color-mix(in srgb,var(--accent) 42%,transparent)}
          body{margin:0;background:var(--bg);color:var(--ink);font-family:Arial,Helvetica,sans-serif}
          .report-actions{display:flex;justify-content:space-between;gap:8px;width:min(100%,540px);margin:0 auto 12px}
          .report-actions button{min-height:34px;padding:0 12px;border:1px solid var(--accent);border-radius:5px;background:var(--accent);color:var(--bg);font-weight:900}
          .report-actions .back-button{background:transparent;color:var(--ink)}
          .sheet{width:min(100%,540px);aspect-ratio:9/16;margin:auto;padding:14px;background:var(--bg);border:2px solid var(--accent);border-radius:16px;display:flex;flex-direction:column;overflow:hidden}
          .hero{display:grid;grid-template-columns:70px 1fr;gap:12px;align-items:center;padding-bottom:11px;border-bottom:1px solid var(--line)}
          .mark{display:grid;place-items:center;width:70px;height:70px;border:2px solid var(--accent);border-radius:13px;background:${theme.background};overflow:hidden}
          .report-logo{display:block;width:64px;height:64px}
          .title{margin:0;font-size:43px;line-height:.9;letter-spacing:2px;font-weight:1000}
          .subtitle{margin:2px 0 0;color:var(--accent);font-size:25px;line-height:1;font-weight:1000;text-transform:uppercase}
          .league-name{margin:7px 0 0;font-size:19px;font-weight:1000;letter-spacing:1px;text-transform:uppercase}
          .date{margin-top:3px;color:rgba(255,255,255,.72);font-size:10px;text-transform:uppercase;letter-spacing:.8px}
          .grid{display:grid;grid-template-columns:1.1fr .9fr;gap:9px;margin-top:9px;flex:1}
          .panel{border:1px solid var(--line);border-radius:9px;background:var(--panel);padding:9px;min-width:0}
          .panel-title{display:inline-block;margin:0 0 8px;padding:4px 8px;border-radius:5px;background:var(--accent);color:var(--bg);font-size:13px;font-weight:1000;text-transform:uppercase}
          .blue-title{background:var(--panel);color:var(--ink);border-left:5px solid var(--accent)}
          .mvp-layout{display:grid;grid-template-columns:88px 1fr;gap:10px;align-items:center}
          .trophy-box{display:grid;place-items:center;aspect-ratio:1;border:2px solid var(--accent);border-radius:9px;color:var(--accent);font-size:42px;font-weight:1000;background:var(--panel)}
          .mvp-name{font-size:34px;line-height:1;font-weight:1000;text-transform:uppercase}
          .mvp-lines{display:grid;gap:5px;margin-top:9px}
          .metric-line{display:flex;align-items:baseline;gap:7px;border-top:1px solid rgba(255,255,255,.12);padding-top:5px;font-weight:900}
          .metric-line b{color:var(--accent);font-size:19px}
          .standings{display:grid;gap:6px}
          .standing-row{display:grid;grid-template-columns:20px 1fr auto;gap:7px;align-items:center;border-bottom:1px solid rgba(255,255,255,.12);padding:4px 0;font-weight:900}
          .standing-row .rank{font-size:21px}
          .standing-row .name{font-size:17px;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
          .standing-row .record{color:var(--accent);font-size:18px}
          .wide{grid-column:1/-1}
          .leaders{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center}
          .leader-title{font-size:9px;font-weight:1000;text-transform:uppercase;letter-spacing:.5px;color:rgba(255,255,255,.82)}
          .leader-name{margin-top:5px;font-size:16px;font-weight:1000;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
          .leader-value{display:inline-block;margin-top:5px;padding:3px 15px;background:var(--accent);color:var(--bg);font-size:20px;font-weight:1000;border-radius:3px}
          .mini-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
          .mini{min-height:96px}
          .mini h3{margin:0 0 8px;font-size:13px;text-transform:uppercase}
          .mini .hot{color:#ff4a36}.mini .rise{color:#9be15d}.mini .cold{color:#5aa7ff}
          .mini-name{font-size:20px;font-weight:1000;text-transform:uppercase}
          .mini-note{margin-top:4px;font-size:12px;font-weight:800;line-height:1.22;color:rgba(255,255,255,.84)}
          .bottom{display:grid;grid-template-columns:.85fr 1.15fr;gap:9px}
          .badge-row{display:grid;grid-template-columns:72px 1fr;gap:9px;align-items:center}
          .badge-row img{width:72px;height:72px;object-fit:contain}
          .badge-player{font-size:21px;font-weight:1000;text-transform:uppercase;color:var(--accent)}
          .badge-name{font-size:15px;font-weight:1000;text-transform:uppercase}
          .match-teams{display:grid;grid-template-columns:1fr 36px 1fr;align-items:center;gap:7px;text-align:center}
          .team-name{font-size:12px;font-weight:1000;text-transform:uppercase}
          .versus{font-size:23px;font-weight:1000;color:var(--accent)}
          .score{margin-top:9px;text-align:center;color:var(--accent);font-size:36px;font-weight:1000}
          .footer{display:flex;justify-content:space-between;align-items:center;margin-top:9px;padding-top:8px;border-top:1px solid var(--line);font-weight:1000;letter-spacing:1px;text-transform:uppercase}
          .footer .brand{font-size:19px}.footer .tag{color:var(--accent);font-size:12px}
          @media screen{body{padding:14px}.sheet{box-shadow:none}}
          @media print{body{background:var(--bg);padding:0}.report-actions{display:none}.sheet{width:9in;height:16in;border-radius:0;border:0}}
          @media (max-width:560px){body{padding:10px}.sheet{width:100%;min-height:auto}.title{font-size:34px}.subtitle{font-size:21px}.league-name{font-size:16px}.mvp-name{font-size:28px}.footer .tag{font-size:10px}}
        </style>
      </head>
      <body>
        <div class="report-actions">
          <button class="back-button" type="button" onclick="window.close()">Back</button>
          <button type="button" onclick="window.print()">Print / Save PDF</button>
        </div>
        <main class="sheet">
          <header class="hero">
            <div class="mark">${logo}</div>
            <div>
              <h1 class="title">SINKD</h1>
              <div class="subtitle">Weekly Report</div>
              <div class="league-name">${escapeHtml(league.name)}</div>
              <div class="date">${escapeHtml(weekRange)}</div>
            </div>
          </header>

          <section class="grid">
            <article class="panel">
              <h2 class="panel-title">MVP of the Week</h2>
              <div class="mvp-layout">
                <div class="trophy-box">1</div>
                <div>
                  <div class="mvp-name">${escapeHtml(mvp.name)}</div>
                  <div class="mvp-lines">
                    <div class="metric-line"><b>${mvp.sinks || 0}</b><span>sinks</span></div>
                    <div class="metric-line"><b>${mvp.points || 0}</b><span>total score</span></div>
                    <div class="metric-line"><b>${mvp.wins || 0}-${mvp.losses || 0}</b><span>record</span></div>
                  </div>
                </div>
              </div>
            </article>

            <article class="panel">
              <h2 class="panel-title blue-title">League Standings</h2>
              <div class="standings">
                ${standings.length ? standings.map((player, index) => weeklyStandingRow(player, index)).join("") : '<p>No weekly league games logged yet.</p>'}
              </div>
            </article>

            <article class="panel wide">
              <h2 class="panel-title blue-title">Stat Leaders</h2>
              <div class="leaders">
                ${weeklyLeaderBox("Sink Leader", sinkLeader, "sinks")}
                ${weeklyLeaderBox("Total Score", scoreLeader, "points")}
                ${weeklyLeaderBox("Return to Sender Leader", returnLeader, "fgDefense")}
              </div>
            </article>

            <article class="mini-grid wide">
              ${weeklyStreakBox("Hot Streak", hotStreak, "hot", "wins")}
              ${weeklyRiserBox(biggestRiser)}
              ${weeklyStreakBox("Cold Streak", coldStreak, "cold", "losses")}
            </article>

            <section class="bottom wide">
              <article class="panel">
                <h2 class="panel-title blue-title">Achievement Unlocked</h2>
                ${weeklyAchievementBox(achievement)}
              </article>
              <article class="panel">
                <h2 class="panel-title">Match of the Week</h2>
                ${weeklyMatchBox(match)}
              </article>
            </section>
          </section>

          <footer class="footer">
            <div class="brand">SINKD</div>
            <div class="tag">Track it. Prove it. Run it.</div>
          </footer>
        </main>
      </body>
    </html>
  `;
}

function weeklyLeagueReportGames(games) {
  return games.filter(isCurrentWeekLeagueGame);
}

function isCurrentWeekLeagueGame(game) {
  const gameTime = new Date(game.createdAt || game.created_at || Date.now()).getTime();
  return Number.isFinite(gameTime) && gameTime >= Date.now() - 7 * 24 * 60 * 60 * 1000;
}

function leagueWeeklyReportDateRange() {
  const end = new Date();
  const start = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const sameYear = start.getFullYear() === end.getFullYear();
  const formatter = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", ...(sameYear ? {} : { year: "numeric" }) });
  const endFormatter = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" });
  return `${formatter.format(start)} - ${endFormatter.format(end)}`;
}

function weeklyReportLogoSvg(theme) {
  const fill = escapeHtml(theme.background);
  const stroke = escapeHtml(theme.text);
  return `
    <svg class="report-logo" viewBox="0 0 120 112" role="img" aria-label="Sinkd logo" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 10 105 27 60 45 15 27Z" fill="${fill}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M15 27 60 45 60 102 18 82C14 80 12 76 12 72V34C12 30 13 28 15 27Z" fill="${fill}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M105 27 60 45 60 102 102 82C106 80 108 76 108 72V34C108 30 107 28 105 27Z" fill="${fill}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round"/>
      <ellipse cx="60" cy="27" rx="8" ry="5" fill="${stroke}"/>
      <ellipse cx="27" cy="45" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(-15 27 45)"/>
      <ellipse cx="38" cy="64" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(-15 38 64)"/>
      <ellipse cx="49" cy="83" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(-15 49 83)"/>
      <ellipse cx="72" cy="54" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(15 72 54)"/>
      <ellipse cx="92" cy="46" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(15 92 46)"/>
      <ellipse cx="82" cy="64" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(15 82 64)"/>
      <ellipse cx="72" cy="82" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(15 72 82)"/>
      <ellipse cx="91" cy="74" rx="4.8" ry="7.4" fill="${stroke}" transform="rotate(15 91 74)"/>
    </svg>
  `;
}

function computeLeagueStatsFromGames(games) {
  const players = {};
  const teams = {};
  games.forEach((game) => {
    game.teams.forEach((team, teamIndex) => {
      const won = game.winnerIndex === teamIndex;
      const teamKey = team.players.join(" / ").toLowerCase();
      if (!teams[teamKey]) teams[teamKey] = { name: team.players.join(" / "), wins: 0, losses: 0, totalPoints: 0, games: 0 };
      teams[teamKey].games += 1;
      teams[teamKey].wins += won ? 1 : 0;
      teams[teamKey].losses += won ? 0 : 1;
      teams[teamKey].totalPoints += team.score || 0;
      team.players.forEach((playerName) => {
        const key = playerName.toLowerCase();
        if (!players[key]) players[key] = { name: playerName, ...emptyBucket() };
        addGameToBucket(players[key], statsForPlayerInGame(game, team, playerName), won);
      });
    });
  });
  Object.values(players).forEach((player) => {
    player.streak = leagueStreakFromGames(games, player.name);
  });
  return { players, teams };
}

function leagueStreakFromGames(games, playerName) {
  const target = cleanText(playerName).toLowerCase();
  let streakType = "";
  let count = 0;

  for (const game of games) {
    const teamIndex = game.teams.findIndex((team) => team.players.some((player) => player.toLowerCase() === target));
    if (teamIndex === -1) continue;
    const result = game.winnerIndex === teamIndex ? "W" : "L";
    if (!streakType) streakType = result;
    if (result !== streakType) break;
    count += 1;
  }

  return count ? { type: streakType, count, label: `${streakType}${count}` } : { type: "", count: 0, label: "-" };
}

function sortPlayersByRecord(a, b) {
  return b.wins - a.wins || winPercent(b) - winPercent(a) || b.sinks - a.sinks || b.points - a.points;
}

function sortWeeklyMvp(a, b) {
  return b.wins - a.wins || b.points - a.points || b.sinks - a.sinks || b.fifas - a.fifas;
}

function topPlayerBy(players, key) {
  return [...players].filter((player) => (player[key] || 0) > 0).sort((a, b) => b[key] - a[key] || b.wins - a.wins || b.points - a.points).at(0);
}

function topStreak(players, type) {
  return [...players].filter((player) => player.streak?.type === type).sort((a, b) => b.streak.count - a.streak.count || b.wins - a.wins).at(0);
}

function weeklyStandingRow(player, index) {
  return `
    <div class="standing-row">
      <span class="rank">${index + 1}</span>
      <span class="name">${escapeHtml(player.name)}</span>
      <span class="record">${player.wins}-${player.losses}</span>
    </div>
  `;
}

function weeklyLeaderBox(title, player, key) {
  return `
    <div>
      <div class="leader-title">${escapeHtml(title)}</div>
      <div class="leader-name">${escapeHtml(player?.name || "No leader yet")}</div>
      <div class="leader-value">${player?.[key] || 0}</div>
    </div>
  `;
}

function weeklyStreakBox(title, player, className, resultLabel) {
  return `
    <article class="panel mini">
      <h3 class="${className}">${escapeHtml(title)}</h3>
      <div class="mini-name">${escapeHtml(player?.name || "No streak yet")}</div>
      <div class="mini-note">${player?.streak?.count || 0} ${resultLabel} in a row</div>
    </article>
  `;
}

function weeklyRiserBox(player) {
  return `
    <article class="panel mini">
      <h3 class="rise">Top Climber</h3>
      <div class="mini-name">${escapeHtml(player?.name || "No games yet")}</div>
      <div class="mini-note">${player ? `${player.wins}-${player.losses} this report` : "Log league games to build the report"}</div>
    </article>
  `;
}

function topLeagueAchievement(players) {
  const unlocked = [];
  players.forEach((player) => {
    achievementDefinitions.forEach((definition) => {
      const rank = achievementRankValue(player[definition.key] || 0, definition.thresholds);
      if (rank) unlocked.push({ player, definition, rank, value: player[definition.key] || 0, tierClass: achievementRankClass(rank) });
    });
    secretAchievementDefinitions.forEach((definition) => {
      if (secretAchievementUnlocked(player, definition)) {
        unlocked.push({ player, definition, rank: 4, value: player[definition.key] || 0, tierClass: definition.tierClass });
      }
    });
  });
  return unlocked.sort((a, b) => b.rank - a.rank || b.value - a.value).at(0);
}

function weeklyAchievementBox(achievement) {
  if (!achievement) {
    return '<p>No league badges unlocked yet.</p>';
  }
  const rankName = achievementRankLabel(achievement.rank);
  return `
    <div class="badge-row">
      <img src="${achievementBadgeSrc(achievement.tierClass)}" alt="${escapeHtml(rankName)} badge" />
      <div>
        <div class="badge-player">${escapeHtml(achievement.player.name)}</div>
        <div class="badge-name">Unlocked ${escapeHtml(rankName)} ${escapeHtml(achievement.definition.label)}</div>
      </div>
    </div>
  `;
}

function matchOfTheWeek(games) {
  return [...games]
    .filter((game) => game.teams?.length >= 2)
    .sort((a, b) => {
      const aTotal = (a.teams[0].score || 0) + (a.teams[1].score || 0);
      const bTotal = (b.teams[0].score || 0) + (b.teams[1].score || 0);
      const aDiff = Math.abs((a.teams[0].score || 0) - (a.teams[1].score || 0));
      const bDiff = Math.abs((b.teams[0].score || 0) - (b.teams[1].score || 0));
      return bTotal - aTotal || aDiff - bDiff;
    })
    .at(0);
}

function weeklyMatchBox(match) {
  if (!match) return "<p>No match logged yet.</p>";
  const left = match.teams[0];
  const right = match.teams[1];
  return `
    <div class="match-teams">
      <div class="team-name">${escapeHtml(left.players.join(" & "))}</div>
      <div class="versus">VS</div>
      <div class="team-name">${escapeHtml(right.players.join(" & "))}</div>
    </div>
    <div class="score">${left.score || 0} - ${right.score || 0}</div>
    <div class="mini-note" style="text-align:center">${escapeHtml(formatDate(match.createdAt || match.created_at || Date.now()))}</div>
  `;
}

function statReportHtml({ leagueOnly = false } = {}) {
  const stats = computePlayerStats();
  const players = Object.values(stats).sort((a, b) => b.overall.wins - a.overall.wins || b.overall.sinks - a.overall.sinks);
  const league = activeLeague();
  const leagueStats = league ? Object.values(computeLeagueStats().players).sort((a, b) => b.wins - a.wins || b.sinks - a.sinks) : [];
  const reportCustomFields = league ? leagueCustomStatFields(league) : [];
  const reportBuckets = leagueOnly ? leagueStats : players.map((player) => player.overall);
  const overallRecord = statReportRecord(reportBuckets);
  const gameRecord = statReportGameRecord();
  const statDate = new Intl.DateTimeFormat(undefined, { month: "short", day: "2-digit", year: "numeric" }).format(new Date());
  const title = leagueOnly && league ? `${league.name} League Statistics` : `${new Date().getFullYear()} Sinkd Stat Tracker`;
  return `
    <!doctype html>
    <html>
      <head>
        <title>Sinkd Stat Report</title>
        <style>
          @page{size:letter portrait;margin:.35in}
          *{box-sizing:border-box}
          body{margin:0;color:#000;background:#fff;font-family:"Courier New",Courier,monospace;font-size:8.7px;line-height:1.17}
          .page{width:100%}
          h1{margin:0 0 2px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700}
          .subhead{text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:10px;margin-bottom:5px}
          .record{font-weight:700;margin:4px 0 5px}
          .notes{margin:2px 0 6px}
          .section-title{margin:8px 0 2px;font-weight:700}
          table{width:100%;border-collapse:collapse;table-layout:auto}
          th,td{padding:1px 3px;text-align:right;vertical-align:top;white-space:nowrap}
          th{font-weight:700;border-top:1px solid #000;border-bottom:1px solid #000}
          td:first-child,th:first-child{text-align:right}
          td:nth-child(2),th:nth-child(2){text-align:left}
          tbody tr.totals td{border-top:1px solid #000;font-weight:700}
          .report-actions{display:flex;justify-content:space-between;gap:8px;margin-bottom:14px;font-family:Arial,Helvetica,sans-serif}
          .report-actions button{min-height:34px;padding:0 12px;border:1px solid #002147;border-radius:4px;background:#002147;color:#fff;font-weight:700}
          .report-actions .back-button{background:#fff;color:#002147}
          .soft{color:#111}
          .break{page-break-before:always}
          @media screen{body{padding:18px}.page{max-width:8.2in;margin:auto}}
          @media print{.report-actions{display:none}}
        </style>
      </head>
      <body>
        <main class="page">
          <div class="report-actions">
            <button class="back-button" type="button" onclick="window.close()">Back</button>
            <button type="button" onclick="window.print()">Print / Save PDF</button>
          </div>
          <h1>${escapeHtml(title)}</h1>
          <div class="subhead">Overall Statistics (as of ${escapeHtml(statDate)})</div>
          <div class="record">Overall Games: ${gameRecord.games} &nbsp;&nbsp; Regular: ${gameRecord.regular} &nbsp;&nbsp; Big: ${gameRecord.big} &nbsp;&nbsp; Tournament: ${gameRecord.tournament}</div>
          <div class="notes">
            Points: ${overallRecord.points} &nbsp;&nbsp;
            Table Hits: ${overallRecord.tableHits} &nbsp;&nbsp;
            Sinks: ${overallRecord.sinks} &nbsp;&nbsp;
            Tinks: ${overallRecord.tinks} &nbsp;&nbsp;
            Field Goals: ${(overallRecord.fgOffense || 0) + (overallRecord.fgDefense || 0)} &nbsp;&nbsp;
            FIFAs: ${overallRecord.fifas} &nbsp;&nbsp;
            Self Sinks: ${overallRecord.selfSinks}
            ${leagueOnly ? reportCustomFields.map(([key, label]) => `&nbsp;&nbsp; ${escapeHtml(label)}: ${overallRecord[key] || 0}`).join("") : ""}
          </div>
          <div class="section-title">${leagueOnly ? "League games Sorted by Win Pct" : "All games Sorted by Win Pct"}</div>
          ${
            leagueOnly
              ? statReportTable(leagueStats.map((player, index) => statReportPlayerRow(index + 1, player.name, player, reportCustomFields)), statReportTotalsRow(overallRecord, reportCustomFields), reportCustomFields)
              : statReportTable(players.map((player, index) => statReportPlayerRow(index + 1, player.name, player.overall)), statReportTotalsRow(overallRecord))
          }
          <div class="section-title">${leagueOnly ? "League games Sorted by Total Sinks" : "All games Sorted by Total Sinks"}</div>
          ${
            leagueOnly
              ? statReportTable([...leagueStats].sort((a, b) => b.sinks - a.sinks || b.wins - a.wins).map((player, index) => statReportPlayerRow(index + 1, player.name, player, reportCustomFields)), statReportTotalsRow(overallRecord, reportCustomFields), reportCustomFields)
              : statReportTable([...players].sort((a, b) => b.overall.sinks - a.overall.sinks || b.overall.wins - a.overall.wins).map((player, index) => statReportPlayerRow(index + 1, player.name, player.overall)), statReportTotalsRow(overallRecord))
          }
          ${
            league && !leagueOnly
              ? `<div class="section-title">${escapeHtml(league.name)} League Statistics</div>
                 ${statReportTable(leagueStats.map((player, index) => statReportPlayerRow(index + 1, player.name, player, reportCustomFields)), statReportTotalsRow(statReportRecord(leagueStats), reportCustomFields), reportCustomFields)}`
              : ""
          }
        </main>
      </body>
    </html>
  `;
}

function statReportTable(rows, totalsRow = "", customFields = []) {
  const customHeaders = customFields.map(([, label]) => `<th title="${escapeHtml(label)}">${escapeHtml(label)}</th>`).join("");
  const columnCount = 14 + customFields.length;
  return `
    <table>
      <thead>
        <tr>
          <th>#</th><th>Player</th><th>GP</th><th>W-L</th><th>WIN%</th><th>PTS</th><th>TH</th><th>SNK</th><th>TNK</th><th>OFF</th><th>DEF</th><th>FIFA</th>${customHeaders}<th>SS</th><th>PPG</th>
        </tr>
      </thead>
      <tbody>${rows.length ? `${rows.join("")}${totalsRow}` : `<tr><td colspan="${columnCount}">No stats yet.</td></tr>`}</tbody>
    </table>
  `;
}

function statReportPlayerRow(index, name, stats, customFields = []) {
  const pointsPerGame = stats.games ? ((stats.points || 0) / stats.games).toFixed(1) : "0.0";
  const customCells = customFields.map(([key]) => `<td>${stats[key] || 0}</td>`).join("");
  return `
    <tr>
      <td>${index}</td>
      <td>${escapeHtml(name)}</td>
      <td>${stats.games || 0}</td>
      <td>${stats.wins}-${stats.losses}</td>
      <td>${formatPercent(winPercent(stats))}</td>
      <td>${stats.points || 0}</td>
      <td>${stats.tableHits || 0}</td>
      <td>${stats.sinks || 0}</td>
      <td>${stats.tinks || 0}</td>
      <td>${stats.fgOffense || 0}</td>
      <td>${stats.fgDefense || 0}</td>
      <td>${stats.fifas || 0}</td>
      ${customCells}
      <td>${stats.selfSinks || 0}</td>
      <td>${pointsPerGame}</td>
    </tr>
  `;
}

function statReportTotalsRow(totals, customFields = []) {
  const pointsPerGame = totals.games ? ((totals.points || 0) / totals.games).toFixed(1) : "0.0";
  const customCells = customFields.map(([key]) => `<td>${totals[key] || 0}</td>`).join("");
  return `
    <tr class="totals">
      <td></td><td>Totals</td><td>${totals.games}</td><td>${totals.wins}-${totals.losses}</td><td>${formatPercent(winPercent(totals))}</td>
      <td>${totals.points}</td><td>${totals.tableHits}</td><td>${totals.sinks}</td><td>${totals.tinks}</td>
      <td>${totals.fgOffense}</td><td>${totals.fgDefense}</td><td>${totals.fifas}</td>${customCells}<td>${totals.selfSinks}</td><td>${pointsPerGame}</td>
    </tr>
  `;
}

function statReportRecord(buckets) {
  return buckets.reduce(
    (total, bucket) => {
      total.games += bucket.games || 0;
      total.wins += bucket.wins || 0;
      total.losses += bucket.losses || 0;
      leagueAggregateStatFields.forEach(([key]) => {
        total[key] += bucket[key] || 0;
      });
      return total;
    },
    { ...emptyBucket() },
  );
}

function statReportGameRecord() {
  const tournament = state.tournaments.flatMap((item) =>
    item.rounds.flatMap((round) => round.matches.flatMap(matchLoggedGames)),
  ).length;
  return {
    games: state.regularGames.length + state.bigGames.length + tournament,
    regular: state.regularGames.length,
    big: state.bigGames.length,
    tournament,
  };
}

function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatScheduledDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date and time unavailable";
  const dateText = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
  const timeText = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
  return `${dateText} at ${timeText}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
