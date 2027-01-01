// The module entry types the game's API without declaring it globally.
import type * as tts from '../../module.d.ts';

declare const game: typeof tts;

const board: tts.GObject | undefined = game.getObjectFromGUID('abc001');
const name: string | undefined = board?.getName();
const seat: tts.PlayerColor = 'Red';

// @ts-expect-error The game's globals are not in scope outside the game.
getObjectFromGUID('abc001');
// @ts-expect-error Player colors stay checked.
const typo: tts.PlayerColor = 'Rd';

export { name, seat, typo };
