'use strict';

const descentDialogueRenderLine = renderDialogueLine;
renderDialogueLine = function () {
  descentDialogueRenderLine();
  if (!dialogue || dialogue.replay) return;
  const resident = {
    Oren: 'oren',
    Nell: 'nell',
    'The Star Warden': 'mara',
  }[dialogue.lines[dialogue.index]?.speaker];
  if (resident) descentData().residents[resident] = true;
};
