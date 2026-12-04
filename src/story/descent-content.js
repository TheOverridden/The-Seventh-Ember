const DESCENT_CHAPTERS = [
  { id: 'gate', from: 1, to: 5, title: 'The Hollow Gate', mainFloor: 2, npc: 'wick' },
  { id: 'garden', from: 6, to: 10, title: 'The Rootbound Gardens' },
  { id: 'reservoir', from: 11, to: 15, title: 'The Drowned Reservoir' },
  { id: 'foundry', from: 16, to: 20, title: 'The Ember Foundry' },
  {
    id: 'observatory',
    from: 21,
    to: 25,
    title: 'The Shattered Observatory',
    mainFloor: 22,
    npc: 'wick',
    intro: [
      ['Wick', 'There’s a telescope in the dome. It points at the road outside.'],
      ['You', 'How far can you see?'],
      ['Wick', 'As far as the bend, if the lens is still in one piece.'],
    ],
  },
  { id: 'archive', from: 26, to: 30, title: 'The Buried Archive' },
  {
    id: 'court',
    from: 31,
    to: 35,
    title: 'The Silent Court',
    mainFloor: 32,
    npc: 'wick',
    intro: [
      ['Wick', 'The Regents guard the way down. They decide together who gets through.'],
    ],
  },
  { id: 'choir', from: 36, to: 40, title: 'The Choir Spire' },
  { id: 'citadel', from: 41, to: 45, title: 'The Black Citadel' },
  {
    id: 'heart',
    from: 46,
    to: 50,
    title: 'The Heart of the Star',
    mainFloor: 47,
    npc: 'wick',
    intro: [
      ['Wick', 'The Keeper’s control room is just below us.'],
      ['You', 'Is that where he opens the gate?'],
      ['Wick', 'Yes. I’ll show you the lever when we get there.'],
    ],
  },
];

const DESCENT_ENDING_LINES = [
  {
    title: 'The release',
    speaker: 'Wick',
    text: 'Pull that lever all the way down. It opens the frames and the gate.',
  },
  {
    title: 'The supply',
    speaker: 'You',
    text: 'Look. The lights are coming back on.',
  },
  {
    title: 'The frames',
    speaker: 'Wick',
    text: 'They’re waking up. Give them a minute before we move.',
  },
  {
    title: 'The way upstairs',
    speaker: 'You',
    text: 'The lift’s here. There’s room for all of us.',
  },
  {
    title: 'The Hearth',
    speaker: 'Wick',
    text: 'Let’s get everyone warm before we go outside.',
  },
  {
    title: 'The doorway',
    speaker: 'You',
    text: 'I can see the road from here.',
  },
  {
    title: 'Outside',
    speaker: 'Wick',
    text: 'Stay close until we’ve checked the bend.',
  },
  {
    title: 'The first morning',
    speaker: 'You',
    text: 'Can we sit here a minute?',
  },
];

const DESCENT_DIALOGUE_COPY = {
  arrival: [
    'The locked gate',
    'The Gatehouse',
    [
      ['Wick', 'Easy. Can you stand?'],
      ['You', 'I think so. Can we get outside?'],
      ['Wick', 'The gate’s locked.'],
      ['You', 'Can you open it?'],
      ['Wick', 'The Keeper has the controls. We’ll have to go down to reach him.'],
    ],
  ],
  walks: [
    'The way down',
    'The Lantern Walks',
    [
      ['You', 'Is there another way down from here?'],
      ['Wick', 'There’s a portal on each floor. Once you find one, it stays marked on your map.'],
    ],
  ],
  barracks: [
    'The old watch',
    'The Empty Barracks',
    [
      ['Wick', 'This used to be the Warden’s barracks.'],
      ['You', 'Is the Warden still here?'],
      ['Wick', 'She keeps watch downstairs. We’ll have to go past her.'],
    ],
  ],
  firstDeath: [
    'Back at the Hearth',
    'The Gatehouse',
    [
      ['Wick', 'You’re back at the Hearth. Come look at the Skill Tree before you go down again.'],
    ],
  ],
  firstSigil: [
    'A permanent sigil',
    'The Skill Tree',
    [
      ['You', 'Will I still have it on my next run?'],
      ['Wick', 'Yes. Anything you buy in the Skill Tree stays with you.'],
    ],
  ],
  wardenBefore: [
    'The barred stair',
    'The Last Watch',
    [
      ['The Star Warden', 'Stop there. Where are you going?'],
      ['Wick', 'Down to the Keeper. We need him to open the outside gate.'],
      ['The Star Warden', 'The stairs below aren’t safe.'],
      ['You', 'I get it. But where else can we go?'],
      ['The Star Warden', 'You’re not going any farther. Go back upstairs.'],
    ],
  ],
  gardenArrival: [
    'The flooded nursery',
    'The Overgrown Walk',
    [
      ['You', 'Did the water get all the way up here?'],
      ['Wick', 'Yes. Watch for roots in the water.'],
    ],
  ],
  gardenChoice: [
    'The seedlings',
    'The Still Courtyard',
    [
      ['You', 'These seedlings are still alive.'],
      ['Wick', 'Let’s leave them where they’re growing.'],
    ],
  ],
  nurseryTalk: [
    'The nursery frames',
    'The Nursery',
    [
      ['Wick', 'You were made here. There were six Embers before you.'],
      ['You', 'What happened to them?'],
      ['Wick', 'I don’t know where they are now. The Keeper gave each of you a plate so he could call you back.'],
      ['Wick', 'I took yours off. He can’t call you back without it.'],
    ],
  ],
  matriarchBefore: [
    'The nursery',
    'The Root Chamber',
    [
      ['The Hollow Matriarch', 'Come here. Where’s your return plate?'],
      ['Wick', 'I took it off. The Keeper can’t call you back without it.'],
      ['The Hollow Matriarch', 'If you get hurt down there, I can’t bring you back. I’m closing the stair.'],
      ['Wick', 'Back up. The roots are moving.'],
    ],
  ],
  reservoirArrival: [
    'The flooded walkway',
    'The Spillway',
    [
      ['Wick', 'Watch the water. If you see it ripple, move.'],
    ],
  ],
  bellkeeperBefore: [
    'The closed sluice',
    'The Bell Cistern',
    [
      ['The Bellkeeper', 'Don’t touch that wheel. There’s too much water behind the gate.'],
      ['You', 'Is there another way down?'],
      ['The Bellkeeper', 'Past the bell. I’ve closed that way for now.'],
      ['You', 'We need to get through.'],
      ['The Bellkeeper', 'I’m not opening it. Go back the way you came.'],
    ],
  ],
  foundryArrival: [
    'The cooling line',
    'The Cold Forge',
    [
      ['Wick', 'This is the Foundry. Keep away from the furnace vents.'],
    ],
  ],
  colossusBefore: [
    'The furnace platform',
    'The Furnace Crown',
    [
      ['The Ember Colossus', 'Stay clear of the furnace. The cooling line’s failed.'],
      ['You', 'Can we get past it?'],
      ['The Ember Colossus', 'Get back. The floor won’t hold.'],
      ['Wick', 'Move. It’s coming this way.'],
    ],
  ],
  obsArrival: [
    'The observation shaft',
    'The Fallen Orrery',
    [
      ['Wick', 'This is the observatory. We might be able to see the road from here.'],
    ],
  ],
  astronomerBefore: [
    'The road',
    'The Shattered Dome',
    [
      ['The Glass Astronomer', 'Careful where you step. That glass is barely holding.'],
      ['You', 'Can you see the road from here?'],
      ['The Glass Astronomer', 'I can see as far as the bend through the telescope. The road’s still there.'],
      ['You', 'Could we make it that far?'],
      ['The Glass Astronomer', 'I can’t tell from up here. Stand back. I’m closing the shutters.'],
    ],
  ],
  archiveArrival: [
    'The intake shelves',
    'The Intake Desk',
    [
      ['Wick', 'The Keeper’s orders are filed here. Let’s see what we can find.'],
    ],
  ],
  scribeBefore: [
    'The records',
    'The Last Margin',
    [
      ['The Pale Scribe', 'Those are the Keeper’s orders. He’s holding six Embers in the Heart.'],
      ['You', 'Can they get out on their own?'],
      ['The Pale Scribe', 'No. He locked their frames from the control room.'],
      ['You', 'Then we need to get to those controls.'],
      ['The Pale Scribe', 'Step away from the drawer. You’re not taking those records.'],
    ],
  ],
  courtArrival: [
    'The court',
    'The Servants’ Door',
    [
      ['Wick', 'We’re in the Regents’ court. The audience chamber’s farther down.'],
    ],
  ],
  regentsBefore: [
    'The audience',
    'The Audience Chamber',
    [
      ['The Second Regent', 'What brings you here?'],
      ['You', 'We need the Keeper to open the gate. We can check the road from there.'],
      ['The Second Regent', 'I could go with you. We can take a rope.'],
      ['The First Regent', 'The wall came down the last time we tried. The stairs stay shut.'],
    ],
  ],
  choirArrival: [
    'The return bells',
    'The Low Refrain',
    [
      ['You', 'Who’s ringing those bells?'],
      ['Wick', 'That’s the return bell. When it rings, it calls Embers back to their frames.'],
    ],
  ],
  seraphBefore: [
    'The bell junction',
    'The Open Belfry',
    [
      ['The Void Seraph', 'Leave the bell alone. I ring it to call Embers back to their frames.'],
      ['You', 'Can they leave once they’re called back?'],
      ['The Void Seraph', 'Only if the Keeper opens the frames.'],
      ['You', 'Then let me through to see him.'],
      ['The Void Seraph', 'I can’t let you past.'],
    ],
  ],
  citadelArrival: [
    'The inward defenses',
    'The Inward Wall',
    [
      ['You', 'Why do the cannons face the stairs?'],
      ['Wick', 'The Keeper turned them inward when he shut the gate. Don’t go in front of them.'],
    ],
  ],
  tyrantBefore: [
    'The checkpoint',
    'The Siege Hall',
    [
      ['The Obsidian Tyrant', 'Put your return plate on the reader.'],
      ['You', 'I need to see the Keeper. Can you let me through?'],
      ['The Obsidian Tyrant', 'Then you’ll wait here for an officer.'],
      ['Wick', 'Get out of the way. It’s moving.'],
    ],
  ],
  heartArrival: [
    'The copied rooms',
    'The Borrowed Gate',
    [
      ['Wick', 'This room looks like the Gatehouse. We’re still underground.'],
    ],
  ],
  keeperBefore: [
    'The gate controls',
    'The Heart of the Star',
    [
      ['Wick', 'We need you to open the gate.'],
      ['The First Keeper', 'I closed it when the wall fell. Six Embers tried to open it again, so I locked them in their frames.'],
      ['You', 'Let them out. We can check the road from the gate.'],
      ['The First Keeper', 'I watched that wall come down. I’m keeping the gate shut.'],
      ['Wick', 'The lever under that cover opens the frames and the gate.'],
      ['The First Keeper', 'Step away from the lever.'],
    ],
  ],
};

function installDescentDialogueCopy() {
  for (const [id, [title, where, lines]] of Object.entries(DESCENT_DIALOGUE_COPY))
    HOLLOW_SCENES[id] = { title, where, lines };
}
