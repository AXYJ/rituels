import { Socket } from "socket.io-client";
import { Player, GameRules, SocketActions } from "../../types/game";
import { PLAYER_NAME_KEY, ROOM_CODE_KEY } from "../../utils/storageKeys";
import { listen } from "../../utils/socketHelpers";

export const registerRoomHandlers = (
  socket: Socket,
  { setRoomCode, setRules, setThreshold, setPlayers, setView, setError }: SocketActions
) => {
  const rememberName = (players: Player[]) => {
    const me = players.find((p) => p.id === socket.id);
    if (me?.name) localStorage.setItem(PLAYER_NAME_KEY, me.name);
  };

  return listen(socket, {
    // Création d'un lobby
    room_created: (
      code: string,
      rules: GameRules,
      serverPlayers: Player[],
      threshold: number
    ) => {
      setRoomCode(code);
      setRules(rules);
      sessionStorage.setItem(ROOM_CODE_KEY, code);
      if (serverPlayers) rememberName(serverPlayers);
      if (threshold !== undefined) setThreshold(threshold);
      setPlayers(
        (serverPlayers || []).map((p: Player) => ({
          ...p,
          deck: p.deck ?? { cards: null },
          score: p.score ?? 0,
        }))
      );
      setView("lobby");
    },

    // Rejoindre une partie
    join_game_success: (
      code: string,
      rules: GameRules,
      players: Player[],
      threshold: number
    ) => {
      sessionStorage.setItem(ROOM_CODE_KEY, code);
      setRoomCode(code);
      setRules(rules);
      if (players) rememberName(players);
      if (threshold !== undefined) setThreshold(threshold);
      setPlayers(players || []);
      setView("lobby");
    },

    // Erreurs salon
    // Quand on n'a pas pu rejoindre, on oublie le code : sinon la reconnexion
    // automatique renverrait join_game, et l'adresse resterait /rooms/CODE.
    room_full: () => {
      setRoomCode("");
      setError("La partie est pleine !");
    },
    server_busy: () =>
      setError("Trop de parties créées, réessaie dans un instant."),
    room_not_found: () => {
      // La salle n'existe plus : inutile de la proposer à nouveau sur l'accueil
      sessionStorage.removeItem(ROOM_CODE_KEY);
      setRoomCode("");
      setError("Partie introuvable !");
    },
    game_already_started: () => {
      setRoomCode("");
      setError("La partie a déjà commencé !");
    },
    already_in_room: () => {
      setRoomCode("");
      setError("Tu es déjà dans une partie !");
    },
    name_rejected: () => setError("Pseudo refusé !"),
    name_rate_limited: () =>
      setError("Trop de changements de pseudo, réessaie dans un instant."),

    threshold_updated: (newThreshold: number) => setThreshold(newThreshold),
  });
};
