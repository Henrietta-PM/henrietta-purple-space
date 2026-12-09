export interface LayoutApp {
  id: string;
  name: string;
  category: string;
}

export interface AppTile {
  id: string;
  apps: string[];
  name?: string;
  position?: { x: number; y: number };
}

export type AppLayout = Record<string, AppTile[]>;

export function folderName(ids: string[], catalog: LayoutApp[]): string {
  const categories = ids.map((id) => catalog.find((app) => app.id === id)?.category ?? "Apps");
  return categories.every((category) => category === categories[0]) ? categories[0] ?? "Apps" : "Apps";
}

export function moveTile(layout: AppLayout, sourceId: string, zone: string, targetId?: string, group = false, catalog: LayoutApp[] = []): AppLayout {
  const sourceZone = Object.keys(layout).find((key) => layout[key].some((tile) => tile.id === sourceId));
  const source = sourceZone ? layout[sourceZone].find((tile) => tile.id === sourceId) : undefined;
  if (!source || !layout[zone] || sourceId === targetId) return layout;
  const next = Object.fromEntries(Object.entries(layout).map(([key, tiles]) => [key, tiles.filter((tile) => tile.id !== sourceId)]));
  const targetIndex = next[zone].findIndex((tile) => tile.id === targetId);
  if (group && targetIndex >= 0) {
    const target = next[zone][targetIndex];
    const apps = [...target.apps, ...source.apps];
    next[zone][targetIndex] = { ...target, apps, name: target.apps.length > 1 ? target.name : folderName(apps, catalog) };
  } else {
    const moved = { ...source, position: sourceZone === zone ? source.position : undefined };
    next[zone].splice(targetIndex < 0 ? next[zone].length : targetIndex, 0, moved);
  }
  return next;
}

export function extractApp(layout: AppLayout, folderId: string, appId: string): AppLayout {
  return Object.fromEntries(Object.entries(layout).map(([zone, tiles]) => [zone, tiles.flatMap((tile) => {
    if (tile.id !== folderId || !tile.apps.includes(appId) || tile.apps.length < 2) return [tile];
    const remaining = tile.apps.filter((id) => id !== appId);
    const extractedId = `extracted:${appId}`;
    return [{ ...tile, id: tile.id === extractedId ? `folder:${remaining.join("|")}` : tile.id, apps: remaining, name: remaining.length > 1 ? tile.name : undefined }, { id: extractedId, apps: [appId] }];
  })]));
}

export function restoreLayout(value: unknown, defaults: AppLayout): AppLayout {
  if (!value || typeof value !== "object" || Array.isArray(value)) return defaults;
  const validApps = Object.values(defaults).flatMap((tiles) => tiles.flatMap((tile) => tile.apps));
  const seen = new Set<string>();
  const tileIds = new Set<string>();
  const restored: AppLayout = {};
  for (const zone of Object.keys(defaults)) {
    const tiles = (value as Record<string, unknown>)[zone];
    if (!Array.isArray(tiles)) return defaults;
    restored[zone] = [];
    for (const raw of tiles) {
      if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || tileIds.has(raw.id) || !Array.isArray(raw.apps) || !raw.apps.length) return defaults;
      if (raw.apps.some((id: unknown) => typeof id !== "string" || !validApps.includes(id) || seen.has(id as string))) return defaults;
      for (const id of raw.apps as string[]) { if (seen.has(id)) return defaults; seen.add(id); }
      tileIds.add(raw.id);
      const position = raw.position && Number.isFinite(raw.position.x) && Number.isFinite(raw.position.y)
        ? { x: Math.max(0, Math.min(1, raw.position.x)), y: Math.max(0, Math.min(1, raw.position.y)) } : undefined;
      restored[zone].push({ id: raw.id, apps: raw.apps, name: typeof raw.name === "string" ? raw.name.slice(0, 32) : undefined, position });
    }
  }
  const missing = validApps.filter((id) => !seen.has(id));
  if (missing.some((id) => !["mail", "safari"].includes(id) && !id.startsWith("web:"))) return defaults;
  for (const [zone, tiles] of Object.entries(defaults)) {
    for (const tile of tiles) {
      if (tile.apps.length === 1 && missing.includes(tile.apps[0])) restored[zone].push({ ...tile, apps: [...tile.apps] });
    }
  }
  return restored;
}

export interface DesktopBox { left: number; top: number; right: number; bottom: number }
export const desktopCell = { width: 88, height: 90, columnStep: 100, rowStep: 96, edge: 108, top: 24 };

export function desktopGrid(width: number, height: number): { columns: number; rows: number } {
  return {
    columns: Math.max(1, Math.floor((width - desktopCell.edge) / desktopCell.columnStep) + 1),
    rows: Math.max(1, Math.min(6, Math.floor((height - desktopCell.top - desktopCell.height) / desktopCell.rowStep) + 1)),
  };
}

// Gives every desktop icon its own cell in one shared grid of rows and columns, counted from the
// top right. Icons the visitor placed take the free cell nearest their saved spot, so saved or
// resized layouts stay lined up and never overlap each other or the blocked area (the widgets).
export function arrangeDesktop(tiles: AppTile[], width: number, height: number, blocked?: DesktopBox): Record<string, { left: number; top: number }> {
  const { columns, rows } = desktopGrid(width, height);
  const cells: { left: number; top: number; taken: boolean; blocked: boolean }[] = [];
  for (let column = 0; column < columns; column += 1) {
    for (let row = 0; row < rows; row += 1) {
      const left = width - desktopCell.edge - column * desktopCell.columnStep;
      const top = desktopCell.top + row * desktopCell.rowStep;
      const overBlocked = Boolean(blocked && left + desktopCell.width > blocked.left - 8 && left < blocked.right + 8 && top + desktopCell.height > blocked.top - 8 && top < blocked.bottom + 8);
      cells.push({ left, top, taken: false, blocked: overBlocked });
    }
  }
  const spots: Record<string, { left: number; top: number }> = {};
  const claim = (tile: AppTile, cell: { left: number; top: number; taken: boolean }) => { cell.taken = true; spots[tile.id] = { left: cell.left, top: cell.top }; };
  for (const tile of tiles.filter((item) => item.position)) {
    const wantLeft = (tile.position?.x ?? 0) * Math.max(1, width - desktopCell.width);
    const wantTop = (tile.position?.y ?? 0) * Math.max(1, height - desktopCell.height);
    const nearest = (pool: typeof cells) => pool.reduce<(typeof cells)[number] | undefined>((best, cell) => !best || Math.hypot(cell.left - wantLeft, cell.top - wantTop) < Math.hypot(best.left - wantLeft, best.top - wantTop) ? cell : best, undefined);
    claim(tile, nearest(cells.filter((cell) => !cell.taken && !cell.blocked)) ?? nearest(cells.filter((cell) => !cell.taken)) ?? cells[cells.length - 1]);
  }
  for (const tile of tiles.filter((item) => !item.position)) {
    claim(tile, cells.find((cell) => !cell.taken && !cell.blocked) ?? cells.find((cell) => !cell.taken) ?? cells[cells.length - 1]);
  }
  return spots;
}
