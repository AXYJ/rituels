import { expect, test } from "vitest";

import { inviteLink, normalizeRoomCode, roomPath } from "../src/utils/roomCode";

test("normalizeRoomCode accepte un code valide et le met en majuscules", () => {
  expect(normalizeRoomCode("abc234")).toBe("ABC234");
  expect(normalizeRoomCode("MJUM88")).toBe("MJUM88");
});

test("normalizeRoomCode refuse les caractères absents des codes générés et les mauvaises longueurs", () => {
  for (const code of ["ABCI23", "ABCO23", "ABC023", "ABC123", "ABC23", "ABC2345", "ABC-23", ""]) {
    expect(normalizeRoomCode(code)).toBeNull();
  }
});

test("roomPath et inviteLink donnent le chemin et le lien complet", () => {
  expect(roomPath("ABC234")).toBe("/rooms/ABC234");
  expect(inviteLink("ABC234", "https://rituels.xiao-web.com")).toBe(
    "https://rituels.xiao-web.com/rooms/ABC234"
  );
  // Par défaut, l'origine de la page (jsdom : http://localhost:3000)
  expect(inviteLink("ABC234")).toBe(`${window.location.origin}/rooms/ABC234`);
});
