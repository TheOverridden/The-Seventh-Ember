const STORY_DIALOGUES = {
  wickPointer1: [
    'The portal',
    'An open gate',
    [['Wick', 'Find the portal to go down a floor. Use that button when you reach it.']],
  ],
  wickPointer2: [
    'Over there',
    'An open gate',
    [['Wick', 'Check the rooms you haven’t been in yet.']],
  ],
  wickPointer3: [
    'The map',
    'An open gate',
    [['Wick', 'If you’ve already seen the portal, it’ll be marked on your map.']],
  ],
  wickPointer4: [
    'Still looking',
    'An open gate',
    [['Wick', 'Are you having trouble finding it?']],
  ],
  wickPointer5: [
    'A little help',
    'An open gate',
    [['Wick', 'Hang on. I can point you in the right direction.']],
  ],
  wickPointer6: [
    'Take this',
    'An open gate',
    [['Wick', 'Here. Watch where I point.']],
  ],
  wickPointerAfter: [
    'The pointer',
    'An open gate',
    [
      [
        'Wick',
        'I’ll mark something you can hit. If a lock’s protecting a Guardian, I’ll mark the lock first.',
      ],
      [
        'Wick',
        'Your attacks do more damage to whatever I mark. Take it down and you’ll get a Bolt charge back.',
      ],
      [
        'Wick',
        'When the room’s clear, I’ll point toward an open portal if you’ve already found it.',
      ],
    ],
  ],
};
for (const [id, [title, where, lines]] of Object.entries(STORY_DIALOGUES))
  HOLLOW_SCENES[id] = { title, where, lines, hidden: id.startsWith('wickPointer') };
