// What the window lists. The bindings themselves live in packages/ahk/src (Windows) and
// packages/mac-input/hammerspoon (macOS); a change there has to be made here too.

export type Platform = 'windows' | 'mac'
type Mod = 'alt' | 'win' | 'ctrl' | 'shift'
export type Shortcut = { mods: Mod[]; keys: string; action: string; on: Platform[]; main?: boolean }
export type Group = { name: string; note?: string; items: Shortcut[] }

export const platform: Platform = /Mac/i.test(navigator.userAgent) ? 'mac' : 'windows'

const LABEL: Record<Platform, Record<Mod, string>> = {
  windows: { alt: 'Alt', win: 'Win', ctrl: 'Ctrl', shift: 'Shift' },
  mac: { alt: '⌥', win: '⌘', ctrl: '⌃', shift: '⇧' },
}
export const modLabel = (m: Mod) => LABEL[platform][m]

const both: Platform[] = ['windows', 'mac']
const windows: Platform[] = ['windows']
const mac: Platform[] = ['mac']

const GROUPS: Group[] = [
  {
    name: 'Text',
    note: 'Add Shift to select while moving.',
    items: [
      { mods: ['alt'], keys: 'I K', action: 'Line up / down', on: both, main: true },
      { mods: ['alt'], keys: 'J L', action: 'Previous / next word', on: both, main: true },
      { mods: ['alt'], keys: 'E S D F', action: 'Arrows, one character at a time', on: windows, main: true },
      { mods: ['alt'], keys: 'H ;', action: 'Start / end of the line', on: windows, main: true },
      { mods: ['alt'], keys: 'W', action: 'Select the word, then the line', on: both, main: true },
      { mods: ['alt'], keys: 'A', action: 'Select the line', on: both },
      { mods: ['alt'], keys: 'B N', action: 'Delete previous / next word', on: windows, main: true },
      { mods: ['alt'], keys: 'X', action: 'Clear the line', on: windows },
      { mods: ['alt'], keys: "'", action: 'New line above', on: windows },
    ],
  },
  {
    name: 'Mouse',
    note: 'Hold longer to move faster.',
    items: [
      { mods: ['win'], keys: 'I J K L', action: 'Move the pointer', on: both, main: true },
      { mods: ['win'], keys: 'U O', action: 'Left / right click', on: both, main: true },
      { mods: ['win'], keys: 'M', action: 'Middle click', on: both },
      { mods: ['win'], keys: 'H P', action: 'Scroll up / down', on: both, main: true },
      { mods: ['alt'], keys: 'U O', action: 'Scroll up / down', on: both },
    ],
  },
  {
    name: 'Tabs and desktops',
    items: [
      { mods: ['alt'], keys: 'Y P', action: 'Previous / next tab', on: windows, main: true },
      { mods: ['ctrl', 'win'], keys: '1–9', action: 'Go to virtual desktop 1–9', on: windows, main: true },
    ],
  },
  {
    name: 'Apps',
    items: [
      { mods: ['win'], keys: 'C', action: 'VS Code', on: windows },
      { mods: ['win'], keys: 'T', action: 'Windows Terminal', on: windows },
      { mods: ['alt'], keys: 'M', action: 'Downloads folder', on: windows },
      { mods: ['alt'], keys: 'T', action: 'Command prompt as administrator', on: windows },
    ],
  },
  {
    name: 'System',
    items: [
      { mods: ['win'], keys: 'S', action: 'Sleep, after asking', on: windows },
      { mods: ['win', 'shift'], keys: 'Q', action: 'Shut down, after asking', on: windows },
      { mods: ['win', 'shift'], keys: 'R', action: 'Restart, after asking', on: windows },
      { mods: ['alt'], keys: 'Q', action: 'Escape', on: windows },
      { mods: ['alt'], keys: 'R', action: 'Reload Intuiter', on: windows },
      { mods: ['win', 'ctrl'], keys: 'R', action: 'Reload Intuiter', on: mac },
      { mods: ['alt', 'shift'], keys: 'Q', action: 'Quit Intuiter', on: windows },
    ],
  },
]

export const groups: Group[] = GROUPS.map(g => ({ ...g, items: g.items.filter(s => s.on.includes(platform)) })).filter(g => g.items.length)
export const main: Shortcut[] = groups.flatMap(g => g.items).filter(s => s.main)
