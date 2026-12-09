// Codes de salle : 6 caractères parmi ceux de generateRoomCode (backend/src/rooms.js),
// sans I, O, 0 ni 1 pour éviter les confusions à la lecture.
export const ROOM_CODE_LENGTH = 6;
const ROOM_CODE_PATTERN = /^[A-HJ-NP-Z2-9]{6}$/;

/** Met le code en majuscules s'il est valide, sinon renvoie null */
export function normalizeRoomCode(code: string): string | null {
  const upper = code.toUpperCase();
  return ROOM_CODE_PATTERN.test(upper) ? upper : null;
}

/** Chemin de la page d'une salle : /rooms/ABC234 */
export const roomPath = (code: string) => `/rooms/${code}`;

/**
 * Lien d'invitation complet : https://rituels.xiao-web.com/rooms/ABC234 en prod.
 * L'origine est celle de la page, donc le lien reste juste en local et sur les
 * prévisualisations Vercel.
 */
export const inviteLink = (code: string, origin = window.location.origin) =>
  `${origin}${roomPath(code)}`;
