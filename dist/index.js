// Decky Loader will pass this api in, it's versioned to allow for backwards compatibility.
// @ts-ignore

// Prevents it from being duplicated in output.
const manifest = {"name":"Game Music Manager","author":"Saad Alareqi","version":"1.8.0","flags":[],"api_version":1,"publish":{"tags":["audio"],"description":"Play theme songs on your game pages","image":"https://raw.githubusercontent.com/MegalonVII/GameMusicManager/main/assets/publish_image.png"}};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
// Initialize
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
// Version 1 throws on version mismatch so we have to account for that here.
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
// TODO these could use a lot of JSDoc
const call = api.call;
const routerHook = api.routerHook;
const toaster = api.toaster;

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } } return target; }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var {
        attr,
        size,
        title
      } = props,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function GiMusicalNotes (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M98.05 18.54c-11.46-.08-23.59 1.28-36.08 3.99L130.1 261.1c-14.2-5.1-31.18-6.2-48.09-3.2-39.17 6.9-67.15 33.8-62.52 59.8 4.64 26.1 40.14 41.7 79.33 34.7 39.08-6.9 67.08-33.7 62.38-59.8-22.1-80.8-44.4-163-66.39-244.21 50.69 3.59 72.59 31.58 90.59 60.31-.5-62.33-37.7-89.81-87.35-90.16zm310.65 30.7c-13.9.1-28.8 2.59-44.1 7.22l87.1 232.44c-14.6-3.9-31.6-3.7-48.3.7-38.4 10-64.2 39-57.5 64.6 6.7 25.7 43.4 38.3 81.8 28.2 38.5-10 64.2-39 57.5-64.6-28.6-78.8-57.3-158.9-85.8-238.2 50.8-.5 74.9 25.7 95.2 52.9-5.2-58.55-40.4-83.61-85.9-83.26zM258.4 163.5l1.8 248.1c-12.3-8.6-28.4-14.3-45.6-15.9-39.4-3.8-73.7 14.5-76.2 41-2.5 26.3 27.7 50.8 67.1 54.5 39.7 3.9 73.7-14.5 76.3-40.9.2-83.8.8-168.9 1.3-253.1 47.9 17 61.6 49.8 71.2 82.4 19.9-74.1-27.9-112.3-95.9-116.1z"},"child":[]}]})(props);
}

const defaultSettings = {
    defaultMuted: false,
    useYtDlp: false,
    downloadAudio: false,
    invidiousInstance: 'https://inv.tux.pizza',
    volume: 1,
    musicProvider: 'youtube'
};
const useSettings = () => {
    const [settings, setSettings] = SP_REACT.useState(defaultSettings);
    const [isLoading, setIsLoading] = SP_REACT.useState(true);
    SP_REACT.useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            const savedSettings = await call('get_setting', 'settings', settings);
            setSettings(savedSettings);
            setIsLoading(false);
        };
        getData();
    }, []);
    async function updateSettings(key, value) {
        setSettings((oldSettings) => {
            const newSettings = { ...oldSettings, [key]: value };
            call('set_setting', 'settings', newSettings).catch(console.error);
            return newSettings;
        });
    }
    function setDefaultMuted(value) {
        updateSettings('defaultMuted', value);
    }
    function setUseYtDlp(value) {
        updateSettings('useYtDlp', value);
        updateSettings('downloadAudio', value);
    }
    function setDownloadAudio(value) {
        updateSettings('downloadAudio', value);
    }
    function setInvidiousInstance(value) {
        updateSettings('invidiousInstance', value);
    }
    function setVolume(value) {
        updateSettings('volume', value);
    }
    function setMusicProvider(value) {
        updateSettings('musicProvider', value);
    }
    return {
        settings,
        setDefaultMuted,
        setUseYtDlp,
        setDownloadAudio,
        setInvidiousInstance,
        setVolume,
        setMusicProvider,
        isLoading
    };
};

var about = "About";
var aboutDescription = "Play theme songs on your game pages";
var aboutLabel = "About Game Music Manager";
var backupOverrides = "Backup overrides";
var backupOverridesLabel = "Backup all overrides";
var backupSuccessful = "Backup successful";
var backupSuccessfulDetails = "Overrides have been backed up.";
var changeThemeMusic = "Music Manager";
var close = "Close";
var defaultMuted = "Default Muted";
var defaultMutedDescription = "Don't play music unless manually set";
var deleteDownloads = "Delete downloads";
var deleteDownloadsConfirm = "Are you sure you want to delete all downloaded music?";
var deleteDownloadsDescription = "Delete all downloaded music. This will not reset overrides.";
var deleteDownloadsLabel = "Delete all downloads";
var deleteOverrides = "Delete Overrides";
var deleteOverridesConfirm = "Are you sure you want to delete all overrides?";
var deleteOverridesDescription = "This will also delete all backups of your overrides!";
var deleteOverridesLabel = "Delete all overrides";
var download = "Download";
var downloadAudio = "Download Music";
var downloadAudioDescription = "Download selected music instead of streaming it. Only applies to newly made selections.";
var downloadFailed = "Download failed";
var downloadFailedDetail = "Could not download this music.";
var downloadRestoreSuccessful = "Downloads successful";
var downloadRestoreSuccessfulDetails = "All missing songs have been downloaded.";
var extras = "Extras";
var gameSettings = "Game Settings";
var gameVolumeDescription = "Adjust music volume for this game";
var helpTranslate = "Help translate";
var invidiousInstance = "Invidious Instance";
var invidiousInstanceDescription = "Which Invidious instance would you like to use for searching and getting audio?";
var noMusicLabel = "No Music";
var overrides = "Overrides";
var play = "Play";
var reset = "Reset";
var resetVolume = "Reset";
var restoreDownloads = "Restore downloads";
var restoreDownloadsConfirm = "Download all missing songs?";
var restoreDownloadsConfirmDescription = "This will download up to {num} songs and might take a while.";
var restoreDownloadsDescription = "Download all songs from manually set overrides that haven't been downloaded yet.";
var restoreDownloadsLabel = "Restore missing downloads";
var restoreDownloadsOperation = "Downloading {current}/{total}...";
var restoreDownloadsOperationTitle = "Downloading missing songs...";
var restoreOverrides = "Select backup";
var restoreOverridesConfirm = "Restore this backup?";
var restoreOverridesConfirmDetails = "This will overwrite all your current overrides!";
var restoreOverridesLabel = "Restore overrides from backup";
var restoreSuccessful = "Restore successful";
var restoreSuccessfulDetails = "Overrides have been restored from backup.";
var search = "Search";
var select = "Select";
var selected = "Selected";
var settings = "Settings";
var showQrCode = "Show QR Code";
var stop = "Stop";
var supportDescription = "Visit the Steam Deck Homebrew Discord deckbrew.xyz/discord";
var supportLabel = "Support";
var useYtDlp = "Use yt-dlp";
var useYtDlpDescription = "Access YouTube directly without Invidious";
var volume = "Music Volume";
var volumeDescription = "Adjust music volume";
var musicProvider = "Music Provider";
var musicProviderDescription = "Where to look for music (YouTube or KHInsider)";
var en = {
	about: about,
	aboutDescription: aboutDescription,
	aboutLabel: aboutLabel,
	backupOverrides: backupOverrides,
	backupOverridesLabel: backupOverridesLabel,
	backupSuccessful: backupSuccessful,
	backupSuccessfulDetails: backupSuccessfulDetails,
	changeThemeMusic: changeThemeMusic,
	close: close,
	defaultMuted: defaultMuted,
	defaultMutedDescription: defaultMutedDescription,
	deleteDownloads: deleteDownloads,
	deleteDownloadsConfirm: deleteDownloadsConfirm,
	deleteDownloadsDescription: deleteDownloadsDescription,
	deleteDownloadsLabel: deleteDownloadsLabel,
	deleteOverrides: deleteOverrides,
	deleteOverridesConfirm: deleteOverridesConfirm,
	deleteOverridesDescription: deleteOverridesDescription,
	deleteOverridesLabel: deleteOverridesLabel,
	download: download,
	downloadAudio: downloadAudio,
	downloadAudioDescription: downloadAudioDescription,
	downloadFailed: downloadFailed,
	downloadFailedDetail: downloadFailedDetail,
	downloadRestoreSuccessful: downloadRestoreSuccessful,
	downloadRestoreSuccessfulDetails: downloadRestoreSuccessfulDetails,
	extras: extras,
	gameSettings: gameSettings,
	gameVolumeDescription: gameVolumeDescription,
	helpTranslate: helpTranslate,
	invidiousInstance: invidiousInstance,
	invidiousInstanceDescription: invidiousInstanceDescription,
	noMusicLabel: noMusicLabel,
	overrides: overrides,
	play: play,
	reset: reset,
	resetVolume: resetVolume,
	restoreDownloads: restoreDownloads,
	restoreDownloadsConfirm: restoreDownloadsConfirm,
	restoreDownloadsConfirmDescription: restoreDownloadsConfirmDescription,
	restoreDownloadsDescription: restoreDownloadsDescription,
	restoreDownloadsLabel: restoreDownloadsLabel,
	restoreDownloadsOperation: restoreDownloadsOperation,
	restoreDownloadsOperationTitle: restoreDownloadsOperationTitle,
	restoreOverrides: restoreOverrides,
	restoreOverridesConfirm: restoreOverridesConfirm,
	restoreOverridesConfirmDetails: restoreOverridesConfirmDetails,
	restoreOverridesLabel: restoreOverridesLabel,
	restoreSuccessful: restoreSuccessful,
	restoreSuccessfulDetails: restoreSuccessfulDetails,
	search: search,
	select: select,
	selected: selected,
	settings: settings,
	showQrCode: showQrCode,
	stop: stop,
	supportDescription: supportDescription,
	supportLabel: supportLabel,
	useYtDlp: useYtDlp,
	useYtDlpDescription: useYtDlpDescription,
	volume: volume,
	volumeDescription: volumeDescription,
	musicProvider: musicProvider,
	musicProviderDescription: musicProviderDescription
};

const languages = {
    en
};

function getCurrentLanguage() {
    const steamLang = window.LocalizationManager.m_rgLocalesToUse[0];
    const lang = steamLang.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    return languages[lang] ? lang : 'en';
}
function useTranslations() {
    const [lang] = SP_REACT.useState(getCurrentLanguage());
    return function (key, replacements = {}) {
        let result;
        const langObj = languages[lang];
        const enObj = languages.en;
        if (langObj?.[key]?.length) {
            result = langObj[key];
        }
        else if (enObj?.[key]?.length) {
            result = enObj[key];
        }
        else {
            result = key;
        }
        // Based on this generic replacement solution: https://stackoverflow.com/a/61634647
        return result.replace(/{\w+}/g, (placeholder) => replacements[placeholder.substring(1, placeholder.length - 1)] ||
            placeholder);
    };
}

// THIS FILE IS AUTO GENERATED
function FaYoutube (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 576 512"},"child":[{"tag":"path","attr":{"d":"M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"},"child":[]}]})(props);
}function FaCheck (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"},"child":[]}]})(props);
}function FaDownload (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M216 0h80c13.3 0 24 10.7 24 24v168h87.7c17.8 0 26.7 21.5 14.1 34.1L269.7 378.3c-7.5 7.5-19.8 7.5-27.3 0L90.1 226.1c-12.6-12.6-3.7-34.1 14.1-34.1H192V24c0-13.3 10.7-24 24-24zm296 376v112c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V376c0-13.3 10.7-24 24-24h146.7l49 49c20.1 20.1 52.5 20.1 72.6 0l49-49H488c13.3 0 24 10.7 24 24zm-124 88c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm64 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z"},"child":[]}]})(props);
}function FaSave (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M433.941 129.941l-83.882-83.882A48 48 0 0 0 316.118 32H48C21.49 32 0 53.49 0 80v352c0 26.51 21.49 48 48 48h352c26.51 0 48-21.49 48-48V163.882a48 48 0 0 0-14.059-33.941zM224 416c-35.346 0-64-28.654-64-64 0-35.346 28.654-64 64-64s64 28.654 64 64c0 35.346-28.654 64-64 64zm96-304.52V212c0 6.627-5.373 12-12 12H76c-6.627 0-12-5.373-12-12V108c0-6.627 5.373-12 12-12h228.52c3.183 0 6.235 1.264 8.485 3.515l3.48 3.48A11.996 11.996 0 0 1 320 111.48z"},"child":[]}]})(props);
}function FaUndo (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M212.333 224.333H12c-6.627 0-12-5.373-12-12V12C0 5.373 5.373 0 12 0h48c6.627 0 12 5.373 12 12v78.112C117.773 39.279 184.26 7.47 258.175 8.007c136.906.994 246.448 111.623 246.157 248.532C504.041 393.258 393.12 504 256.333 504c-64.089 0-122.496-24.313-166.51-64.215-5.099-4.622-5.334-12.554-.467-17.42l33.967-33.967c4.474-4.474 11.662-4.717 16.401-.525C170.76 415.336 211.58 432 256.333 432c97.268 0 176-78.716 176-176 0-97.267-78.716-176-176-176-58.496 0-110.28 28.476-142.274 72.333h98.274c6.627 0 12 5.373 12 12v48c0 6.627-5.373 12-12 12z"},"child":[]}]})(props);
}function FaVolumeMute (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zM461.64 256l45.64-45.64c6.3-6.3 6.3-16.52 0-22.82l-22.82-22.82c-6.3-6.3-16.52-6.3-22.82 0L416 210.36l-45.64-45.64c-6.3-6.3-16.52-6.3-22.82 0l-22.82 22.82c-6.3 6.3-6.3 16.52 0 22.82L370.36 256l-45.63 45.63c-6.3 6.3-6.3 16.52 0 22.82l22.82 22.82c6.3 6.3 16.52 6.3 22.82 0L416 301.64l45.64 45.64c6.3 6.3 16.52 6.3 22.82 0l22.82-22.82c6.3-6.3 6.3-16.52 0-22.82L461.64 256z"},"child":[]}]})(props);
}function FaVolumeUp (props) {
  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 576 512"},"child":[{"tag":"path","attr":{"d":"M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zm233.32-51.08c-11.17-7.33-26.18-4.24-33.51 6.95-7.34 11.17-4.22 26.18 6.95 33.51 66.27 43.49 105.82 116.6 105.82 195.58 0 78.98-39.55 152.09-105.82 195.58-11.17 7.32-14.29 22.34-6.95 33.5 7.04 10.71 21.93 14.56 33.51 6.95C528.27 439.58 576 351.33 576 256S528.27 72.43 448.35 19.97zM480 256c0-63.53-32.06-121.94-85.77-156.24-11.19-7.14-26.03-3.82-33.12 7.46s-3.78 26.21 7.41 33.36C408.27 165.97 432 209.11 432 256s-23.73 90.03-63.48 115.42c-11.19 7.14-14.5 22.07-7.41 33.36 6.51 10.36 21.12 15.14 33.12 7.46C447.94 377.94 480 319.54 480 256zm-141.77-76.87c-11.58-6.33-26.19-2.16-32.61 9.45-6.39 11.61-2.16 26.2 9.45 32.61C327.98 228.28 336 241.63 336 256c0 14.38-8.02 27.72-20.92 34.81-11.61 6.41-15.84 21-9.45 32.61 6.43 11.66 21.05 15.8 32.61 9.45 28.23-15.55 45.77-45 45.77-76.88s-17.54-61.32-45.78-76.86z"},"child":[]}]})(props);
}

var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

function commonjsRequire(path) {
	throw new Error('Could not dynamically require "' + path + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}

var localforage$1 = {exports: {}};

/*!
    localForage -- Offline Storage, Improved
    Version 1.10.0
    https://localforage.github.io/localForage
    (c) 2013-2017 Mozilla, Apache License 2.0
*/

(function (module, exports) {
	(function(f){{module.exports=f();}})(function(){return (function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof commonjsRequire=="function"&&commonjsRequire;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw (f.code="MODULE_NOT_FOUND", f)}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r);}return n[o].exports}var i=typeof commonjsRequire=="function"&&commonjsRequire;for(var o=0;o<r.length;o++)s(r[o]);return s})({1:[function(_dereq_,module,exports){
	(function (global){
	var Mutation = global.MutationObserver || global.WebKitMutationObserver;

	var scheduleDrain;

	{
	  if (Mutation) {
	    var called = 0;
	    var observer = new Mutation(nextTick);
	    var element = global.document.createTextNode('');
	    observer.observe(element, {
	      characterData: true
	    });
	    scheduleDrain = function () {
	      element.data = (called = ++called % 2);
	    };
	  } else if (!global.setImmediate && typeof global.MessageChannel !== 'undefined') {
	    var channel = new global.MessageChannel();
	    channel.port1.onmessage = nextTick;
	    scheduleDrain = function () {
	      channel.port2.postMessage(0);
	    };
	  } else if ('document' in global && 'onreadystatechange' in global.document.createElement('script')) {
	    scheduleDrain = function () {

	      // Create a <script> element; its readystatechange event will be fired asynchronously once it is inserted
	      // into the document. Do so, thus queuing up the task. Remember to clean up once it's been called.
	      var scriptEl = global.document.createElement('script');
	      scriptEl.onreadystatechange = function () {
	        nextTick();

	        scriptEl.onreadystatechange = null;
	        scriptEl.parentNode.removeChild(scriptEl);
	        scriptEl = null;
	      };
	      global.document.documentElement.appendChild(scriptEl);
	    };
	  } else {
	    scheduleDrain = function () {
	      setTimeout(nextTick, 0);
	    };
	  }
	}

	var draining;
	var queue = [];
	//named nextTick for less confusing stack traces
	function nextTick() {
	  draining = true;
	  var i, oldQueue;
	  var len = queue.length;
	  while (len) {
	    oldQueue = queue;
	    queue = [];
	    i = -1;
	    while (++i < len) {
	      oldQueue[i]();
	    }
	    len = queue.length;
	  }
	  draining = false;
	}

	module.exports = immediate;
	function immediate(task) {
	  if (queue.push(task) === 1 && !draining) {
	    scheduleDrain();
	  }
	}

	}).call(this,typeof commonjsGlobal !== "undefined" ? commonjsGlobal : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
	},{}],2:[function(_dereq_,module,exports){
	var immediate = _dereq_(1);

	/* istanbul ignore next */
	function INTERNAL() {}

	var handlers = {};

	var REJECTED = ['REJECTED'];
	var FULFILLED = ['FULFILLED'];
	var PENDING = ['PENDING'];

	module.exports = Promise;

	function Promise(resolver) {
	  if (typeof resolver !== 'function') {
	    throw new TypeError('resolver must be a function');
	  }
	  this.state = PENDING;
	  this.queue = [];
	  this.outcome = void 0;
	  if (resolver !== INTERNAL) {
	    safelyResolveThenable(this, resolver);
	  }
	}

	Promise.prototype["catch"] = function (onRejected) {
	  return this.then(null, onRejected);
	};
	Promise.prototype.then = function (onFulfilled, onRejected) {
	  if (typeof onFulfilled !== 'function' && this.state === FULFILLED ||
	    typeof onRejected !== 'function' && this.state === REJECTED) {
	    return this;
	  }
	  var promise = new this.constructor(INTERNAL);
	  if (this.state !== PENDING) {
	    var resolver = this.state === FULFILLED ? onFulfilled : onRejected;
	    unwrap(promise, resolver, this.outcome);
	  } else {
	    this.queue.push(new QueueItem(promise, onFulfilled, onRejected));
	  }

	  return promise;
	};
	function QueueItem(promise, onFulfilled, onRejected) {
	  this.promise = promise;
	  if (typeof onFulfilled === 'function') {
	    this.onFulfilled = onFulfilled;
	    this.callFulfilled = this.otherCallFulfilled;
	  }
	  if (typeof onRejected === 'function') {
	    this.onRejected = onRejected;
	    this.callRejected = this.otherCallRejected;
	  }
	}
	QueueItem.prototype.callFulfilled = function (value) {
	  handlers.resolve(this.promise, value);
	};
	QueueItem.prototype.otherCallFulfilled = function (value) {
	  unwrap(this.promise, this.onFulfilled, value);
	};
	QueueItem.prototype.callRejected = function (value) {
	  handlers.reject(this.promise, value);
	};
	QueueItem.prototype.otherCallRejected = function (value) {
	  unwrap(this.promise, this.onRejected, value);
	};

	function unwrap(promise, func, value) {
	  immediate(function () {
	    var returnValue;
	    try {
	      returnValue = func(value);
	    } catch (e) {
	      return handlers.reject(promise, e);
	    }
	    if (returnValue === promise) {
	      handlers.reject(promise, new TypeError('Cannot resolve promise with itself'));
	    } else {
	      handlers.resolve(promise, returnValue);
	    }
	  });
	}

	handlers.resolve = function (self, value) {
	  var result = tryCatch(getThen, value);
	  if (result.status === 'error') {
	    return handlers.reject(self, result.value);
	  }
	  var thenable = result.value;

	  if (thenable) {
	    safelyResolveThenable(self, thenable);
	  } else {
	    self.state = FULFILLED;
	    self.outcome = value;
	    var i = -1;
	    var len = self.queue.length;
	    while (++i < len) {
	      self.queue[i].callFulfilled(value);
	    }
	  }
	  return self;
	};
	handlers.reject = function (self, error) {
	  self.state = REJECTED;
	  self.outcome = error;
	  var i = -1;
	  var len = self.queue.length;
	  while (++i < len) {
	    self.queue[i].callRejected(error);
	  }
	  return self;
	};

	function getThen(obj) {
	  // Make sure we only access the accessor once as required by the spec
	  var then = obj && obj.then;
	  if (obj && (typeof obj === 'object' || typeof obj === 'function') && typeof then === 'function') {
	    return function appyThen() {
	      then.apply(obj, arguments);
	    };
	  }
	}

	function safelyResolveThenable(self, thenable) {
	  // Either fulfill, reject or reject with error
	  var called = false;
	  function onError(value) {
	    if (called) {
	      return;
	    }
	    called = true;
	    handlers.reject(self, value);
	  }

	  function onSuccess(value) {
	    if (called) {
	      return;
	    }
	    called = true;
	    handlers.resolve(self, value);
	  }

	  function tryToUnwrap() {
	    thenable(onSuccess, onError);
	  }

	  var result = tryCatch(tryToUnwrap);
	  if (result.status === 'error') {
	    onError(result.value);
	  }
	}

	function tryCatch(func, value) {
	  var out = {};
	  try {
	    out.value = func(value);
	    out.status = 'success';
	  } catch (e) {
	    out.status = 'error';
	    out.value = e;
	  }
	  return out;
	}

	Promise.resolve = resolve;
	function resolve(value) {
	  if (value instanceof this) {
	    return value;
	  }
	  return handlers.resolve(new this(INTERNAL), value);
	}

	Promise.reject = reject;
	function reject(reason) {
	  var promise = new this(INTERNAL);
	  return handlers.reject(promise, reason);
	}

	Promise.all = all;
	function all(iterable) {
	  var self = this;
	  if (Object.prototype.toString.call(iterable) !== '[object Array]') {
	    return this.reject(new TypeError('must be an array'));
	  }

	  var len = iterable.length;
	  var called = false;
	  if (!len) {
	    return this.resolve([]);
	  }

	  var values = new Array(len);
	  var resolved = 0;
	  var i = -1;
	  var promise = new this(INTERNAL);

	  while (++i < len) {
	    allResolver(iterable[i], i);
	  }
	  return promise;
	  function allResolver(value, i) {
	    self.resolve(value).then(resolveFromAll, function (error) {
	      if (!called) {
	        called = true;
	        handlers.reject(promise, error);
	      }
	    });
	    function resolveFromAll(outValue) {
	      values[i] = outValue;
	      if (++resolved === len && !called) {
	        called = true;
	        handlers.resolve(promise, values);
	      }
	    }
	  }
	}

	Promise.race = race;
	function race(iterable) {
	  var self = this;
	  if (Object.prototype.toString.call(iterable) !== '[object Array]') {
	    return this.reject(new TypeError('must be an array'));
	  }

	  var len = iterable.length;
	  var called = false;
	  if (!len) {
	    return this.resolve([]);
	  }

	  var i = -1;
	  var promise = new this(INTERNAL);

	  while (++i < len) {
	    resolver(iterable[i]);
	  }
	  return promise;
	  function resolver(value) {
	    self.resolve(value).then(function (response) {
	      if (!called) {
	        called = true;
	        handlers.resolve(promise, response);
	      }
	    }, function (error) {
	      if (!called) {
	        called = true;
	        handlers.reject(promise, error);
	      }
	    });
	  }
	}

	},{"1":1}],3:[function(_dereq_,module,exports){
	(function (global){
	if (typeof global.Promise !== 'function') {
	  global.Promise = _dereq_(2);
	}

	}).call(this,typeof commonjsGlobal !== "undefined" ? commonjsGlobal : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
	},{"2":2}],4:[function(_dereq_,module,exports){

	var _typeof = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function (obj) { return typeof obj; } : function (obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; };

	function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

	function getIDB() {
	    /* global indexedDB,webkitIndexedDB,mozIndexedDB,OIndexedDB,msIndexedDB */
	    try {
	        if (typeof indexedDB !== 'undefined') {
	            return indexedDB;
	        }
	        if (typeof webkitIndexedDB !== 'undefined') {
	            return webkitIndexedDB;
	        }
	        if (typeof mozIndexedDB !== 'undefined') {
	            return mozIndexedDB;
	        }
	        if (typeof OIndexedDB !== 'undefined') {
	            return OIndexedDB;
	        }
	        if (typeof msIndexedDB !== 'undefined') {
	            return msIndexedDB;
	        }
	    } catch (e) {
	        return;
	    }
	}

	var idb = getIDB();

	function isIndexedDBValid() {
	    try {
	        // Initialize IndexedDB; fall back to vendor-prefixed versions
	        // if needed.
	        if (!idb || !idb.open) {
	            return false;
	        }
	        // We mimic PouchDB here;
	        //
	        // We test for openDatabase because IE Mobile identifies itself
	        // as Safari. Oh the lulz...
	        var isSafari = typeof openDatabase !== 'undefined' && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform);

	        var hasFetch = typeof fetch === 'function' && fetch.toString().indexOf('[native code') !== -1;

	        // Safari <10.1 does not meet our requirements for IDB support
	        // (see: https://github.com/pouchdb/pouchdb/issues/5572).
	        // Safari 10.1 shipped with fetch, we can use that to detect it.
	        // Note: this creates issues with `window.fetch` polyfills and
	        // overrides; see:
	        // https://github.com/localForage/localForage/issues/856
	        return (!isSafari || hasFetch) && typeof indexedDB !== 'undefined' &&
	        // some outdated implementations of IDB that appear on Samsung
	        // and HTC Android devices <4.4 are missing IDBKeyRange
	        // See: https://github.com/mozilla/localForage/issues/128
	        // See: https://github.com/mozilla/localForage/issues/272
	        typeof IDBKeyRange !== 'undefined';
	    } catch (e) {
	        return false;
	    }
	}

	// Abstracts constructing a Blob object, so it also works in older
	// browsers that don't support the native Blob constructor. (i.e.
	// old QtWebKit versions, at least).
	// Abstracts constructing a Blob object, so it also works in older
	// browsers that don't support the native Blob constructor. (i.e.
	// old QtWebKit versions, at least).
	function createBlob(parts, properties) {
	    /* global BlobBuilder,MSBlobBuilder,MozBlobBuilder,WebKitBlobBuilder */
	    parts = parts || [];
	    properties = properties || {};
	    try {
	        return new Blob(parts, properties);
	    } catch (e) {
	        if (e.name !== 'TypeError') {
	            throw e;
	        }
	        var Builder = typeof BlobBuilder !== 'undefined' ? BlobBuilder : typeof MSBlobBuilder !== 'undefined' ? MSBlobBuilder : typeof MozBlobBuilder !== 'undefined' ? MozBlobBuilder : WebKitBlobBuilder;
	        var builder = new Builder();
	        for (var i = 0; i < parts.length; i += 1) {
	            builder.append(parts[i]);
	        }
	        return builder.getBlob(properties.type);
	    }
	}

	// This is CommonJS because lie is an external dependency, so Rollup
	// can just ignore it.
	if (typeof Promise === 'undefined') {
	    // In the "nopromises" build this will just throw if you don't have
	    // a global promise object, but it would throw anyway later.
	    _dereq_(3);
	}
	var Promise$1 = Promise;

	function executeCallback(promise, callback) {
	    if (callback) {
	        promise.then(function (result) {
	            callback(null, result);
	        }, function (error) {
	            callback(error);
	        });
	    }
	}

	function executeTwoCallbacks(promise, callback, errorCallback) {
	    if (typeof callback === 'function') {
	        promise.then(callback);
	    }

	    if (typeof errorCallback === 'function') {
	        promise["catch"](errorCallback);
	    }
	}

	function normalizeKey(key) {
	    // Cast the key to a string, as that's all we can set as a key.
	    if (typeof key !== 'string') {
	        console.warn(key + ' used as a key, but it is not a string.');
	        key = String(key);
	    }

	    return key;
	}

	function getCallback() {
	    if (arguments.length && typeof arguments[arguments.length - 1] === 'function') {
	        return arguments[arguments.length - 1];
	    }
	}

	// Some code originally from async_storage.js in
	// [Gaia](https://github.com/mozilla-b2g/gaia).

	var DETECT_BLOB_SUPPORT_STORE = 'local-forage-detect-blob-support';
	var supportsBlobs = void 0;
	var dbContexts = {};
	var toString = Object.prototype.toString;

	// Transaction Modes
	var READ_ONLY = 'readonly';
	var READ_WRITE = 'readwrite';

	// Transform a binary string to an array buffer, because otherwise
	// weird stuff happens when you try to work with the binary string directly.
	// It is known.
	// From http://stackoverflow.com/questions/14967647/ (continues on next line)
	// encode-decode-image-with-base64-breaks-image (2013-04-21)
	function _binStringToArrayBuffer(bin) {
	    var length = bin.length;
	    var buf = new ArrayBuffer(length);
	    var arr = new Uint8Array(buf);
	    for (var i = 0; i < length; i++) {
	        arr[i] = bin.charCodeAt(i);
	    }
	    return buf;
	}

	//
	// Blobs are not supported in all versions of IndexedDB, notably
	// Chrome <37 and Android <5. In those versions, storing a blob will throw.
	//
	// Various other blob bugs exist in Chrome v37-42 (inclusive).
	// Detecting them is expensive and confusing to users, and Chrome 37-42
	// is at very low usage worldwide, so we do a hacky userAgent check instead.
	//
	// content-type bug: https://code.google.com/p/chromium/issues/detail?id=408120
	// 404 bug: https://code.google.com/p/chromium/issues/detail?id=447916
	// FileReader bug: https://code.google.com/p/chromium/issues/detail?id=447836
	//
	// Code borrowed from PouchDB. See:
	// https://github.com/pouchdb/pouchdb/blob/master/packages/node_modules/pouchdb-adapter-idb/src/blobSupport.js
	//
	function _checkBlobSupportWithoutCaching(idb) {
	    return new Promise$1(function (resolve) {
	        var txn = idb.transaction(DETECT_BLOB_SUPPORT_STORE, READ_WRITE);
	        var blob = createBlob(['']);
	        txn.objectStore(DETECT_BLOB_SUPPORT_STORE).put(blob, 'key');

	        txn.onabort = function (e) {
	            // If the transaction aborts now its due to not being able to
	            // write to the database, likely due to the disk being full
	            e.preventDefault();
	            e.stopPropagation();
	            resolve(false);
	        };

	        txn.oncomplete = function () {
	            var matchedChrome = navigator.userAgent.match(/Chrome\/(\d+)/);
	            var matchedEdge = navigator.userAgent.match(/Edge\//);
	            // MS Edge pretends to be Chrome 42:
	            // https://msdn.microsoft.com/en-us/library/hh869301%28v=vs.85%29.aspx
	            resolve(matchedEdge || !matchedChrome || parseInt(matchedChrome[1], 10) >= 43);
	        };
	    })["catch"](function () {
	        return false; // error, so assume unsupported
	    });
	}

	function _checkBlobSupport(idb) {
	    if (typeof supportsBlobs === 'boolean') {
	        return Promise$1.resolve(supportsBlobs);
	    }
	    return _checkBlobSupportWithoutCaching(idb).then(function (value) {
	        supportsBlobs = value;
	        return supportsBlobs;
	    });
	}

	function _deferReadiness(dbInfo) {
	    var dbContext = dbContexts[dbInfo.name];

	    // Create a deferred object representing the current database operation.
	    var deferredOperation = {};

	    deferredOperation.promise = new Promise$1(function (resolve, reject) {
	        deferredOperation.resolve = resolve;
	        deferredOperation.reject = reject;
	    });

	    // Enqueue the deferred operation.
	    dbContext.deferredOperations.push(deferredOperation);

	    // Chain its promise to the database readiness.
	    if (!dbContext.dbReady) {
	        dbContext.dbReady = deferredOperation.promise;
	    } else {
	        dbContext.dbReady = dbContext.dbReady.then(function () {
	            return deferredOperation.promise;
	        });
	    }
	}

	function _advanceReadiness(dbInfo) {
	    var dbContext = dbContexts[dbInfo.name];

	    // Dequeue a deferred operation.
	    var deferredOperation = dbContext.deferredOperations.pop();

	    // Resolve its promise (which is part of the database readiness
	    // chain of promises).
	    if (deferredOperation) {
	        deferredOperation.resolve();
	        return deferredOperation.promise;
	    }
	}

	function _rejectReadiness(dbInfo, err) {
	    var dbContext = dbContexts[dbInfo.name];

	    // Dequeue a deferred operation.
	    var deferredOperation = dbContext.deferredOperations.pop();

	    // Reject its promise (which is part of the database readiness
	    // chain of promises).
	    if (deferredOperation) {
	        deferredOperation.reject(err);
	        return deferredOperation.promise;
	    }
	}

	function _getConnection(dbInfo, upgradeNeeded) {
	    return new Promise$1(function (resolve, reject) {
	        dbContexts[dbInfo.name] = dbContexts[dbInfo.name] || createDbContext();

	        if (dbInfo.db) {
	            if (upgradeNeeded) {
	                _deferReadiness(dbInfo);
	                dbInfo.db.close();
	            } else {
	                return resolve(dbInfo.db);
	            }
	        }

	        var dbArgs = [dbInfo.name];

	        if (upgradeNeeded) {
	            dbArgs.push(dbInfo.version);
	        }

	        var openreq = idb.open.apply(idb, dbArgs);

	        if (upgradeNeeded) {
	            openreq.onupgradeneeded = function (e) {
	                var db = openreq.result;
	                try {
	                    db.createObjectStore(dbInfo.storeName);
	                    if (e.oldVersion <= 1) {
	                        // Added when support for blob shims was added
	                        db.createObjectStore(DETECT_BLOB_SUPPORT_STORE);
	                    }
	                } catch (ex) {
	                    if (ex.name === 'ConstraintError') {
	                        console.warn('The database "' + dbInfo.name + '"' + ' has been upgraded from version ' + e.oldVersion + ' to version ' + e.newVersion + ', but the storage "' + dbInfo.storeName + '" already exists.');
	                    } else {
	                        throw ex;
	                    }
	                }
	            };
	        }

	        openreq.onerror = function (e) {
	            e.preventDefault();
	            reject(openreq.error);
	        };

	        openreq.onsuccess = function () {
	            var db = openreq.result;
	            db.onversionchange = function (e) {
	                // Triggered when the database is modified (e.g. adding an objectStore) or
	                // deleted (even when initiated by other sessions in different tabs).
	                // Closing the connection here prevents those operations from being blocked.
	                // If the database is accessed again later by this instance, the connection
	                // will be reopened or the database recreated as needed.
	                e.target.close();
	            };
	            resolve(db);
	            _advanceReadiness(dbInfo);
	        };
	    });
	}

	function _getOriginalConnection(dbInfo) {
	    return _getConnection(dbInfo, false);
	}

	function _getUpgradedConnection(dbInfo) {
	    return _getConnection(dbInfo, true);
	}

	function _isUpgradeNeeded(dbInfo, defaultVersion) {
	    if (!dbInfo.db) {
	        return true;
	    }

	    var isNewStore = !dbInfo.db.objectStoreNames.contains(dbInfo.storeName);
	    var isDowngrade = dbInfo.version < dbInfo.db.version;
	    var isUpgrade = dbInfo.version > dbInfo.db.version;

	    if (isDowngrade) {
	        // If the version is not the default one
	        // then warn for impossible downgrade.
	        if (dbInfo.version !== defaultVersion) {
	            console.warn('The database "' + dbInfo.name + '"' + " can't be downgraded from version " + dbInfo.db.version + ' to version ' + dbInfo.version + '.');
	        }
	        // Align the versions to prevent errors.
	        dbInfo.version = dbInfo.db.version;
	    }

	    if (isUpgrade || isNewStore) {
	        // If the store is new then increment the version (if needed).
	        // This will trigger an "upgradeneeded" event which is required
	        // for creating a store.
	        if (isNewStore) {
	            var incVersion = dbInfo.db.version + 1;
	            if (incVersion > dbInfo.version) {
	                dbInfo.version = incVersion;
	            }
	        }

	        return true;
	    }

	    return false;
	}

	// encode a blob for indexeddb engines that don't support blobs
	function _encodeBlob(blob) {
	    return new Promise$1(function (resolve, reject) {
	        var reader = new FileReader();
	        reader.onerror = reject;
	        reader.onloadend = function (e) {
	            var base64 = btoa(e.target.result || '');
	            resolve({
	                __local_forage_encoded_blob: true,
	                data: base64,
	                type: blob.type
	            });
	        };
	        reader.readAsBinaryString(blob);
	    });
	}

	// decode an encoded blob
	function _decodeBlob(encodedBlob) {
	    var arrayBuff = _binStringToArrayBuffer(atob(encodedBlob.data));
	    return createBlob([arrayBuff], { type: encodedBlob.type });
	}

	// is this one of our fancy encoded blobs?
	function _isEncodedBlob(value) {
	    return value && value.__local_forage_encoded_blob;
	}

	// Specialize the default `ready()` function by making it dependent
	// on the current database operations. Thus, the driver will be actually
	// ready when it's been initialized (default) *and* there are no pending
	// operations on the database (initiated by some other instances).
	function _fullyReady(callback) {
	    var self = this;

	    var promise = self._initReady().then(function () {
	        var dbContext = dbContexts[self._dbInfo.name];

	        if (dbContext && dbContext.dbReady) {
	            return dbContext.dbReady;
	        }
	    });

	    executeTwoCallbacks(promise, callback, callback);
	    return promise;
	}

	// Try to establish a new db connection to replace the
	// current one which is broken (i.e. experiencing
	// InvalidStateError while creating a transaction).
	function _tryReconnect(dbInfo) {
	    _deferReadiness(dbInfo);

	    var dbContext = dbContexts[dbInfo.name];
	    var forages = dbContext.forages;

	    for (var i = 0; i < forages.length; i++) {
	        var forage = forages[i];
	        if (forage._dbInfo.db) {
	            forage._dbInfo.db.close();
	            forage._dbInfo.db = null;
	        }
	    }
	    dbInfo.db = null;

	    return _getOriginalConnection(dbInfo).then(function (db) {
	        dbInfo.db = db;
	        if (_isUpgradeNeeded(dbInfo)) {
	            // Reopen the database for upgrading.
	            return _getUpgradedConnection(dbInfo);
	        }
	        return db;
	    }).then(function (db) {
	        // store the latest db reference
	        // in case the db was upgraded
	        dbInfo.db = dbContext.db = db;
	        for (var i = 0; i < forages.length; i++) {
	            forages[i]._dbInfo.db = db;
	        }
	    })["catch"](function (err) {
	        _rejectReadiness(dbInfo, err);
	        throw err;
	    });
	}

	// FF doesn't like Promises (micro-tasks) and IDDB store operations,
	// so we have to do it with callbacks
	function createTransaction(dbInfo, mode, callback, retries) {
	    if (retries === undefined) {
	        retries = 1;
	    }

	    try {
	        var tx = dbInfo.db.transaction(dbInfo.storeName, mode);
	        callback(null, tx);
	    } catch (err) {
	        if (retries > 0 && (!dbInfo.db || err.name === 'InvalidStateError' || err.name === 'NotFoundError')) {
	            return Promise$1.resolve().then(function () {
	                if (!dbInfo.db || err.name === 'NotFoundError' && !dbInfo.db.objectStoreNames.contains(dbInfo.storeName) && dbInfo.version <= dbInfo.db.version) {
	                    // increase the db version, to create the new ObjectStore
	                    if (dbInfo.db) {
	                        dbInfo.version = dbInfo.db.version + 1;
	                    }
	                    // Reopen the database for upgrading.
	                    return _getUpgradedConnection(dbInfo);
	                }
	            }).then(function () {
	                return _tryReconnect(dbInfo).then(function () {
	                    createTransaction(dbInfo, mode, callback, retries - 1);
	                });
	            })["catch"](callback);
	        }

	        callback(err);
	    }
	}

	function createDbContext() {
	    return {
	        // Running localForages sharing a database.
	        forages: [],
	        // Shared database.
	        db: null,
	        // Database readiness (promise).
	        dbReady: null,
	        // Deferred operations on the database.
	        deferredOperations: []
	    };
	}

	// Open the IndexedDB database (automatically creates one if one didn't
	// previously exist), using any options set in the config.
	function _initStorage(options) {
	    var self = this;
	    var dbInfo = {
	        db: null
	    };

	    if (options) {
	        for (var i in options) {
	            dbInfo[i] = options[i];
	        }
	    }

	    // Get the current context of the database;
	    var dbContext = dbContexts[dbInfo.name];

	    // ...or create a new context.
	    if (!dbContext) {
	        dbContext = createDbContext();
	        // Register the new context in the global container.
	        dbContexts[dbInfo.name] = dbContext;
	    }

	    // Register itself as a running localForage in the current context.
	    dbContext.forages.push(self);

	    // Replace the default `ready()` function with the specialized one.
	    if (!self._initReady) {
	        self._initReady = self.ready;
	        self.ready = _fullyReady;
	    }

	    // Create an array of initialization states of the related localForages.
	    var initPromises = [];

	    function ignoreErrors() {
	        // Don't handle errors here,
	        // just makes sure related localForages aren't pending.
	        return Promise$1.resolve();
	    }

	    for (var j = 0; j < dbContext.forages.length; j++) {
	        var forage = dbContext.forages[j];
	        if (forage !== self) {
	            // Don't wait for itself...
	            initPromises.push(forage._initReady()["catch"](ignoreErrors));
	        }
	    }

	    // Take a snapshot of the related localForages.
	    var forages = dbContext.forages.slice(0);

	    // Initialize the connection process only when
	    // all the related localForages aren't pending.
	    return Promise$1.all(initPromises).then(function () {
	        dbInfo.db = dbContext.db;
	        // Get the connection or open a new one without upgrade.
	        return _getOriginalConnection(dbInfo);
	    }).then(function (db) {
	        dbInfo.db = db;
	        if (_isUpgradeNeeded(dbInfo, self._defaultConfig.version)) {
	            // Reopen the database for upgrading.
	            return _getUpgradedConnection(dbInfo);
	        }
	        return db;
	    }).then(function (db) {
	        dbInfo.db = dbContext.db = db;
	        self._dbInfo = dbInfo;
	        // Share the final connection amongst related localForages.
	        for (var k = 0; k < forages.length; k++) {
	            var forage = forages[k];
	            if (forage !== self) {
	                // Self is already up-to-date.
	                forage._dbInfo.db = dbInfo.db;
	                forage._dbInfo.version = dbInfo.version;
	            }
	        }
	    });
	}

	function getItem(key, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_ONLY, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    var req = store.get(key);

	                    req.onsuccess = function () {
	                        var value = req.result;
	                        if (value === undefined) {
	                            value = null;
	                        }
	                        if (_isEncodedBlob(value)) {
	                            value = _decodeBlob(value);
	                        }
	                        resolve(value);
	                    };

	                    req.onerror = function () {
	                        reject(req.error);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Iterate over all items stored in database.
	function iterate(iterator, callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_ONLY, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    var req = store.openCursor();
	                    var iterationNumber = 1;

	                    req.onsuccess = function () {
	                        var cursor = req.result;

	                        if (cursor) {
	                            var value = cursor.value;
	                            if (_isEncodedBlob(value)) {
	                                value = _decodeBlob(value);
	                            }
	                            var result = iterator(value, cursor.key, iterationNumber++);

	                            // when the iterator callback returns any
	                            // (non-`undefined`) value, then we stop
	                            // the iteration immediately
	                            if (result !== void 0) {
	                                resolve(result);
	                            } else {
	                                cursor["continue"]();
	                            }
	                        } else {
	                            resolve();
	                        }
	                    };

	                    req.onerror = function () {
	                        reject(req.error);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);

	    return promise;
	}

	function setItem(key, value, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = new Promise$1(function (resolve, reject) {
	        var dbInfo;
	        self.ready().then(function () {
	            dbInfo = self._dbInfo;
	            if (toString.call(value) === '[object Blob]') {
	                return _checkBlobSupport(dbInfo.db).then(function (blobSupport) {
	                    if (blobSupport) {
	                        return value;
	                    }
	                    return _encodeBlob(value);
	                });
	            }
	            return value;
	        }).then(function (value) {
	            createTransaction(self._dbInfo, READ_WRITE, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);

	                    // The reason we don't _save_ null is because IE 10 does
	                    // not support saving the `null` type in IndexedDB. How
	                    // ironic, given the bug below!
	                    // See: https://github.com/mozilla/localForage/issues/161
	                    if (value === null) {
	                        value = undefined;
	                    }

	                    var req = store.put(value, key);

	                    transaction.oncomplete = function () {
	                        // Cast to undefined so the value passed to
	                        // callback/promise is the same as what one would get out
	                        // of `getItem()` later. This leads to some weirdness
	                        // (setItem('foo', undefined) will return `null`), but
	                        // it's not my fault localStorage is our baseline and that
	                        // it's weird.
	                        if (value === undefined) {
	                            value = null;
	                        }

	                        resolve(value);
	                    };
	                    transaction.onabort = transaction.onerror = function () {
	                        var err = req.error ? req.error : req.transaction.error;
	                        reject(err);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function removeItem(key, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_WRITE, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    // We use a Grunt task to make this safe for IE and some
	                    // versions of Android (including those used by Cordova).
	                    // Normally IE won't like `.delete()` and will insist on
	                    // using `['delete']()`, but we have a build step that
	                    // fixes this for us now.
	                    var req = store["delete"](key);
	                    transaction.oncomplete = function () {
	                        resolve();
	                    };

	                    transaction.onerror = function () {
	                        reject(req.error);
	                    };

	                    // The request will be also be aborted if we've exceeded our storage
	                    // space.
	                    transaction.onabort = function () {
	                        var err = req.error ? req.error : req.transaction.error;
	                        reject(err);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function clear(callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_WRITE, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    var req = store.clear();

	                    transaction.oncomplete = function () {
	                        resolve();
	                    };

	                    transaction.onabort = transaction.onerror = function () {
	                        var err = req.error ? req.error : req.transaction.error;
	                        reject(err);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function length(callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_ONLY, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    var req = store.count();

	                    req.onsuccess = function () {
	                        resolve(req.result);
	                    };

	                    req.onerror = function () {
	                        reject(req.error);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function key(n, callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        if (n < 0) {
	            resolve(null);

	            return;
	        }

	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_ONLY, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    var advanced = false;
	                    var req = store.openKeyCursor();

	                    req.onsuccess = function () {
	                        var cursor = req.result;
	                        if (!cursor) {
	                            // this means there weren't enough keys
	                            resolve(null);

	                            return;
	                        }

	                        if (n === 0) {
	                            // We have the first key, return it if that's what they
	                            // wanted.
	                            resolve(cursor.key);
	                        } else {
	                            if (!advanced) {
	                                // Otherwise, ask the cursor to skip ahead n
	                                // records.
	                                advanced = true;
	                                cursor.advance(n);
	                            } else {
	                                // When we get here, we've got the nth key.
	                                resolve(cursor.key);
	                            }
	                        }
	                    };

	                    req.onerror = function () {
	                        reject(req.error);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function keys(callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            createTransaction(self._dbInfo, READ_ONLY, function (err, transaction) {
	                if (err) {
	                    return reject(err);
	                }

	                try {
	                    var store = transaction.objectStore(self._dbInfo.storeName);
	                    var req = store.openKeyCursor();
	                    var keys = [];

	                    req.onsuccess = function () {
	                        var cursor = req.result;

	                        if (!cursor) {
	                            resolve(keys);
	                            return;
	                        }

	                        keys.push(cursor.key);
	                        cursor["continue"]();
	                    };

	                    req.onerror = function () {
	                        reject(req.error);
	                    };
	                } catch (e) {
	                    reject(e);
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function dropInstance(options, callback) {
	    callback = getCallback.apply(this, arguments);

	    var currentConfig = this.config();
	    options = typeof options !== 'function' && options || {};
	    if (!options.name) {
	        options.name = options.name || currentConfig.name;
	        options.storeName = options.storeName || currentConfig.storeName;
	    }

	    var self = this;
	    var promise;
	    if (!options.name) {
	        promise = Promise$1.reject('Invalid arguments');
	    } else {
	        var isCurrentDb = options.name === currentConfig.name && self._dbInfo.db;

	        var dbPromise = isCurrentDb ? Promise$1.resolve(self._dbInfo.db) : _getOriginalConnection(options).then(function (db) {
	            var dbContext = dbContexts[options.name];
	            var forages = dbContext.forages;
	            dbContext.db = db;
	            for (var i = 0; i < forages.length; i++) {
	                forages[i]._dbInfo.db = db;
	            }
	            return db;
	        });

	        if (!options.storeName) {
	            promise = dbPromise.then(function (db) {
	                _deferReadiness(options);

	                var dbContext = dbContexts[options.name];
	                var forages = dbContext.forages;

	                db.close();
	                for (var i = 0; i < forages.length; i++) {
	                    var forage = forages[i];
	                    forage._dbInfo.db = null;
	                }

	                var dropDBPromise = new Promise$1(function (resolve, reject) {
	                    var req = idb.deleteDatabase(options.name);

	                    req.onerror = function () {
	                        var db = req.result;
	                        if (db) {
	                            db.close();
	                        }
	                        reject(req.error);
	                    };

	                    req.onblocked = function () {
	                        // Closing all open connections in onversionchange handler should prevent this situation, but if
	                        // we do get here, it just means the request remains pending - eventually it will succeed or error
	                        console.warn('dropInstance blocked for database "' + options.name + '" until all open connections are closed');
	                    };

	                    req.onsuccess = function () {
	                        var db = req.result;
	                        if (db) {
	                            db.close();
	                        }
	                        resolve(db);
	                    };
	                });

	                return dropDBPromise.then(function (db) {
	                    dbContext.db = db;
	                    for (var i = 0; i < forages.length; i++) {
	                        var _forage = forages[i];
	                        _advanceReadiness(_forage._dbInfo);
	                    }
	                })["catch"](function (err) {
	                    (_rejectReadiness(options, err) || Promise$1.resolve())["catch"](function () {});
	                    throw err;
	                });
	            });
	        } else {
	            promise = dbPromise.then(function (db) {
	                if (!db.objectStoreNames.contains(options.storeName)) {
	                    return;
	                }

	                var newVersion = db.version + 1;

	                _deferReadiness(options);

	                var dbContext = dbContexts[options.name];
	                var forages = dbContext.forages;

	                db.close();
	                for (var i = 0; i < forages.length; i++) {
	                    var forage = forages[i];
	                    forage._dbInfo.db = null;
	                    forage._dbInfo.version = newVersion;
	                }

	                var dropObjectPromise = new Promise$1(function (resolve, reject) {
	                    var req = idb.open(options.name, newVersion);

	                    req.onerror = function (err) {
	                        var db = req.result;
	                        db.close();
	                        reject(err);
	                    };

	                    req.onupgradeneeded = function () {
	                        var db = req.result;
	                        db.deleteObjectStore(options.storeName);
	                    };

	                    req.onsuccess = function () {
	                        var db = req.result;
	                        db.close();
	                        resolve(db);
	                    };
	                });

	                return dropObjectPromise.then(function (db) {
	                    dbContext.db = db;
	                    for (var j = 0; j < forages.length; j++) {
	                        var _forage2 = forages[j];
	                        _forage2._dbInfo.db = db;
	                        _advanceReadiness(_forage2._dbInfo);
	                    }
	                })["catch"](function (err) {
	                    (_rejectReadiness(options, err) || Promise$1.resolve())["catch"](function () {});
	                    throw err;
	                });
	            });
	        }
	    }

	    executeCallback(promise, callback);
	    return promise;
	}

	var asyncStorage = {
	    _driver: 'asyncStorage',
	    _initStorage: _initStorage,
	    _support: isIndexedDBValid(),
	    iterate: iterate,
	    getItem: getItem,
	    setItem: setItem,
	    removeItem: removeItem,
	    clear: clear,
	    length: length,
	    key: key,
	    keys: keys,
	    dropInstance: dropInstance
	};

	function isWebSQLValid() {
	    return typeof openDatabase === 'function';
	}

	// Sadly, the best way to save binary data in WebSQL/localStorage is serializing
	// it to Base64, so this is how we store it to prevent very strange errors with less
	// verbose ways of binary <-> string data storage.
	var BASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

	var BLOB_TYPE_PREFIX = '~~local_forage_type~';
	var BLOB_TYPE_PREFIX_REGEX = /^~~local_forage_type~([^~]+)~/;

	var SERIALIZED_MARKER = '__lfsc__:';
	var SERIALIZED_MARKER_LENGTH = SERIALIZED_MARKER.length;

	// OMG the serializations!
	var TYPE_ARRAYBUFFER = 'arbf';
	var TYPE_BLOB = 'blob';
	var TYPE_INT8ARRAY = 'si08';
	var TYPE_UINT8ARRAY = 'ui08';
	var TYPE_UINT8CLAMPEDARRAY = 'uic8';
	var TYPE_INT16ARRAY = 'si16';
	var TYPE_INT32ARRAY = 'si32';
	var TYPE_UINT16ARRAY = 'ur16';
	var TYPE_UINT32ARRAY = 'ui32';
	var TYPE_FLOAT32ARRAY = 'fl32';
	var TYPE_FLOAT64ARRAY = 'fl64';
	var TYPE_SERIALIZED_MARKER_LENGTH = SERIALIZED_MARKER_LENGTH + TYPE_ARRAYBUFFER.length;

	var toString$1 = Object.prototype.toString;

	function stringToBuffer(serializedString) {
	    // Fill the string into a ArrayBuffer.
	    var bufferLength = serializedString.length * 0.75;
	    var len = serializedString.length;
	    var i;
	    var p = 0;
	    var encoded1, encoded2, encoded3, encoded4;

	    if (serializedString[serializedString.length - 1] === '=') {
	        bufferLength--;
	        if (serializedString[serializedString.length - 2] === '=') {
	            bufferLength--;
	        }
	    }

	    var buffer = new ArrayBuffer(bufferLength);
	    var bytes = new Uint8Array(buffer);

	    for (i = 0; i < len; i += 4) {
	        encoded1 = BASE_CHARS.indexOf(serializedString[i]);
	        encoded2 = BASE_CHARS.indexOf(serializedString[i + 1]);
	        encoded3 = BASE_CHARS.indexOf(serializedString[i + 2]);
	        encoded4 = BASE_CHARS.indexOf(serializedString[i + 3]);

	        /*jslint bitwise: true */
	        bytes[p++] = encoded1 << 2 | encoded2 >> 4;
	        bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
	        bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
	    }
	    return buffer;
	}

	// Converts a buffer to a string to store, serialized, in the backend
	// storage library.
	function bufferToString(buffer) {
	    // base64-arraybuffer
	    var bytes = new Uint8Array(buffer);
	    var base64String = '';
	    var i;

	    for (i = 0; i < bytes.length; i += 3) {
	        /*jslint bitwise: true */
	        base64String += BASE_CHARS[bytes[i] >> 2];
	        base64String += BASE_CHARS[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];
	        base64String += BASE_CHARS[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];
	        base64String += BASE_CHARS[bytes[i + 2] & 63];
	    }

	    if (bytes.length % 3 === 2) {
	        base64String = base64String.substring(0, base64String.length - 1) + '=';
	    } else if (bytes.length % 3 === 1) {
	        base64String = base64String.substring(0, base64String.length - 2) + '==';
	    }

	    return base64String;
	}

	// Serialize a value, afterwards executing a callback (which usually
	// instructs the `setItem()` callback/promise to be executed). This is how
	// we store binary data with localStorage.
	function serialize(value, callback) {
	    var valueType = '';
	    if (value) {
	        valueType = toString$1.call(value);
	    }

	    // Cannot use `value instanceof ArrayBuffer` or such here, as these
	    // checks fail when running the tests using casper.js...
	    //
	    // TODO: See why those tests fail and use a better solution.
	    if (value && (valueType === '[object ArrayBuffer]' || value.buffer && toString$1.call(value.buffer) === '[object ArrayBuffer]')) {
	        // Convert binary arrays to a string and prefix the string with
	        // a special marker.
	        var buffer;
	        var marker = SERIALIZED_MARKER;

	        if (value instanceof ArrayBuffer) {
	            buffer = value;
	            marker += TYPE_ARRAYBUFFER;
	        } else {
	            buffer = value.buffer;

	            if (valueType === '[object Int8Array]') {
	                marker += TYPE_INT8ARRAY;
	            } else if (valueType === '[object Uint8Array]') {
	                marker += TYPE_UINT8ARRAY;
	            } else if (valueType === '[object Uint8ClampedArray]') {
	                marker += TYPE_UINT8CLAMPEDARRAY;
	            } else if (valueType === '[object Int16Array]') {
	                marker += TYPE_INT16ARRAY;
	            } else if (valueType === '[object Uint16Array]') {
	                marker += TYPE_UINT16ARRAY;
	            } else if (valueType === '[object Int32Array]') {
	                marker += TYPE_INT32ARRAY;
	            } else if (valueType === '[object Uint32Array]') {
	                marker += TYPE_UINT32ARRAY;
	            } else if (valueType === '[object Float32Array]') {
	                marker += TYPE_FLOAT32ARRAY;
	            } else if (valueType === '[object Float64Array]') {
	                marker += TYPE_FLOAT64ARRAY;
	            } else {
	                callback(new Error('Failed to get type for BinaryArray'));
	            }
	        }

	        callback(marker + bufferToString(buffer));
	    } else if (valueType === '[object Blob]') {
	        // Conver the blob to a binaryArray and then to a string.
	        var fileReader = new FileReader();

	        fileReader.onload = function () {
	            // Backwards-compatible prefix for the blob type.
	            var str = BLOB_TYPE_PREFIX + value.type + '~' + bufferToString(this.result);

	            callback(SERIALIZED_MARKER + TYPE_BLOB + str);
	        };

	        fileReader.readAsArrayBuffer(value);
	    } else {
	        try {
	            callback(JSON.stringify(value));
	        } catch (e) {
	            console.error("Couldn't convert value into a JSON string: ", value);

	            callback(null, e);
	        }
	    }
	}

	// Deserialize data we've inserted into a value column/field. We place
	// special markers into our strings to mark them as encoded; this isn't
	// as nice as a meta field, but it's the only sane thing we can do whilst
	// keeping localStorage support intact.
	//
	// Oftentimes this will just deserialize JSON content, but if we have a
	// special marker (SERIALIZED_MARKER, defined above), we will extract
	// some kind of arraybuffer/binary data/typed array out of the string.
	function deserialize(value) {
	    // If we haven't marked this string as being specially serialized (i.e.
	    // something other than serialized JSON), we can just return it and be
	    // done with it.
	    if (value.substring(0, SERIALIZED_MARKER_LENGTH) !== SERIALIZED_MARKER) {
	        return JSON.parse(value);
	    }

	    // The following code deals with deserializing some kind of Blob or
	    // TypedArray. First we separate out the type of data we're dealing
	    // with from the data itself.
	    var serializedString = value.substring(TYPE_SERIALIZED_MARKER_LENGTH);
	    var type = value.substring(SERIALIZED_MARKER_LENGTH, TYPE_SERIALIZED_MARKER_LENGTH);

	    var blobType;
	    // Backwards-compatible blob type serialization strategy.
	    // DBs created with older versions of localForage will simply not have the blob type.
	    if (type === TYPE_BLOB && BLOB_TYPE_PREFIX_REGEX.test(serializedString)) {
	        var matcher = serializedString.match(BLOB_TYPE_PREFIX_REGEX);
	        blobType = matcher[1];
	        serializedString = serializedString.substring(matcher[0].length);
	    }
	    var buffer = stringToBuffer(serializedString);

	    // Return the right type based on the code/type set during
	    // serialization.
	    switch (type) {
	        case TYPE_ARRAYBUFFER:
	            return buffer;
	        case TYPE_BLOB:
	            return createBlob([buffer], { type: blobType });
	        case TYPE_INT8ARRAY:
	            return new Int8Array(buffer);
	        case TYPE_UINT8ARRAY:
	            return new Uint8Array(buffer);
	        case TYPE_UINT8CLAMPEDARRAY:
	            return new Uint8ClampedArray(buffer);
	        case TYPE_INT16ARRAY:
	            return new Int16Array(buffer);
	        case TYPE_UINT16ARRAY:
	            return new Uint16Array(buffer);
	        case TYPE_INT32ARRAY:
	            return new Int32Array(buffer);
	        case TYPE_UINT32ARRAY:
	            return new Uint32Array(buffer);
	        case TYPE_FLOAT32ARRAY:
	            return new Float32Array(buffer);
	        case TYPE_FLOAT64ARRAY:
	            return new Float64Array(buffer);
	        default:
	            throw new Error('Unkown type: ' + type);
	    }
	}

	var localforageSerializer = {
	    serialize: serialize,
	    deserialize: deserialize,
	    stringToBuffer: stringToBuffer,
	    bufferToString: bufferToString
	};

	/*
	 * Includes code from:
	 *
	 * base64-arraybuffer
	 * https://github.com/niklasvh/base64-arraybuffer
	 *
	 * Copyright (c) 2012 Niklas von Hertzen
	 * Licensed under the MIT license.
	 */

	function createDbTable(t, dbInfo, callback, errorCallback) {
	    t.executeSql('CREATE TABLE IF NOT EXISTS ' + dbInfo.storeName + ' ' + '(id INTEGER PRIMARY KEY, key unique, value)', [], callback, errorCallback);
	}

	// Open the WebSQL database (automatically creates one if one didn't
	// previously exist), using any options set in the config.
	function _initStorage$1(options) {
	    var self = this;
	    var dbInfo = {
	        db: null
	    };

	    if (options) {
	        for (var i in options) {
	            dbInfo[i] = typeof options[i] !== 'string' ? options[i].toString() : options[i];
	        }
	    }

	    var dbInfoPromise = new Promise$1(function (resolve, reject) {
	        // Open the database; the openDatabase API will automatically
	        // create it for us if it doesn't exist.
	        try {
	            dbInfo.db = openDatabase(dbInfo.name, String(dbInfo.version), dbInfo.description, dbInfo.size);
	        } catch (e) {
	            return reject(e);
	        }

	        // Create our key/value table if it doesn't exist.
	        dbInfo.db.transaction(function (t) {
	            createDbTable(t, dbInfo, function () {
	                self._dbInfo = dbInfo;
	                resolve();
	            }, function (t, error) {
	                reject(error);
	            });
	        }, reject);
	    });

	    dbInfo.serializer = localforageSerializer;
	    return dbInfoPromise;
	}

	function tryExecuteSql(t, dbInfo, sqlStatement, args, callback, errorCallback) {
	    t.executeSql(sqlStatement, args, callback, function (t, error) {
	        if (error.code === error.SYNTAX_ERR) {
	            t.executeSql('SELECT name FROM sqlite_master ' + "WHERE type='table' AND name = ?", [dbInfo.storeName], function (t, results) {
	                if (!results.rows.length) {
	                    // if the table is missing (was deleted)
	                    // re-create it table and retry
	                    createDbTable(t, dbInfo, function () {
	                        t.executeSql(sqlStatement, args, callback, errorCallback);
	                    }, errorCallback);
	                } else {
	                    errorCallback(t, error);
	                }
	            }, errorCallback);
	        } else {
	            errorCallback(t, error);
	        }
	    }, errorCallback);
	}

	function getItem$1(key, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;
	            dbInfo.db.transaction(function (t) {
	                tryExecuteSql(t, dbInfo, 'SELECT * FROM ' + dbInfo.storeName + ' WHERE key = ? LIMIT 1', [key], function (t, results) {
	                    var result = results.rows.length ? results.rows.item(0).value : null;

	                    // Check to see if this is serialized content we need to
	                    // unpack.
	                    if (result) {
	                        result = dbInfo.serializer.deserialize(result);
	                    }

	                    resolve(result);
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function iterate$1(iterator, callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;

	            dbInfo.db.transaction(function (t) {
	                tryExecuteSql(t, dbInfo, 'SELECT * FROM ' + dbInfo.storeName, [], function (t, results) {
	                    var rows = results.rows;
	                    var length = rows.length;

	                    for (var i = 0; i < length; i++) {
	                        var item = rows.item(i);
	                        var result = item.value;

	                        // Check to see if this is serialized content
	                        // we need to unpack.
	                        if (result) {
	                            result = dbInfo.serializer.deserialize(result);
	                        }

	                        result = iterator(result, item.key, i + 1);

	                        // void(0) prevents problems with redefinition
	                        // of `undefined`.
	                        if (result !== void 0) {
	                            resolve(result);
	                            return;
	                        }
	                    }

	                    resolve();
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function _setItem(key, value, callback, retriesLeft) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            // The localStorage API doesn't return undefined values in an
	            // "expected" way, so undefined is always cast to null in all
	            // drivers. See: https://github.com/mozilla/localForage/pull/42
	            if (value === undefined) {
	                value = null;
	            }

	            // Save the original value to pass to the callback.
	            var originalValue = value;

	            var dbInfo = self._dbInfo;
	            dbInfo.serializer.serialize(value, function (value, error) {
	                if (error) {
	                    reject(error);
	                } else {
	                    dbInfo.db.transaction(function (t) {
	                        tryExecuteSql(t, dbInfo, 'INSERT OR REPLACE INTO ' + dbInfo.storeName + ' ' + '(key, value) VALUES (?, ?)', [key, value], function () {
	                            resolve(originalValue);
	                        }, function (t, error) {
	                            reject(error);
	                        });
	                    }, function (sqlError) {
	                        // The transaction failed; check
	                        // to see if it's a quota error.
	                        if (sqlError.code === sqlError.QUOTA_ERR) {
	                            // We reject the callback outright for now, but
	                            // it's worth trying to re-run the transaction.
	                            // Even if the user accepts the prompt to use
	                            // more storage on Safari, this error will
	                            // be called.
	                            //
	                            // Try to re-run the transaction.
	                            if (retriesLeft > 0) {
	                                resolve(_setItem.apply(self, [key, originalValue, callback, retriesLeft - 1]));
	                                return;
	                            }
	                            reject(sqlError);
	                        }
	                    });
	                }
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function setItem$1(key, value, callback) {
	    return _setItem.apply(this, [key, value, callback, 1]);
	}

	function removeItem$1(key, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;
	            dbInfo.db.transaction(function (t) {
	                tryExecuteSql(t, dbInfo, 'DELETE FROM ' + dbInfo.storeName + ' WHERE key = ?', [key], function () {
	                    resolve();
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Deletes every item in the table.
	// TODO: Find out if this resets the AUTO_INCREMENT number.
	function clear$1(callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;
	            dbInfo.db.transaction(function (t) {
	                tryExecuteSql(t, dbInfo, 'DELETE FROM ' + dbInfo.storeName, [], function () {
	                    resolve();
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Does a simple `COUNT(key)` to get the number of items stored in
	// localForage.
	function length$1(callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;
	            dbInfo.db.transaction(function (t) {
	                // Ahhh, SQL makes this one soooooo easy.
	                tryExecuteSql(t, dbInfo, 'SELECT COUNT(key) as c FROM ' + dbInfo.storeName, [], function (t, results) {
	                    var result = results.rows.item(0).c;
	                    resolve(result);
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Return the key located at key index X; essentially gets the key from a
	// `WHERE id = ?`. This is the most efficient way I can think to implement
	// this rarely-used (in my experience) part of the API, but it can seem
	// inconsistent, because we do `INSERT OR REPLACE INTO` on `setItem()`, so
	// the ID of each key will change every time it's updated. Perhaps a stored
	// procedure for the `setItem()` SQL would solve this problem?
	// TODO: Don't change ID on `setItem()`.
	function key$1(n, callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;
	            dbInfo.db.transaction(function (t) {
	                tryExecuteSql(t, dbInfo, 'SELECT key FROM ' + dbInfo.storeName + ' WHERE id = ? LIMIT 1', [n + 1], function (t, results) {
	                    var result = results.rows.length ? results.rows.item(0).key : null;
	                    resolve(result);
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function keys$1(callback) {
	    var self = this;

	    var promise = new Promise$1(function (resolve, reject) {
	        self.ready().then(function () {
	            var dbInfo = self._dbInfo;
	            dbInfo.db.transaction(function (t) {
	                tryExecuteSql(t, dbInfo, 'SELECT key FROM ' + dbInfo.storeName, [], function (t, results) {
	                    var keys = [];

	                    for (var i = 0; i < results.rows.length; i++) {
	                        keys.push(results.rows.item(i).key);
	                    }

	                    resolve(keys);
	                }, function (t, error) {
	                    reject(error);
	                });
	            });
	        })["catch"](reject);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// https://www.w3.org/TR/webdatabase/#databases
	// > There is no way to enumerate or delete the databases available for an origin from this API.
	function getAllStoreNames(db) {
	    return new Promise$1(function (resolve, reject) {
	        db.transaction(function (t) {
	            t.executeSql('SELECT name FROM sqlite_master ' + "WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function (t, results) {
	                var storeNames = [];

	                for (var i = 0; i < results.rows.length; i++) {
	                    storeNames.push(results.rows.item(i).name);
	                }

	                resolve({
	                    db: db,
	                    storeNames: storeNames
	                });
	            }, function (t, error) {
	                reject(error);
	            });
	        }, function (sqlError) {
	            reject(sqlError);
	        });
	    });
	}

	function dropInstance$1(options, callback) {
	    callback = getCallback.apply(this, arguments);

	    var currentConfig = this.config();
	    options = typeof options !== 'function' && options || {};
	    if (!options.name) {
	        options.name = options.name || currentConfig.name;
	        options.storeName = options.storeName || currentConfig.storeName;
	    }

	    var self = this;
	    var promise;
	    if (!options.name) {
	        promise = Promise$1.reject('Invalid arguments');
	    } else {
	        promise = new Promise$1(function (resolve) {
	            var db;
	            if (options.name === currentConfig.name) {
	                // use the db reference of the current instance
	                db = self._dbInfo.db;
	            } else {
	                db = openDatabase(options.name, '', '', 0);
	            }

	            if (!options.storeName) {
	                // drop all database tables
	                resolve(getAllStoreNames(db));
	            } else {
	                resolve({
	                    db: db,
	                    storeNames: [options.storeName]
	                });
	            }
	        }).then(function (operationInfo) {
	            return new Promise$1(function (resolve, reject) {
	                operationInfo.db.transaction(function (t) {
	                    function dropTable(storeName) {
	                        return new Promise$1(function (resolve, reject) {
	                            t.executeSql('DROP TABLE IF EXISTS ' + storeName, [], function () {
	                                resolve();
	                            }, function (t, error) {
	                                reject(error);
	                            });
	                        });
	                    }

	                    var operations = [];
	                    for (var i = 0, len = operationInfo.storeNames.length; i < len; i++) {
	                        operations.push(dropTable(operationInfo.storeNames[i]));
	                    }

	                    Promise$1.all(operations).then(function () {
	                        resolve();
	                    })["catch"](function (e) {
	                        reject(e);
	                    });
	                }, function (sqlError) {
	                    reject(sqlError);
	                });
	            });
	        });
	    }

	    executeCallback(promise, callback);
	    return promise;
	}

	var webSQLStorage = {
	    _driver: 'webSQLStorage',
	    _initStorage: _initStorage$1,
	    _support: isWebSQLValid(),
	    iterate: iterate$1,
	    getItem: getItem$1,
	    setItem: setItem$1,
	    removeItem: removeItem$1,
	    clear: clear$1,
	    length: length$1,
	    key: key$1,
	    keys: keys$1,
	    dropInstance: dropInstance$1
	};

	function isLocalStorageValid() {
	    try {
	        return typeof localStorage !== 'undefined' && 'setItem' in localStorage &&
	        // in IE8 typeof localStorage.setItem === 'object'
	        !!localStorage.setItem;
	    } catch (e) {
	        return false;
	    }
	}

	function _getKeyPrefix(options, defaultConfig) {
	    var keyPrefix = options.name + '/';

	    if (options.storeName !== defaultConfig.storeName) {
	        keyPrefix += options.storeName + '/';
	    }
	    return keyPrefix;
	}

	// Check if localStorage throws when saving an item
	function checkIfLocalStorageThrows() {
	    var localStorageTestKey = '_localforage_support_test';

	    try {
	        localStorage.setItem(localStorageTestKey, true);
	        localStorage.removeItem(localStorageTestKey);

	        return false;
	    } catch (e) {
	        return true;
	    }
	}

	// Check if localStorage is usable and allows to save an item
	// This method checks if localStorage is usable in Safari Private Browsing
	// mode, or in any other case where the available quota for localStorage
	// is 0 and there wasn't any saved items yet.
	function _isLocalStorageUsable() {
	    return !checkIfLocalStorageThrows() || localStorage.length > 0;
	}

	// Config the localStorage backend, using options set in the config.
	function _initStorage$2(options) {
	    var self = this;
	    var dbInfo = {};
	    if (options) {
	        for (var i in options) {
	            dbInfo[i] = options[i];
	        }
	    }

	    dbInfo.keyPrefix = _getKeyPrefix(options, self._defaultConfig);

	    if (!_isLocalStorageUsable()) {
	        return Promise$1.reject();
	    }

	    self._dbInfo = dbInfo;
	    dbInfo.serializer = localforageSerializer;

	    return Promise$1.resolve();
	}

	// Remove all keys from the datastore, effectively destroying all data in
	// the app's key/value store!
	function clear$2(callback) {
	    var self = this;
	    var promise = self.ready().then(function () {
	        var keyPrefix = self._dbInfo.keyPrefix;

	        for (var i = localStorage.length - 1; i >= 0; i--) {
	            var key = localStorage.key(i);

	            if (key.indexOf(keyPrefix) === 0) {
	                localStorage.removeItem(key);
	            }
	        }
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Retrieve an item from the store. Unlike the original async_storage
	// library in Gaia, we don't modify return values at all. If a key's value
	// is `undefined`, we pass that value to the callback function.
	function getItem$2(key, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = self.ready().then(function () {
	        var dbInfo = self._dbInfo;
	        var result = localStorage.getItem(dbInfo.keyPrefix + key);

	        // If a result was found, parse it from the serialized
	        // string into a JS object. If result isn't truthy, the key
	        // is likely undefined and we'll pass it straight to the
	        // callback.
	        if (result) {
	            result = dbInfo.serializer.deserialize(result);
	        }

	        return result;
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Iterate over all items in the store.
	function iterate$2(iterator, callback) {
	    var self = this;

	    var promise = self.ready().then(function () {
	        var dbInfo = self._dbInfo;
	        var keyPrefix = dbInfo.keyPrefix;
	        var keyPrefixLength = keyPrefix.length;
	        var length = localStorage.length;

	        // We use a dedicated iterator instead of the `i` variable below
	        // so other keys we fetch in localStorage aren't counted in
	        // the `iterationNumber` argument passed to the `iterate()`
	        // callback.
	        //
	        // See: github.com/mozilla/localForage/pull/435#discussion_r38061530
	        var iterationNumber = 1;

	        for (var i = 0; i < length; i++) {
	            var key = localStorage.key(i);
	            if (key.indexOf(keyPrefix) !== 0) {
	                continue;
	            }
	            var value = localStorage.getItem(key);

	            // If a result was found, parse it from the serialized
	            // string into a JS object. If result isn't truthy, the
	            // key is likely undefined and we'll pass it straight
	            // to the iterator.
	            if (value) {
	                value = dbInfo.serializer.deserialize(value);
	            }

	            value = iterator(value, key.substring(keyPrefixLength), iterationNumber++);

	            if (value !== void 0) {
	                return value;
	            }
	        }
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Same as localStorage's key() method, except takes a callback.
	function key$2(n, callback) {
	    var self = this;
	    var promise = self.ready().then(function () {
	        var dbInfo = self._dbInfo;
	        var result;
	        try {
	            result = localStorage.key(n);
	        } catch (error) {
	            result = null;
	        }

	        // Remove the prefix from the key, if a key is found.
	        if (result) {
	            result = result.substring(dbInfo.keyPrefix.length);
	        }

	        return result;
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function keys$2(callback) {
	    var self = this;
	    var promise = self.ready().then(function () {
	        var dbInfo = self._dbInfo;
	        var length = localStorage.length;
	        var keys = [];

	        for (var i = 0; i < length; i++) {
	            var itemKey = localStorage.key(i);
	            if (itemKey.indexOf(dbInfo.keyPrefix) === 0) {
	                keys.push(itemKey.substring(dbInfo.keyPrefix.length));
	            }
	        }

	        return keys;
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Supply the number of keys in the datastore to the callback function.
	function length$2(callback) {
	    var self = this;
	    var promise = self.keys().then(function (keys) {
	        return keys.length;
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Remove an item from the store, nice and simple.
	function removeItem$2(key, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = self.ready().then(function () {
	        var dbInfo = self._dbInfo;
	        localStorage.removeItem(dbInfo.keyPrefix + key);
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	// Set a key's value and run an optional callback once the value is set.
	// Unlike Gaia's implementation, the callback function is passed the value,
	// in case you want to operate on that value only after you're sure it
	// saved, or something like that.
	function setItem$2(key, value, callback) {
	    var self = this;

	    key = normalizeKey(key);

	    var promise = self.ready().then(function () {
	        // Convert undefined values to null.
	        // https://github.com/mozilla/localForage/pull/42
	        if (value === undefined) {
	            value = null;
	        }

	        // Save the original value to pass to the callback.
	        var originalValue = value;

	        return new Promise$1(function (resolve, reject) {
	            var dbInfo = self._dbInfo;
	            dbInfo.serializer.serialize(value, function (value, error) {
	                if (error) {
	                    reject(error);
	                } else {
	                    try {
	                        localStorage.setItem(dbInfo.keyPrefix + key, value);
	                        resolve(originalValue);
	                    } catch (e) {
	                        // localStorage capacity exceeded.
	                        // TODO: Make this a specific error/event.
	                        if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
	                            reject(e);
	                        }
	                        reject(e);
	                    }
	                }
	            });
	        });
	    });

	    executeCallback(promise, callback);
	    return promise;
	}

	function dropInstance$2(options, callback) {
	    callback = getCallback.apply(this, arguments);

	    options = typeof options !== 'function' && options || {};
	    if (!options.name) {
	        var currentConfig = this.config();
	        options.name = options.name || currentConfig.name;
	        options.storeName = options.storeName || currentConfig.storeName;
	    }

	    var self = this;
	    var promise;
	    if (!options.name) {
	        promise = Promise$1.reject('Invalid arguments');
	    } else {
	        promise = new Promise$1(function (resolve) {
	            if (!options.storeName) {
	                resolve(options.name + '/');
	            } else {
	                resolve(_getKeyPrefix(options, self._defaultConfig));
	            }
	        }).then(function (keyPrefix) {
	            for (var i = localStorage.length - 1; i >= 0; i--) {
	                var key = localStorage.key(i);

	                if (key.indexOf(keyPrefix) === 0) {
	                    localStorage.removeItem(key);
	                }
	            }
	        });
	    }

	    executeCallback(promise, callback);
	    return promise;
	}

	var localStorageWrapper = {
	    _driver: 'localStorageWrapper',
	    _initStorage: _initStorage$2,
	    _support: isLocalStorageValid(),
	    iterate: iterate$2,
	    getItem: getItem$2,
	    setItem: setItem$2,
	    removeItem: removeItem$2,
	    clear: clear$2,
	    length: length$2,
	    key: key$2,
	    keys: keys$2,
	    dropInstance: dropInstance$2
	};

	var sameValue = function sameValue(x, y) {
	    return x === y || typeof x === 'number' && typeof y === 'number' && isNaN(x) && isNaN(y);
	};

	var includes = function includes(array, searchElement) {
	    var len = array.length;
	    var i = 0;
	    while (i < len) {
	        if (sameValue(array[i], searchElement)) {
	            return true;
	        }
	        i++;
	    }

	    return false;
	};

	var isArray = Array.isArray || function (arg) {
	    return Object.prototype.toString.call(arg) === '[object Array]';
	};

	// Drivers are stored here when `defineDriver()` is called.
	// They are shared across all instances of localForage.
	var DefinedDrivers = {};

	var DriverSupport = {};

	var DefaultDrivers = {
	    INDEXEDDB: asyncStorage,
	    WEBSQL: webSQLStorage,
	    LOCALSTORAGE: localStorageWrapper
	};

	var DefaultDriverOrder = [DefaultDrivers.INDEXEDDB._driver, DefaultDrivers.WEBSQL._driver, DefaultDrivers.LOCALSTORAGE._driver];

	var OptionalDriverMethods = ['dropInstance'];

	var LibraryMethods = ['clear', 'getItem', 'iterate', 'key', 'keys', 'length', 'removeItem', 'setItem'].concat(OptionalDriverMethods);

	var DefaultConfig = {
	    description: '',
	    driver: DefaultDriverOrder.slice(),
	    name: 'localforage',
	    // Default DB size is _JUST UNDER_ 5MB, as it's the highest size
	    // we can use without a prompt.
	    size: 4980736,
	    storeName: 'keyvaluepairs',
	    version: 1.0
	};

	function callWhenReady(localForageInstance, libraryMethod) {
	    localForageInstance[libraryMethod] = function () {
	        var _args = arguments;
	        return localForageInstance.ready().then(function () {
	            return localForageInstance[libraryMethod].apply(localForageInstance, _args);
	        });
	    };
	}

	function extend() {
	    for (var i = 1; i < arguments.length; i++) {
	        var arg = arguments[i];

	        if (arg) {
	            for (var _key in arg) {
	                if (arg.hasOwnProperty(_key)) {
	                    if (isArray(arg[_key])) {
	                        arguments[0][_key] = arg[_key].slice();
	                    } else {
	                        arguments[0][_key] = arg[_key];
	                    }
	                }
	            }
	        }
	    }

	    return arguments[0];
	}

	var LocalForage = function () {
	    function LocalForage(options) {
	        _classCallCheck(this, LocalForage);

	        for (var driverTypeKey in DefaultDrivers) {
	            if (DefaultDrivers.hasOwnProperty(driverTypeKey)) {
	                var driver = DefaultDrivers[driverTypeKey];
	                var driverName = driver._driver;
	                this[driverTypeKey] = driverName;

	                if (!DefinedDrivers[driverName]) {
	                    // we don't need to wait for the promise,
	                    // since the default drivers can be defined
	                    // in a blocking manner
	                    this.defineDriver(driver);
	                }
	            }
	        }

	        this._defaultConfig = extend({}, DefaultConfig);
	        this._config = extend({}, this._defaultConfig, options);
	        this._driverSet = null;
	        this._initDriver = null;
	        this._ready = false;
	        this._dbInfo = null;

	        this._wrapLibraryMethodsWithReady();
	        this.setDriver(this._config.driver)["catch"](function () {});
	    }

	    // Set any config values for localForage; can be called anytime before
	    // the first API call (e.g. `getItem`, `setItem`).
	    // We loop through options so we don't overwrite existing config
	    // values.


	    LocalForage.prototype.config = function config(options) {
	        // If the options argument is an object, we use it to set values.
	        // Otherwise, we return either a specified config value or all
	        // config values.
	        if ((typeof options === 'undefined' ? 'undefined' : _typeof(options)) === 'object') {
	            // If localforage is ready and fully initialized, we can't set
	            // any new configuration values. Instead, we return an error.
	            if (this._ready) {
	                return new Error("Can't call config() after localforage " + 'has been used.');
	            }

	            for (var i in options) {
	                if (i === 'storeName') {
	                    options[i] = options[i].replace(/\W/g, '_');
	                }

	                if (i === 'version' && typeof options[i] !== 'number') {
	                    return new Error('Database version must be a number.');
	                }

	                this._config[i] = options[i];
	            }

	            // after all config options are set and
	            // the driver option is used, try setting it
	            if ('driver' in options && options.driver) {
	                return this.setDriver(this._config.driver);
	            }

	            return true;
	        } else if (typeof options === 'string') {
	            return this._config[options];
	        } else {
	            return this._config;
	        }
	    };

	    // Used to define a custom driver, shared across all instances of
	    // localForage.


	    LocalForage.prototype.defineDriver = function defineDriver(driverObject, callback, errorCallback) {
	        var promise = new Promise$1(function (resolve, reject) {
	            try {
	                var driverName = driverObject._driver;
	                var complianceError = new Error('Custom driver not compliant; see ' + 'https://mozilla.github.io/localForage/#definedriver');

	                // A driver name should be defined and not overlap with the
	                // library-defined, default drivers.
	                if (!driverObject._driver) {
	                    reject(complianceError);
	                    return;
	                }

	                var driverMethods = LibraryMethods.concat('_initStorage');
	                for (var i = 0, len = driverMethods.length; i < len; i++) {
	                    var driverMethodName = driverMethods[i];

	                    // when the property is there,
	                    // it should be a method even when optional
	                    var isRequired = !includes(OptionalDriverMethods, driverMethodName);
	                    if ((isRequired || driverObject[driverMethodName]) && typeof driverObject[driverMethodName] !== 'function') {
	                        reject(complianceError);
	                        return;
	                    }
	                }

	                var configureMissingMethods = function configureMissingMethods() {
	                    var methodNotImplementedFactory = function methodNotImplementedFactory(methodName) {
	                        return function () {
	                            var error = new Error('Method ' + methodName + ' is not implemented by the current driver');
	                            var promise = Promise$1.reject(error);
	                            executeCallback(promise, arguments[arguments.length - 1]);
	                            return promise;
	                        };
	                    };

	                    for (var _i = 0, _len = OptionalDriverMethods.length; _i < _len; _i++) {
	                        var optionalDriverMethod = OptionalDriverMethods[_i];
	                        if (!driverObject[optionalDriverMethod]) {
	                            driverObject[optionalDriverMethod] = methodNotImplementedFactory(optionalDriverMethod);
	                        }
	                    }
	                };

	                configureMissingMethods();

	                var setDriverSupport = function setDriverSupport(support) {
	                    if (DefinedDrivers[driverName]) {
	                        console.info('Redefining LocalForage driver: ' + driverName);
	                    }
	                    DefinedDrivers[driverName] = driverObject;
	                    DriverSupport[driverName] = support;
	                    // don't use a then, so that we can define
	                    // drivers that have simple _support methods
	                    // in a blocking manner
	                    resolve();
	                };

	                if ('_support' in driverObject) {
	                    if (driverObject._support && typeof driverObject._support === 'function') {
	                        driverObject._support().then(setDriverSupport, reject);
	                    } else {
	                        setDriverSupport(!!driverObject._support);
	                    }
	                } else {
	                    setDriverSupport(true);
	                }
	            } catch (e) {
	                reject(e);
	            }
	        });

	        executeTwoCallbacks(promise, callback, errorCallback);
	        return promise;
	    };

	    LocalForage.prototype.driver = function driver() {
	        return this._driver || null;
	    };

	    LocalForage.prototype.getDriver = function getDriver(driverName, callback, errorCallback) {
	        var getDriverPromise = DefinedDrivers[driverName] ? Promise$1.resolve(DefinedDrivers[driverName]) : Promise$1.reject(new Error('Driver not found.'));

	        executeTwoCallbacks(getDriverPromise, callback, errorCallback);
	        return getDriverPromise;
	    };

	    LocalForage.prototype.getSerializer = function getSerializer(callback) {
	        var serializerPromise = Promise$1.resolve(localforageSerializer);
	        executeTwoCallbacks(serializerPromise, callback);
	        return serializerPromise;
	    };

	    LocalForage.prototype.ready = function ready(callback) {
	        var self = this;

	        var promise = self._driverSet.then(function () {
	            if (self._ready === null) {
	                self._ready = self._initDriver();
	            }

	            return self._ready;
	        });

	        executeTwoCallbacks(promise, callback, callback);
	        return promise;
	    };

	    LocalForage.prototype.setDriver = function setDriver(drivers, callback, errorCallback) {
	        var self = this;

	        if (!isArray(drivers)) {
	            drivers = [drivers];
	        }

	        var supportedDrivers = this._getSupportedDrivers(drivers);

	        function setDriverToConfig() {
	            self._config.driver = self.driver();
	        }

	        function extendSelfWithDriver(driver) {
	            self._extend(driver);
	            setDriverToConfig();

	            self._ready = self._initStorage(self._config);
	            return self._ready;
	        }

	        function initDriver(supportedDrivers) {
	            return function () {
	                var currentDriverIndex = 0;

	                function driverPromiseLoop() {
	                    while (currentDriverIndex < supportedDrivers.length) {
	                        var driverName = supportedDrivers[currentDriverIndex];
	                        currentDriverIndex++;

	                        self._dbInfo = null;
	                        self._ready = null;

	                        return self.getDriver(driverName).then(extendSelfWithDriver)["catch"](driverPromiseLoop);
	                    }

	                    setDriverToConfig();
	                    var error = new Error('No available storage method found.');
	                    self._driverSet = Promise$1.reject(error);
	                    return self._driverSet;
	                }

	                return driverPromiseLoop();
	            };
	        }

	        // There might be a driver initialization in progress
	        // so wait for it to finish in order to avoid a possible
	        // race condition to set _dbInfo
	        var oldDriverSetDone = this._driverSet !== null ? this._driverSet["catch"](function () {
	            return Promise$1.resolve();
	        }) : Promise$1.resolve();

	        this._driverSet = oldDriverSetDone.then(function () {
	            var driverName = supportedDrivers[0];
	            self._dbInfo = null;
	            self._ready = null;

	            return self.getDriver(driverName).then(function (driver) {
	                self._driver = driver._driver;
	                setDriverToConfig();
	                self._wrapLibraryMethodsWithReady();
	                self._initDriver = initDriver(supportedDrivers);
	            });
	        })["catch"](function () {
	            setDriverToConfig();
	            var error = new Error('No available storage method found.');
	            self._driverSet = Promise$1.reject(error);
	            return self._driverSet;
	        });

	        executeTwoCallbacks(this._driverSet, callback, errorCallback);
	        return this._driverSet;
	    };

	    LocalForage.prototype.supports = function supports(driverName) {
	        return !!DriverSupport[driverName];
	    };

	    LocalForage.prototype._extend = function _extend(libraryMethodsAndProperties) {
	        extend(this, libraryMethodsAndProperties);
	    };

	    LocalForage.prototype._getSupportedDrivers = function _getSupportedDrivers(drivers) {
	        var supportedDrivers = [];
	        for (var i = 0, len = drivers.length; i < len; i++) {
	            var driverName = drivers[i];
	            if (this.supports(driverName)) {
	                supportedDrivers.push(driverName);
	            }
	        }
	        return supportedDrivers;
	    };

	    LocalForage.prototype._wrapLibraryMethodsWithReady = function _wrapLibraryMethodsWithReady() {
	        // Add a stub for each driver API method that delays the call to the
	        // corresponding driver method until localForage is ready. These stubs
	        // will be replaced by the driver methods as soon as the driver is
	        // loaded, so there is no performance impact.
	        for (var i = 0, len = LibraryMethods.length; i < len; i++) {
	            callWhenReady(this, LibraryMethods[i]);
	        }
	    };

	    LocalForage.prototype.createInstance = function createInstance(options) {
	        return new LocalForage(options);
	    };

	    return LocalForage;
	}();

	// The actual localForage object that we expose as a module or via a
	// global. It's extended by pulling in one of our other libraries.


	var localforage_js = new LocalForage();

	module.exports = localforage_js;

	},{"3":3}]},{},[4])(4)
	}); 
} (localforage$1));

var localforageExports = localforage$1.exports;
var localforage = /*@__PURE__*/getDefaultExportFromCjs(localforageExports);

const STORAGE_KEY = 'game-theme-music-cache';
localforage.config({
    name: STORAGE_KEY
});
async function updateCache(appId, newData) {
    const oldCache = (await localforage.getItem(appId.toString()));
    const newCache = await localforage.setItem(appId.toString(), {
        ...(oldCache || {}),
        ...newData
    });
    return newCache;
}
async function getFullCache() {
    const fullCache = {};
    await localforage.iterate((value, key) => {
        fullCache[key] = value;
    });
    return fullCache;
}
async function exportCache() {
    await call('export_cache', await getFullCache());
}
async function importCache(name) {
    const newCache = await call('import_cache', name);
    localforage.clear();
    for (const [key, value] of Object.entries(newCache)) {
        await localforage.setItem(key, value);
    }
}
async function listCacheBackups() {
    return await call('list_cache_backups');
}
async function clearCache(appId) {
    if (appId?.toString().length) {
        localforage.removeItem(appId.toString());
    }
    else {
        localforage.clear();
        await call('clear_cache');
    }
}
async function getCache(appId) {
    const cache = await localforage.getItem(appId.toString());
    return cache;
}
async function clearDownloads() {
    await call('clear_downloads');
}

class AudioResolver {
    async getAudio(appName) {
        const videos = this.getYouTubeSearchResults(appName + ' Theme Music');
        for await (const video of videos) {
            const audioUrl = await this.getAudioUrlFromVideo(video);
            if (audioUrl?.length) {
                return { audioUrl, videoId: video.id };
            }
        }
        return undefined;
    }
}
class InvidiousAudioResolver extends AudioResolver {
    async getEndpoint() {
        const savedSettings = await call('get_setting', 'settings', defaultSettings);
        return savedSettings.invidiousInstance;
    }
    async *getYouTubeSearchResults(searchTerm) {
        try {
            const encodedSearchTerm = `${encodeURIComponent(searchTerm)}`;
            const endpoint = await this.getEndpoint();
            if (!endpoint)
                return;
            for (let page = 1; page <= 3; page++) {
                const res = await fetch(`${endpoint}/api/v1/search?type=video&page=${page}&q=${encodedSearchTerm}`);
                if (res.status === 200) {
                    const results = await res.json();
                    if (results.length) {
                        yield* results
                            .map((res) => ({
                            title: res.title,
                            id: res.videoId,
                            thumbnail: res.videoThumbnails?.[0].url || 'https://i.ytimg.com/vi/0.jpg'
                        }))
                            .filter((res) => res.id.length);
                    }
                    else {
                        break;
                    }
                }
                else {
                    break;
                }
            }
        }
        catch (err) {
            console.debug(err);
        }
        return;
    }
    async getAudioUrlFromVideo(video) {
        try {
            const endpoint = await this.getEndpoint();
            if (!endpoint)
                return undefined;
            const res = await fetch(`${endpoint}/api/v1/videos/${encodeURIComponent(video.id)}?fields=adaptiveFormats`);
            if (res.status === 200) {
                const result = await res.json();
                const audioFormats = result;
                const audios = audioFormats.adaptiveFormats.filter((aud) => aud.type?.includes('audio/webm'));
                const audio = audios.reduce((prev, current) => {
                    return (prev?.audioSampleRate ?? 0) > (current?.audioSampleRate ?? 0) ? prev : current;
                }, audios[0]);
                return audio?.url;
            }
        }
        catch (err) {
            console.log(err);
        }
        return undefined;
    }
    async downloadAudio(video) {
        if (!video.url) {
            video.url = await this.getAudioUrlFromVideo(video);
            if (!video.url) {
                return false;
            }
        }
        try {
            await call('download_url', video.url, video.id);
            return true;
        }
        catch (e) {
            console.error(e);
            return false;
        }
    }
}
class YtDlpAudioResolver extends AudioResolver {
    async *getYouTubeSearchResults(searchTerm) {
        try {
            await call('search_yt', searchTerm);
            let result = await call('next_yt_result');
            while (result) {
                yield result;
                result = await call('next_yt_result');
            }
            return;
        }
        catch (err) {
            console.error(err);
        }
        return;
    }
    async getAudioUrlFromVideo(video) {
        if (video.url && !video.url.includes('youtube.com') && !video.url.includes('youtu.be')) {
            return video.url;
        }
        else {
            const result = await call('single_yt_url', video.id);
            return result || undefined;
        }
    }
    async downloadAudio(video) {
        try {
            await call('download_yt_audio', video.id);
            return true;
        }
        catch (e) {
            console.error(e);
            return false;
        }
    }
}
class KhinsiderAudioResolver extends AudioResolver {
    async *getYouTubeSearchResults(searchTerm) {
        const fetchDoc = async (url) => {
            try {
                const html = await call('fetch_url', url);
                if (!html)
                    return null;
                const parser = new DOMParser();
                return parser.parseFromString(html, 'text/html');
            }
            catch (e) {
                return null;
            }
        };
        const searchUrl = (query) => `https://downloads.khinsider.com/search?search=${encodeURIComponent(query)}`;
        try {
            let doc = await fetchDoc(searchUrl(searchTerm));
            if (!doc || (doc.querySelectorAll('a[href*="/album/"]').length === 0 && doc.querySelectorAll('.playlistItem, #songlist, .clickable-row').length === 0)) {
                const baseName = searchTerm.replace(/\s+(Theme Music|Soundtrack|OST)$/i, '');
                if (baseName !== searchTerm) {
                    doc = await fetchDoc(searchUrl(baseName));
                }
            }
            if (!doc)
                return;
            const rawAlbumLinks = Array.from(doc.querySelectorAll('a[href*="/game-soundtracks/album/"]'));
            const seenAlbumHrefs = new Set();
            const topAlbums = [];
            for (const link of rawAlbumLinks) {
                const href = link.getAttribute('href');
                if (href && !seenAlbumHrefs.has(href)) {
                    seenAlbumHrefs.add(href);
                    const albumUrl = href.startsWith('http') ? href : `https://downloads.khinsider.com${href}`;
                    let title = link.textContent?.trim();
                    const row = link.closest('tr');
                    if (!title && row) {
                        title = Array.from(row.querySelectorAll('td'))
                            .map(td => td.textContent?.trim())
                            .filter(t => t && t.length > 2)[0];
                    }
                    if (!title)
                        title = 'Unknown Album';
                    let thumbnail = 'https://downloads.khinsider.com/images/no-cover.png';
                    if (row) {
                        const img = row.querySelector('img');
                        if (img && img.src)
                            thumbnail = img.src;
                    }
                    topAlbums.push({ url: albumUrl, title, thumbnail });
                    if (topAlbums.length >= 8)
                        break;
                }
            }
            const seenTrackHrefs = new Set();
            const albumResponses = await Promise.all(topAlbums.map(async (album) => {
                try {
                    const albumDoc = await fetchDoc(album.url);
                    if (!albumDoc)
                        return [];
                    const results = [];
                    const trackLinks = Array.from(albumDoc.querySelectorAll('.playlistItem td.clickable-row a, #songlist td.clickable-row a'));
                    for (const trackLink of trackLinks) {
                        const href = trackLink.getAttribute('href');
                        if (!href || seenTrackHrefs.has(href))
                            continue;
                        seenTrackHrefs.add(href);
                        const trackUrl = href.startsWith('http') ? href : `https://downloads.khinsider.com${href}`;
                        const trackTitle = trackLink.textContent?.trim() || 'Track';
                        results.push({
                            id: trackUrl,
                            title: `${trackTitle} (${album.title})`,
                            thumbnail: album.thumbnail
                        });
                    }
                    return results;
                }
                catch (e) {
                    console.error(`Failed to fetch album ${album.url}`, e);
                    return [];
                }
            }));
            for (const batch of albumResponses) {
                for (const track of batch) {
                    yield track;
                }
            }
            if (topAlbums.length === 0) {
                const tracks = Array.from(doc.querySelectorAll('.playlistItem a, .clickable-row a, #songlist a'));
                for (const track of tracks) {
                    const href = track.getAttribute('href');
                    if (!href || href.includes('/search') || !href.includes('/album/') || seenTrackHrefs.has(href))
                        continue;
                    seenTrackHrefs.add(href);
                    const trackUrl = href.startsWith('http') ? href : `https://downloads.khinsider.com${href}`;
                    const title = track.textContent?.trim();
                    if (!title || title.length < 2)
                        continue;
                    yield {
                        id: trackUrl,
                        title: title,
                        thumbnail: 'https://downloads.khinsider.com/images/no-cover.png'
                    };
                    if (seenTrackHrefs.size >= 30)
                        break;
                }
            }
        }
        catch (err) {
            console.error("KHInsider search failed:", err);
        }
    }
    async getAudioUrlFromVideo(video) {
        const result = await call('single_yt_url', video.id);
        return result || undefined;
    }
    async downloadAudio(video) {
        try {
            await call('download_yt_audio', video.id);
            return true;
        }
        catch (e) {
            console.error(e);
            return false;
        }
    }
}
function getResolver(useYtDlp, provider) {
    if (provider === 'khinsider') {
        return new KhinsiderAudioResolver();
    }
    else if (useYtDlp) {
        return new YtDlpAudioResolver();
    }
    else {
        return new InvidiousAudioResolver();
    }
}
async function getInvidiousInstances() {
    try {
        const res = await fetch('https://api.invidious.io/instances.json?&sort_by=users,health');
        if (res.status === 200) {
            const instances = (await res.json()).map(([, instance]) => instance);
            if (instances?.length) {
                return instances
                    .filter((ins) => ins.type === 'https')
                    .map((ins) => ({
                    name: `${ins.flag} ${ins.monitor?.alias ?? ins.uri} | ${ins.stats?.usage.users.total} Users${ins.monitor?.uptime
                        ? ` | Uptime: ${(ins.monitor.uptime / 100).toLocaleString('en', {
                            style: 'percent'
                        })}`
                        : ''}`,
                    url: ins.uri
                }));
            }
        }
    }
    catch (err) {
        console.debug(err);
    }
    return [];
}

const useInvidiousInstances = () => {
    const [instances, setInstances] = SP_REACT.useState([]);
    const [instancesLoading, setInstancesLoading] = SP_REACT.useState(true);
    SP_REACT.useEffect(() => {
        let ignore = false;
        async function getData() {
            setInstancesLoading(true);
            const instanceList = await getInvidiousInstances();
            if (ignore) {
                return;
            }
            setInstancesLoading(false);
            return setInstances(instanceList);
        }
        getData();
        return () => {
            ignore = true;
        };
    }, []);
    return {
        instances,
        instancesLoading
    };
};

function Index() {
    const { settings, isLoading: settingsIsLoading, setDefaultMuted, setUseYtDlp, setDownloadAudio, setInvidiousInstance, setVolume, setMusicProvider } = useSettings();
    const t = useTranslations();
    const { instances, instancesLoading } = useInvidiousInstances();
    const instanceOptions = SP_REACT.useMemo(() => instances.map((ins) => ({
        data: ins.url,
        label: ins.name
    })), [instances]);
    const confirmClearCache = () => {
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t('deleteOverridesConfirm'), strDescription: t('deleteOverridesDescription'), onOK: clearCache }));
    };
    const confirmClearDownloads = () => {
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t('deleteDownloadsConfirm'), onOK: clearDownloads }));
    };
    const confirmRestoreDownloads = async () => {
        const num = Object.values(await getFullCache()).length;
        const modal = DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t('restoreDownloadsConfirm'), strDescription: t('restoreDownloadsConfirmDescription', {
                num: num.toString()
            }), onOK: () => restoreDownloads(modal) }));
    };
    function restoreCache(backup) {
        DFL.showModal(window.SP_REACT.createElement(DFL.ConfirmModal, { strTitle: t('restoreOverridesConfirm'), strDescription: t('restoreOverridesConfirmDetails'), onOK: async () => {
                await importCache(backup);
                toaster.toast({
                    title: t('restoreSuccessful'),
                    body: t('restoreSuccessfulDetails'),
                    icon: window.SP_REACT.createElement(FaUndo, null),
                    duration: 1500
                });
            } }));
    }
    async function restoreDownloads(modal) {
        function getProgressModal(index, total) {
            const current = index + 1;
            const progress = (current * 100) / total;
            return (window.SP_REACT.createElement(DFL.ConfirmModal, { bHideCloseIcon: true, bOKDisabled: true, onCancel: modal.Close, strCancelButtonText: t('close'), strTitle: window.SP_REACT.createElement("div", { style: {
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        width: '100%'
                    } },
                    t('restoreDownloadsOperationTitle'),
                    window.SP_REACT.createElement("div", { style: { marginLeft: 'auto' } },
                        window.SP_REACT.createElement(DFL.ProgressBarWithInfo, { nProgress: progress, sOperationText: t('restoreDownloadsOperation', {
                                current: current.toString(),
                                total: total.toString()
                            }) }))) }));
        }
        const cached = Object.values(await getFullCache());
        const resolver = getResolver(settings.useYtDlp);
        for (let index = 0; index < cached.length; index++) {
            const element = cached[index];
            if (element.videoId !== undefined) {
                modal.Update(getProgressModal(index, cached.length));
                await resolver.downloadAudio({ id: element.videoId });
            }
        }
        modal.Close();
        toaster.toast({
            title: t('downloadRestoreSuccessful'),
            body: t('downloadRestoreSuccessfulDetails'),
            icon: window.SP_REACT.createElement(FaDownload, null),
            duration: 1500
        });
    }
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement(DFL.PanelSection, { title: t('settings') },
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.DropdownItem, { label: t('musicProvider'), description: t('musicProviderDescription'), menuLabel: t('musicProvider'), rgOptions: [
                        { data: 'youtube', label: 'YouTube' },
                        { data: 'khinsider', label: 'KHInsider' }
                    ], selectedOption: settings.musicProvider || 'youtube', onChange: (newVal) => setMusicProvider(newVal.data) })),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.SliderField, { label: t('volume'), description: t('volumeDescription'), value: settings.volume * 100, onChange: (newVal) => {
                        setVolume(newVal / 100);
                    }, min: 0, max: 100, step: 1, icon: window.SP_REACT.createElement(FaVolumeUp, null), editableValue: true })),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ToggleField, { icon: window.SP_REACT.createElement(FaVolumeMute, null), checked: settings.defaultMuted, label: t('defaultMuted'), description: t('defaultMutedDescription'), onChange: (newVal) => {
                        setDefaultMuted(newVal);
                    } })),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ToggleField, { icon: window.SP_REACT.createElement(FaYoutube, null), checked: settings.useYtDlp, label: t('useYtDlp'), description: t('useYtDlpDescription'), onChange: (newVal) => {
                        setUseYtDlp(newVal);
                    } })),
            !settings.useYtDlp && (window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.DropdownItem, { disabled: instancesLoading ||
                        !instanceOptions?.length ||
                        settingsIsLoading, label: t('invidiousInstance'), description: t('invidiousInstanceDescription'), menuLabel: t('invidiousInstance'), rgOptions: instanceOptions, selectedOption: instanceOptions.find((o) => o.data === settings.invidiousInstance)?.data, onChange: (newVal) => setInvidiousInstance(newVal.data) }))),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ToggleField, { icon: window.SP_REACT.createElement(FaDownload, null), checked: settings.downloadAudio, label: t('downloadAudio'), description: t('downloadAudioDescription'), onChange: (newVal) => {
                        setDownloadAudio(newVal);
                    } })),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { label: t('deleteDownloadsLabel'), description: t('deleteDownloadsDescription'), layout: "below", onClick: () => confirmClearDownloads() }, t('deleteDownloads'))),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { label: t('restoreDownloadsLabel'), description: t('restoreDownloadsDescription'), bottomSeparator: "none", layout: "below", onClick: () => confirmRestoreDownloads() }, t('restoreDownloads')))),
        window.SP_REACT.createElement(DFL.PanelSection, { title: t('overrides') },
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { label: t('deleteOverridesLabel'), bottomSeparator: "none", layout: "below", onClick: () => confirmClearCache() }, t('deleteOverrides'))),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { label: t('backupOverridesLabel'), bottomSeparator: "none", layout: "below", onClick: async () => {
                        await exportCache();
                        toaster.toast({
                            title: t('backupSuccessful'),
                            body: t('backupSuccessfulDetails'),
                            icon: window.SP_REACT.createElement(FaSave, null),
                            duration: 1500
                        });
                    } }, t('backupOverrides'))),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.ButtonItem, { label: t('restoreOverridesLabel'), bottomSeparator: "none", layout: "below", onClick: async () => {
                        const backups = await listCacheBackups();
                        DFL.showContextMenu(window.SP_REACT.createElement(DFL.Menu, { label: t('restoreOverridesLabel') }, backups.map((backup) => (window.SP_REACT.createElement(DFL.MenuItem, { tone: "positive", onClick: () => restoreCache(backup), key: backup }, backup)))));
                    } }, t('restoreOverrides'))))));
}

const useThemeMusic = (appId) => {
    const { settings, isLoading: settingsLoading } = useSettings();
    const [audio, setAudio] = SP_REACT.useState({
        videoId: '',
        audioUrl: ''
    });
    const appDetails = appStore.GetAppOverviewByGameID(appId);
    const appName = appDetails?.display_name?.replace(/(™|®|©)/g, '');
    SP_REACT.useEffect(() => {
        let ignore = false;
        async function getData() {
            const resolver = getResolver(settings.useYtDlp, settings.musicProvider);
            const cache = await getCache(appId);
            if (cache?.videoId?.length == 0) {
                return setAudio({ videoId: '', audioUrl: '' });
            }
            else if (cache?.videoId?.length) {
                const newAudio = await resolver.getAudioUrlFromVideo({
                    id: cache.videoId
                });
                if (newAudio?.length) {
                    return setAudio({ videoId: cache.videoId, audioUrl: newAudio });
                }
            }
            else if (settings.defaultMuted) {
                return setAudio({ videoId: '', audioUrl: '' });
            }
            else {
                const newAudio = await resolver.getAudio(appName);
                if (ignore) {
                    return;
                }
                if (!newAudio?.audioUrl?.length) {
                    return setAudio({ videoId: '', audioUrl: '' });
                }
                await updateCache(appId, newAudio);
                return setAudio(newAudio);
            }
        }
        if (appName?.length && !settingsLoading) {
            getData();
        }
        return () => {
            ignore = true;
        };
    }, [appName, settingsLoading]);
    return {
        audio
    };
};

/* eslint-disable @typescript-eslint/no-explicit-any */

// This class creates the getter and setter functions for all of the global state data.
class AudioLoaderCompatState {
    constructor() {
        this.delayMs = 1000;
        this.gamesRunning = [];
        this.onThemePage = false;
        this.lastOnThemePageTime = 0;
        // You can listen to this eventBus' 'stateUpdate' event and use that to trigger a useState or other function that causes a re-render
        this.eventBus = new EventTarget();
    }
    getPublicState() {
        return {
            gamesRunning: this.gamesRunning,
            onAppPage: this.onThemePage
        };
    }
    setGamesRunning(gamesRunning) {
        const oldGamesRunning = this.gamesRunning;
        const noGamesRunning = gamesRunning.length === 0;
        const incrMs = 10;
        this.gamesRunning = gamesRunning;
        // AudioLoader will automatically start playing music when it detects that no games are running,
        // so we need to force it to stop so we can control whether it plays or not
        if (noGamesRunning && oldGamesRunning.length > 0) {
            for (let i = 0; i < this.delayMs; i += incrMs) {
                setTimeout(() => {
                    this.setAudioLoaderEnabled(false);
                }, i);
            }
        }
        setTimeout(() => {
            this.forceUpdate();
        }, noGamesRunning ? this.delayMs : 0);
    }
    setOnThemePage(onAppPage) {
        const time = Date.now();
        // We need to delay the setting of onThemePage if false to
        // prevent AudioLoader music from playing during page transitions
        setTimeout(() => {
            this.setOnThemePageInternal(onAppPage, time);
        }, onAppPage ? 0 : this.delayMs);
    }
    setAudioLoaderEnabled(enabled) {
        const audioLoader = window.AUDIOLOADER_MENUMUSIC;
        if (audioLoader) {
            if (enabled)
                audioLoader.play();
            else
                audioLoader.pause();
        }
    }
    setOnThemePageInternal(onAppPage, time) {
        if (time < this.lastOnThemePageTime) {
            return;
        }
        this.onThemePage = onAppPage;
        this.lastOnThemePageTime = time;
        this.forceUpdate();
    }
    forceUpdate() {
        if (this.onThemePage) {
            this.setAudioLoaderEnabled(false);
        }
        else {
            this.setAudioLoaderEnabled(this.gamesRunning.length === 0);
        }
        this.eventBus.dispatchEvent(new Event('stateUpdate'));
    }
}
const AudioLoaderCompatStateContext = SP_REACT.createContext(null);
const useAudioLoaderCompatState = () => SP_REACT.useContext(AudioLoaderCompatStateContext);
// This is a React Component that you can wrap multiple separate things in, as long as they both have used the same instance of the CssLoaderState class, they will have synced state
const AudioLoaderCompatStateContextProvider = ({ children, AudioLoaderCompatStateClass }) => {
    const [publicState, setPublicState] = SP_REACT.useState({
        ...AudioLoaderCompatStateClass.getPublicState()
    });
    SP_REACT.useEffect(() => {
        function onUpdate() {
            setPublicState({ ...AudioLoaderCompatStateClass.getPublicState() });
        }
        AudioLoaderCompatStateClass.eventBus.addEventListener('stateUpdate', onUpdate);
        return () => AudioLoaderCompatStateClass.eventBus.removeEventListener('stateUpdate', onUpdate);
    }, []);
    const setGamesRunning = (gamesRunning) => AudioLoaderCompatStateClass.setGamesRunning(gamesRunning);
    const setOnThemePage = (onAppPage) => AudioLoaderCompatStateClass.setOnThemePage(onAppPage);
    return (window.SP_REACT.createElement(AudioLoaderCompatStateContext.Provider, { value: {
            ...publicState,
            setGamesRunning,
            setOnThemePage
        } }, children));
};

const useAudioPlayer = (audioUrl) => {
    const { setOnThemePage, onAppPage } = useAudioLoaderCompatState();
    if (!onAppPage) {
        setOnThemePage(true);
    }
    const audioPlayer = SP_REACT.useMemo(() => {
        const audio = new Audio();
        audio.preload = 'auto';
        return audio;
    }, []);
    audioPlayer.oncanplaythrough = () => {
        setIsReady(true);
        setOnThemePage(true);
    };
    audioPlayer.onerror = (e) => {
        console.error('AudioPlayer Error:', e);
        setIsReady(false);
    };
    const [isPlaying, setIsPlaying] = SP_REACT.useState(false);
    const [isReady, setIsReady] = SP_REACT.useState(false);
    SP_REACT.useEffect(() => {
        if (audioUrl?.length) {
            audioPlayer.src = audioUrl;
            audioPlayer.loop = true;
            if (audioPlayer.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
                setIsReady(true);
                setOnThemePage(true);
            }
        }
    }, [audioUrl, audioPlayer]);
    SP_REACT.useEffect(() => {
        return () => {
            unload();
        };
    }, []);
    function play() {
        if (audioPlayer.readyState === HTMLMediaElement.HAVE_ENOUGH_DATA) {
            audioPlayer.play();
            setIsPlaying(true);
            setOnThemePage(true);
        }
    }
    function pause() {
        if (!audioPlayer.paused && !audioPlayer.ended) {
            audioPlayer.pause();
            setIsPlaying(false);
        }
    }
    function stop() {
        if (!audioPlayer.paused || audioPlayer.currentTime > 0) {
            audioPlayer.pause();
            audioPlayer.currentTime = 0;
            setIsPlaying(false);
        }
    }
    function togglePlay() {
        if (isPlaying)
            stop();
        else
            play();
    }
    function setVolume(newVolume) {
        audioPlayer.volume = newVolume;
    }
    function unload() {
        stop();
        audioPlayer.src = '';
        setIsPlaying(false);
        setIsReady(false);
        setOnThemePage(false);
    }
    return {
        play,
        pause,
        stop,
        setVolume,
        togglePlay,
        isPlaying,
        isReady
    };
};

function ThemePlayer() {
    const { settings, isLoading: settingsIsLoading } = useSettings();
    const { appid } = DFL.useParams();
    const { audio } = useThemeMusic(parseInt(appid));
    const audioPlayer = useAudioPlayer(audio.audioUrl);
    SP_REACT.useEffect(() => {
        async function getData() {
            const cache = await getCache(parseInt(appid));
            if (typeof cache?.volume === 'number' && isFinite(cache.volume)) {
                audioPlayer.setVolume(cache.volume);
            }
            else {
                audioPlayer.setVolume(settings.volume);
            }
        }
        if (!settingsIsLoading) {
            getData();
        }
    }, [settingsIsLoading]);
    SP_REACT.useEffect(() => {
        if (audio?.audioUrl?.length && audioPlayer.isReady) {
            audioPlayer.play();
        }
    }, [audio?.audioUrl, audioPlayer.isReady]);
    return window.SP_REACT.createElement(window.SP_REACT.Fragment, null);
}

function patchLibraryApp(AudioLoaderCompatState) {
    return routerHook.addPatch('/library/app/:appid', (tree) => {
        const routeProps = DFL.findInReactTree(tree, (x) => x?.renderFunc);
        if (routeProps) {
            const patchHandler = DFL.createReactTreePatcher([
                (tree) => DFL.findInReactTree(tree, 
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (x) => x?.props?.children?.props?.overview)?.props?.children
            ], (_, ret) => {
                const container = DFL.findInReactTree(ret, (x) => Array.isArray(x?.props?.children) &&
                    x?.props?.className?.includes(DFL.appDetailsClasses.InnerContainer));
                if (typeof container !== 'object') {
                    return ret;
                }
                container.props.children.push(window.SP_REACT.createElement(AudioLoaderCompatStateContextProvider, { AudioLoaderCompatStateClass: AudioLoaderCompatState },
                    window.SP_REACT.createElement(ThemePlayer, null)));
                return ret;
            });
            DFL.afterPatch(routeProps, 'renderFunc', patchHandler);
        }
        return tree;
    });
}

/* eslint-disable @typescript-eslint/no-explicit-any */

function ChangeMusicButton({ appId }) {
    const t = useTranslations();
    return (window.SP_REACT.createElement(DFL.MenuItem, { key: "game-theme-music-change-music", onSelected: () => {
            DFL.Navigation.Navigate(`/gamethememusic/${appId}`);
        } },
        t('changeThemeMusic'),
        "..."));
}
// Always add before "Properties...". If not found, skip insertion.
const spliceChangeMusic = (children, appid) => {
    if (!Array.isArray(children) || typeof appid !== 'number')
        return;
    try {
        const existingIdx = children.findIndex((x) => x?.key === 'game-theme-music-change-music');
        if (existingIdx !== -1)
            children.splice(existingIdx, 1);
    }
    catch (_) {
        // no-op
    }
    let insertIdx = -1;
    try {
        insertIdx = children.findIndex((item) => DFL.findInReactTree(item, (x) => x?.onSelected && x.onSelected.toString().includes('AppProperties')));
    }
    catch (_) {
        insertIdx = -1;
    }
    if (insertIdx < 0)
        return;
    children.splice(insertIdx, 0, window.SP_REACT.createElement(ChangeMusicButton, { appId: appid }));
};
/**
 * Patches the game context menu.
 * @param LibraryContextMenu The game context menu.
 * @returns A patch to remove when the plugin dismounts.
 */
const contextMenuPatch = (LibraryContextMenu) => {
    const patches = {
        unpatch: () => {
            return null;
        }
    };
    patches.outer = DFL.afterPatch(LibraryContextMenu.prototype, 'render', (_, component) => {
        let appid;
        try {
            appid = component?._owner?.pendingProps?.overview?.appid;
        }
        catch (_) {
            appid = undefined;
        }
        // Oct 2025 client
        if (typeof appid !== 'number') {
            try {
                const found = DFL.findInTree(component?.props?.children, (x) => x?.app?.appid, { walkable: ['props', 'children'] });
                if (found?.app?.appid)
                    appid = found.app.appid;
            }
            catch (_) {
                // no-op
            }
        }
        if (!patches.inner) {
            patches.inner = DFL.afterPatch(component.type?.prototype ?? component, 'shouldComponentUpdate', ([nextProps], shouldUpdate) => {
                const nextChildren = nextProps?.children;
                if (!Array.isArray(nextChildren))
                    return shouldUpdate;
                try {
                    const gtmIdx = nextChildren.findIndex((x) => x?.key === 'game-theme-music-change-music');
                    if (gtmIdx !== -1)
                        nextChildren.splice(gtmIdx, 1);
                }
                catch (_) {
                    return shouldUpdate;
                }
                if (shouldUpdate === true) {
                    let updatedAppid = appid;
                    try {
                        const parentOverview = nextChildren.find((x) => x?._owner?.pendingProps?.overview?.appid);
                        if (typeof parentOverview?._owner?.pendingProps?.overview?.appid === 'number') {
                            updatedAppid = parentOverview._owner.pendingProps.overview.appid;
                        }
                    }
                    catch (_) {
                        // no-op
                    }
                    // Oct 2025 client
                    if (typeof updatedAppid !== 'number') {
                        try {
                            const found = DFL.findInTree(nextChildren, (x) => x?.app?.appid, { walkable: ['props', 'children'] });
                            if (found?.app?.appid)
                                updatedAppid = found.app.appid;
                        }
                        catch (_) {
                            // no-op
                        }
                    }
                    spliceChangeMusic(nextChildren, updatedAppid);
                }
                return shouldUpdate;
            });
        }
        else {
            const compChildren = component?.props?.children;
            spliceChangeMusic(compChildren, appid);
        }
        return component;
    });
    patches.unpatch = () => {
        patches.outer?.unpatch();
        patches.inner?.unpatch();
    };
    return patches;
};
/**
 * Game context menu component.
 */
const LibraryContextMenu = DFL.fakeRenderComponent(DFL.findModuleChild((m) => {
    if (typeof m !== 'object')
        return;
    for (const prop in m) {
        if (m[prop]?.toString() &&
            m[prop].toString().includes('().LibraryContextMenu')) {
            return Object.values(m).find((sibling) => sibling?.toString().includes('createElement') &&
                sibling?.toString().includes('navigator:'));
        }
    }
    return;
})).type;

// THIS FILE IS AUTO GENERATED
function ImSpinner2 (props) {
  return GenIcon({"tag":"svg","attr":{"version":"1.1","viewBox":"0 0 16 16"},"child":[{"tag":"path","attr":{"d":"M16 8c-0.020-1.045-0.247-2.086-0.665-3.038-0.417-0.953-1.023-1.817-1.766-2.53s-1.624-1.278-2.578-1.651c-0.953-0.374-1.978-0.552-2.991-0.531-1.013 0.020-2.021 0.24-2.943 0.646-0.923 0.405-1.758 0.992-2.449 1.712s-1.237 1.574-1.597 2.497c-0.361 0.923-0.533 1.914-0.512 2.895 0.020 0.981 0.234 1.955 0.627 2.847 0.392 0.892 0.961 1.7 1.658 2.368s1.523 1.195 2.416 1.543c0.892 0.348 1.851 0.514 2.799 0.493 0.949-0.020 1.89-0.227 2.751-0.608 0.862-0.379 1.642-0.929 2.287-1.604s1.154-1.472 1.488-2.335c0.204-0.523 0.342-1.069 0.415-1.622 0.019 0.001 0.039 0.002 0.059 0.002 0.552 0 1-0.448 1-1 0-0.028-0.001-0.056-0.004-0.083h0.004zM14.411 10.655c-0.367 0.831-0.898 1.584-1.55 2.206s-1.422 1.112-2.254 1.434c-0.832 0.323-1.723 0.476-2.608 0.454-0.884-0.020-1.759-0.215-2.56-0.57-0.801-0.354-1.526-0.867-2.125-1.495s-1.071-1.371-1.38-2.173c-0.31-0.801-0.457-1.66-0.435-2.512s0.208-1.694 0.551-2.464c0.342-0.77 0.836-1.468 1.441-2.044s1.321-1.029 2.092-1.326c0.771-0.298 1.596-0.438 2.416-0.416s1.629 0.202 2.368 0.532c0.74 0.329 1.41 0.805 1.963 1.387s0.988 1.27 1.272 2.011c0.285 0.74 0.418 1.532 0.397 2.32h0.004c-0.002 0.027-0.004 0.055-0.004 0.083 0 0.516 0.39 0.94 0.892 0.994-0.097 0.544-0.258 1.075-0.481 1.578z"},"child":[]}]})(props);
}

function Spinner() {
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement("style", null, `
            .icon-spin {
              
              -webkit-animation: icon-spin 2s infinite linear;
                      animation: icon-spin 2s infinite linear;
            }
            
            @-webkit-keyframes icon-spin {
              0% {
                -webkit-transform: rotate(0deg);
                        transform: rotate(0deg);
              }
              100% {
                -webkit-transform: rotate(359deg);
                        transform: rotate(359deg);
              }
            }
            
            @keyframes icon-spin {
              0% {
                -webkit-transform: rotate(0deg);
                        transform: rotate(0deg);
              }
              100% {
                -webkit-transform: rotate(359deg);
                        transform: rotate(359deg);
              }
            }
              `),
        window.SP_REACT.createElement(ImSpinner2, { className: "icon-spin" })));
}

function AudioPlayer({ handlePlay, selected, selectNewAudio, video, volume }) {
    const t = useTranslations();
    // If the URL is defined already, we don't need to load anything here.
    const [loading, setLoading] = SP_REACT.useState(false);
    const [downloading, setDownloading] = SP_REACT.useState(false);
    const [audioUrl, setAudio] = SP_REACT.useState(video.url && !video.url.includes('youtube.com') && !video.url.includes('youtu.be') ? video.url : undefined);
    const { settings } = useSettings();
    const audioPlayer = useAudioPlayer(audioUrl);
    async function getUrl() {
        if (audioUrl?.length && !audioUrl.includes('youtube.com') && !audioUrl.includes('youtu.be'))
            return audioUrl;
        setLoading(true);
        try {
            const resolver = getResolver(settings.useYtDlp, settings.musicProvider);
            const res = await resolver.getAudioUrlFromVideo(video);
            setAudio(res);
            setLoading(false);
            return res;
        }
        catch (err) {
            console.error(err);
            setLoading(false);
            return undefined;
        }
    }
    SP_REACT.useEffect(() => {
        if (audioPlayer.isReady) {
            audioPlayer.setVolume(volume);
        }
    }, [audioPlayer.isReady, volume]);
    SP_REACT.useEffect(() => {
        if (audioPlayer.isReady) {
            if (video.isPlaying)
                audioPlayer.play();
            else
                audioPlayer.stop();
        }
    }, [video.isPlaying, audioPlayer.isReady]);
    async function togglePlay() {
        const currentUrl = audioUrl || (await getUrl());
        if (currentUrl?.length) {
            handlePlay(!video.isPlaying);
        }
    }
    async function selectAudio() {
        if (video.id.length) {
            const currentUrl = audioUrl || (await getUrl());
            if (currentUrl?.length) {
                setDownloading(true);
                await selectNewAudio({
                    title: video.title,
                    videoId: video.id,
                    audioUrl: currentUrl
                });
                setDownloading(false);
            }
        }
    }
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement(DFL.Focusable, { style: {
                background: 'var(--main-editor-bg-color)',
                borderRadius: '6px',
                display: 'grid',
                gridTemplateRows: 'max-content max-content max-content',
                overflow: 'hidden',
                padding: '10px',
                width: '230px'
            } },
            window.SP_REACT.createElement("div", { style: {
                    position: 'relative',
                    width: '230px',
                    height: 0,
                    paddingBottom: '56.25%',
                    overflow: 'hidden'
                } },
                window.SP_REACT.createElement("img", { src: video.thumbnail, alt: video.title, style: {
                        overflow: 'hidden',
                        width: '230px',
                        borderRadius: '6px',
                        position: 'absolute',
                        top: '50%',
                        left: 0,
                        transform: 'translateY(-50%)',
                        height: 'auto'
                    } })),
            window.SP_REACT.createElement("p", { style: {
                    color: 'var(--main-editor-text-color)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    width: '230px',
                    height: '68px'
                } }, video.title),
            loading || downloading ? (window.SP_REACT.createElement("div", { style: {
                    height: '85px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                } },
                downloading && window.SP_REACT.createElement("div", null, "Downloading..."),
                window.SP_REACT.createElement(Spinner, null))) : (window.SP_REACT.createElement("div", { style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    width: '230px'
                } },
                window.SP_REACT.createElement(DFL.DialogButton, { onClick: togglePlay, disabled: loading, focusable: !loading }, video.isPlaying ? t('stop') : t('play')),
                window.SP_REACT.createElement("div", { style: { position: 'relative' } },
                    window.SP_REACT.createElement(DFL.DialogButton, { disabled: selected || loading, focusable: !selected && !loading, onClick: selectAudio }, selected
                        ? t('selected')
                        : settings.downloadAudio
                            ? t('download')
                            : t('select')),
                    selected ? (window.SP_REACT.createElement("div", { style: {
                            height: '20px',
                            width: '20px',
                            position: 'absolute',
                            bottom: '-6px',
                            right: '-6px',
                            background: '#59bf40',
                            borderRadius: '50%',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        } },
                        window.SP_REACT.createElement(FaCheck, null))) : ('')))))));
}

function NoMusic({ selected, selectNewAudio }) {
    const t = useTranslations();
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement(DFL.Focusable, { style: {
                background: 'var(--main-editor-bg-color)',
                borderRadius: '6px',
                display: 'grid',
                gridTemplateRows: '129px max-content max-content',
                overflow: 'hidden',
                padding: '10px',
                width: '230px'
            } },
            window.SP_REACT.createElement("div", { style: {
                    overflow: 'hidden',
                    width: '230px',
                    height: '129px',
                    borderRadius: '6px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                } },
                window.SP_REACT.createElement(FaVolumeMute, { size: "md" })),
            window.SP_REACT.createElement("p", { style: {
                    color: 'var(--main-editor-text-color)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    width: '230px',
                    height: '68px'
                } }, t('noMusicLabel')),
            window.SP_REACT.createElement("div", { style: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    width: '230px'
                } },
                window.SP_REACT.createElement(DFL.DialogButton, { disabled: true, focusable: false }, t('play')),
                window.SP_REACT.createElement("div", { style: { position: 'relative' } },
                    window.SP_REACT.createElement(DFL.DialogButton, { disabled: selected, focusable: !selected, onClick: () => selectNewAudio({
                            title: '',
                            videoId: '',
                            audioUrl: ''
                        }) }, selected ? t('selected') : t('select')),
                    selected ? (window.SP_REACT.createElement("div", { style: {
                            height: '20px',
                            width: '20px',
                            position: 'absolute',
                            bottom: '-6px',
                            right: '-6px',
                            background: '#59bf40',
                            borderRadius: '50%',
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        } },
                        window.SP_REACT.createElement(FaCheck, null))) : (''))))));
}

function ChangePage({ customSearch, currentSearch, setInitialSearch, handlePlay, loading, videos, settings, setMusicProvider }) {
    const t = useTranslations();
    const { appid } = DFL.useParams();
    const appDetails = appStore.GetAppOverviewByGameID(parseInt(appid));
    const appName = appDetails?.display_name?.replace(/(™|®|©)/g, '');
    const [selected, setSelected] = SP_REACT.useState();
    const [searchTerm, setSearchTerm] = SP_REACT.useState(currentSearch);
    SP_REACT.useEffect(() => {
        setSearchTerm(currentSearch);
    }, [currentSearch]);
    SP_REACT.useEffect(() => {
        async function getData() {
            const cache = await getCache(parseInt(appid));
            setSelected(cache?.videoId);
        }
        getData();
    }, [appid]);
    async function selectNewAudio(audio) {
        if (settings.downloadAudio) {
            const success = await getResolver(settings.useYtDlp, settings.musicProvider).downloadAudio({
                id: audio.videoId,
                url: audio.audioUrl
            });
            if (!success) {
                DFL.showModal(window.SP_REACT.createElement(DFL.ModalRoot, null, t('downloadFailedDetail')), undefined, { strTitle: t('downloadFailed') });
                return;
            }
        }
        setSelected(audio.videoId);
        updateCache(parseInt(appid), { videoId: audio.videoId });
    }
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement("h2", { style: { margin: '20px 0' } }, appName),
        window.SP_REACT.createElement(DFL.PanelSection, null,
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.DropdownItem, { label: t('musicProvider'), rgOptions: [
                        { data: 'youtube', label: 'YouTube' },
                        { data: 'khinsider', label: 'KHInsider' }
                    ], selectedOption: settings.musicProvider || 'youtube', onChange: (newVal) => setMusicProvider(newVal.data) })),
            window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                window.SP_REACT.createElement(DFL.Focusable, { style: {
                        display: 'grid',
                        gap: '6px',
                        gridTemplateColumns: '2fr max-content max-content',
                        height: 'max-content',
                        background: 'var(--main-editor-bg-color)',
                        borderRadius: '6px',
                        padding: '10px'
                    } },
                    window.SP_REACT.createElement("form", { onSubmit: (e) => {
                            e.preventDefault();
                            customSearch(searchTerm);
                        } },
                        window.SP_REACT.createElement(DFL.TextField, { onChange: (e) => setSearchTerm(e.target.value), value: searchTerm })),
                    window.SP_REACT.createElement(DFL.DialogButton, { disabled: !searchTerm?.length, focusable: !loading && Boolean(searchTerm?.length), onClick: () => customSearch(searchTerm) }, t('search')),
                    window.SP_REACT.createElement(DFL.DialogButton, { disabled: !searchTerm?.length, focusable: !loading && Boolean(searchTerm?.length), onClick: () => {
                            setSearchTerm(setInitialSearch());
                        } }, t('reset'))))),
        loading && videos?.length === 0 ? (window.SP_REACT.createElement(DFL.SteamSpinner, null)) : (window.SP_REACT.createElement(window.SP_REACT.Fragment, null,
            window.SP_REACT.createElement(DFL.Focusable, { style: {
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '10px',
                    flexDirection: 'row'
                } },
                window.SP_REACT.createElement(NoMusic, { selected: selected === '', selectNewAudio: selectNewAudio }),
                videos.map((video, index) => (window.SP_REACT.createElement(AudioPlayer, { key: video.id, video: video, volume: settings.volume, handlePlay: (status) => {
                        handlePlay(index, status);
                    }, selected: selected === video.id, selectNewAudio: selectNewAudio }))),
                loading && window.SP_REACT.createElement(DFL.SteamSpinner, null))))));
}

function AboutPage() {
    const t = useTranslations();
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement("h1", null, t('aboutLabel')),
        window.SP_REACT.createElement("p", null, t('aboutDescription'))));
}

function GameSettings() {
    const t = useTranslations();
    const { settings, isLoading: settingsIsLoading } = useSettings();
    const { appid } = DFL.useParams();
    const appDetails = appStore.GetAppOverviewByGameID(parseInt(appid));
    const appName = appDetails?.display_name;
    const [currentAudio, setCurrentAudio] = SP_REACT.useState();
    const [themeVolume, setThemeVolume] = SP_REACT.useState(settings.volume);
    const [loading, setLoading] = SP_REACT.useState(true);
    const audioPlayer = useAudioPlayer(currentAudio);
    SP_REACT.useEffect(() => {
        async function getData() {
            setLoading(true);
            const resolver = getResolver(settings.useYtDlp, settings.musicProvider);
            const cache = await getCache(parseInt(appid));
            if (typeof cache?.volume === 'number' && isFinite(cache.volume)) {
                setThemeVolume(cache.volume);
            }
            else {
                setThemeVolume(settings.volume);
            }
            if (cache?.videoId?.length) {
                const newAudio = await resolver.getAudioUrlFromVideo({
                    id: cache?.videoId
                });
                setCurrentAudio(newAudio);
            }
            else {
                const newAudio = await resolver.getAudio(appName);
                setCurrentAudio(newAudio?.audioUrl);
            }
            setLoading(false);
        }
        if (!settingsIsLoading) {
            getData();
        }
    }, [appid, settingsIsLoading]);
    function updateThemeVolume(newVol, reset) {
        setThemeVolume(newVol);
        audioPlayer.setVolume(newVol);
        updateCache(parseInt(appid), { volume: reset ? undefined : newVol });
    }
    return (window.SP_REACT.createElement("div", null,
        window.SP_REACT.createElement("h2", { style: { margin: '20px 0' } }, appName),
        window.SP_REACT.createElement(DFL.Focusable, { style: {
                background: 'var(--main-editor-bg-color)',
                borderRadius: '6px',
                display: 'grid',
                gridGap: '16px',
                gridTemplateColumns: '2fr max-content max-content',
                height: 'max-content',
                padding: '10px 10px 10px 16px',
                alignItems: 'center'
            } },
            window.SP_REACT.createElement("div", { style: { padding: '0 10px' } },
                window.SP_REACT.createElement(DFL.PanelSectionRow, null,
                    window.SP_REACT.createElement(DFL.SliderField, { layout: "below", bottomSeparator: "none", label: t('volume'), description: t('gameVolumeDescription'), value: themeVolume * 100, onChange: (newVal) => updateThemeVolume(newVal / 100), min: 0, max: 100, step: 1, icon: window.SP_REACT.createElement(FaVolumeUp, null), editableValue: true }))),
            window.SP_REACT.createElement(DFL.DialogButton, { onClick: audioPlayer.togglePlay, disabled: loading, focusable: !loading, style: { height: 'max-content' } }, loading ? (window.SP_REACT.createElement(Spinner, null)) : audioPlayer.isPlaying ? (t('stop')) : (t('play'))),
            window.SP_REACT.createElement(DFL.DialogButton, { onClick: () => updateThemeVolume(settings.volume, true), style: { height: 'max-content' } }, t('resetVolume')))));
}

function ChangeTheme() {
    const [currentTab, setCurrentTab] = SP_REACT.useState('change-music-tab');
    const t = useTranslations();
    const { settings, isLoading: settingsLoading, setMusicProvider } = useSettings();
    const { appid } = DFL.useParams();
    const appDetails = appStore.GetAppOverviewByGameID(parseInt(appid));
    const appName = appDetails?.display_name?.replace(/(™|®|©)/g, '');
    const [videos, setVideos] = SP_REACT.useState([]);
    const [loadingNum, setLoadingNum] = SP_REACT.useState(0);
    const getInitialSearch = (provider) => {
        const p = provider || settings.musicProvider;
        if (p === 'khinsider')
            return appName ?? '';
        return appName?.concat(' Theme Music') ?? '';
    };
    const [searchTerm, setSearchTerm] = SP_REACT.useState(getInitialSearch());
    SP_REACT.useEffect(() => {
        if (settingsLoading)
            return;
        const ytDefault = getInitialSearch('youtube');
        const khDefault = getInitialSearch('khinsider');
        if (settings.musicProvider === 'khinsider' && searchTerm === ytDefault) {
            setSearchTerm(khDefault);
        }
        else if (settings.musicProvider === 'youtube' && searchTerm === khDefault) {
            setSearchTerm(ytDefault);
        }
        else if (!searchTerm) {
            setSearchTerm(getInitialSearch());
        }
    }, [settingsLoading, appName, settings.musicProvider]);
    SP_REACT.useEffect(() => {
        let ignore = false;
        async function getData() {
            setLoadingNum((x) => x + 1);
            setVideos([]);
            const resolver = getResolver(settings.useYtDlp, settings.musicProvider);
            const res = resolver.getYouTubeSearchResults(searchTerm);
            for await (const video of res) {
                if (ignore)
                    break;
                setVideos((oldVideos) => [...oldVideos, { isPlaying: false, ...video }]);
            }
            setLoadingNum((x) => x - 1);
        }
        if (searchTerm.length > 0 && !settingsLoading) {
            getData();
        }
        return () => {
            ignore = true;
        };
    }, [searchTerm, settingsLoading, settings.musicProvider]);
    function handlePlay(index, startPlay) {
        setVideos((oldVideos) => {
            const newVideos = oldVideos.map((v, vIndex) => ({
                ...v,
                isPlaying: vIndex === index ? startPlay : false
            }));
            return newVideos;
        });
    }
    function setInitialSearch() {
        const term = getInitialSearch();
        setSearchTerm(term);
        return term;
    }
    return (window.SP_REACT.createElement("div", { style: {
            marginTop: '40px',
            height: 'calc(100% - 40px)'
        } },
        window.SP_REACT.createElement(DFL.Tabs, { autoFocusContents: true, activeTab: currentTab, onShowTab: setCurrentTab, tabs: [
                {
                    title: t('changeThemeMusic'),
                    content: (window.SP_REACT.createElement(ChangePage, { videos: videos, loading: loadingNum > 0, handlePlay: handlePlay, customSearch: setSearchTerm, currentSearch: searchTerm, setInitialSearch: setInitialSearch, settings: settings, setMusicProvider: setMusicProvider })),
                    id: 'change-music-tab'
                },
                {
                    title: t('gameSettings'),
                    content: window.SP_REACT.createElement(GameSettings, null),
                    id: 'game-settings-tab'
                },
                { title: t('about'), content: window.SP_REACT.createElement(AboutPage, null), id: 'about-tab' }
            ] })));
}

var index = DFL.definePlugin(() => {
    const state = new AudioLoaderCompatState();
    const libraryPatch = patchLibraryApp(state);
    routerHook.addRoute('/gamethememusic/:appid', () => (window.SP_REACT.createElement(AudioLoaderCompatStateContextProvider, { AudioLoaderCompatStateClass: state },
        window.SP_REACT.createElement(ChangeTheme, null))), {
        exact: true
    });
    const patchedMenu = contextMenuPatch(LibraryContextMenu);
    const AppStateRegistrar = SteamClient.GameSessions.RegisterForAppLifetimeNotifications((update) => {
        const { gamesRunning } = state.getPublicState();
        const setGamesRunning = state.setGamesRunning.bind(state);
        if (update.bRunning) {
            setGamesRunning([...gamesRunning, update.unAppID]);
        }
        else {
            const filteredGames = gamesRunning.filter((e) => e !== update.unAppID);
            setGamesRunning(filteredGames);
        }
    });
    return {
        title: window.SP_REACT.createElement("div", { className: DFL.staticClasses.Title }, {"name":"Game Music Manager","author":"Saad Alareqi","version":"1.8.0","flags":[],"api_version":1,"publish":{"tags":["audio"],"description":"Play theme songs on your game pages","image":"https://raw.githubusercontent.com/MegalonVII/GameMusicManager/main/assets/publish_image.png"}}.name),
        icon: window.SP_REACT.createElement(GiMusicalNotes, null),
        content: window.SP_REACT.createElement(Index, null),
        onDismount() {
            AppStateRegistrar.unregister();
            routerHook.removePatch('/library/app/:appid', libraryPatch);
            routerHook.removeRoute('/gamethememusic/:appid');
            patchedMenu?.unpatch();
        }
    };
});

export { index as default };
//# sourceMappingURL=index.js.map
