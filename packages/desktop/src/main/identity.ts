import path from "node:path"

export type Channel = "local" | "dev" | "beta" | "prod"

const appNames: Record<Channel, string> = {
  local: "AI Studio",
  dev: "AI Studio",
  beta: "AI Studio Beta",
  prod: "AI Studio",
}

const appIDs: Record<Channel, string> = {
  local: "hk.edu.hkbu.aistudio.dev",
  dev: "hk.edu.hkbu.aistudio.dev",
  beta: "hk.edu.hkbu.aistudio.beta",
  prod: "hk.edu.hkbu.aistudio",
}

// Unpackaged dev runs keep the dev profile directory (`appID`), but use a separate Windows
// AppUserModelID: Electron writes a Start Menu `Electron.lnk` with the active AUMID on the first
// toast, which would otherwise shadow the installed AI Studio shortcut and route its toast
// clicks to bare `electron.exe`.
const LOCAL_APP_USER_MODEL_ID = "hk.edu.hkbu.aistudio.local"

export function resolveIdentity(channel: Channel, packaged: boolean) {
  return {
    appName: packaged ? appNames[channel] : "AI Studio",
    appID: packaged ? appIDs[channel] : "hk.edu.hkbu.aistudio.dev",
    appUserModelID: packaged ? appIDs[channel] : LOCAL_APP_USER_MODEL_ID,
  }
}

export function isCollidingDevShortcut(
  shortcut: { readonly appUserModelId?: string; readonly target: string },
  appUserModelID: string,
  execPath: string,
) {
  if (!shortcut.appUserModelId) return false

  if (shortcut.appUserModelId.toLowerCase() !== appUserModelID.toLowerCase()) return false

  return path.win32.normalize(shortcut.target).toLowerCase() !== path.win32.normalize(execPath).toLowerCase()
}
