// Where the copy of this computer goes. Chrome wants a click for each of these, so they run in the page and not in the worker.
import { DOWNLOAD, getFolder, keepFolder } from '../lib/source.js';
import { send } from './ui.js';

export const canPick = 'showDirectoryPicker' in globalThis; // Brave ships with it off

export async function useDownloads() {
  // permissions.request must be the first await to keep the user gesture.
  if (!await chrome.permissions.request({ permissions: ['downloads', 'downloads.ui'] })) throw new Error('no_downloads');
  await send('setSettings', { settings: { sourcePath: DOWNLOAD } });
  const { sourceState } = await send('sync');
  if (sourceState?.error) throw new Error(sourceState.error);
}

// false: the person closed the window without choosing.
export async function useFolder() {
  let dir;
  try { dir = await showDirectoryPicker({ mode: 'readwrite', id: 'copia', startIn: 'documents' }); }
  catch (e) { if (e.name === 'AbortError') return false; throw e; }
  const same = await (await getFolder())?.isSameEntry(dir);
  await keepFolder(dir);
  const { sourceState } = await send('useFolder', { same: !!same });
  if (sourceState?.error) throw new Error(sourceState.error);
  return true;
}

export async function allowFolder() {
  if (await (await getFolder())?.requestPermission({ mode: 'readwrite' }) !== 'granted') throw new Error('folder_permission');
  const { sourceState } = await send('sync');
  if (sourceState?.error) throw new Error(sourceState.error);
}
