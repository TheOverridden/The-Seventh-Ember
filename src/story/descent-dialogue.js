'use strict';

const descentDialogueRenderLine = renderDialogueLine;
renderDialogueLine = function () {
  descentDialogueRenderLine();
  if (!dialogue || dialogue.replay) return;
  if (dialogue.lines[dialogue.index]?.speaker === 'The Star Warden')
    descentData().residents.mara = true;
};
