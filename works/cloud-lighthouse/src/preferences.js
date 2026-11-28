export const DEFAULT_SETTINGS = Object.freeze({ cloud: 60, wind: 40, beam: 70, roof: 'terracotta', labels: true, mode: 'day', lightOn: true });
export const STORAGE_KEY = 'cloud-isle.preferences.v1';
export function readPreferences(raw) {
  let value;
  try { value = JSON.parse(raw); } catch { return { ...DEFAULT_SETTINGS }; }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ...DEFAULT_SETTINGS };
  const range = (key, min, max) => typeof value[key] === 'number' && Number.isFinite(value[key]) ? Math.min(max, Math.max(min, value[key])) : DEFAULT_SETTINGS[key];
  return {
    cloud: range('cloud', 0, 100), wind: range('wind', 0, 100), beam: range('beam', 10, 100),
    roof: ['terracotta', 'sage', 'slate'].includes(value.roof) ? value.roof : DEFAULT_SETTINGS.roof,
    labels: typeof value.labels === 'boolean' ? value.labels : DEFAULT_SETTINGS.labels,
    mode: ['day', 'dusk', 'night'].includes(value.mode) ? value.mode : DEFAULT_SETTINGS.mode,
    lightOn: typeof value.lightOn === 'boolean' ? value.lightOn : DEFAULT_SETTINGS.lightOn,
  };
}
