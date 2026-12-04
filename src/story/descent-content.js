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
      ['Wick', 'The Astronomer used to let me look through the small scope. It points right at the road.'],
      ['You', 'When did you last look?'],
      ['Wick', 'The day the wall fell. I haven’t been up here since.'],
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
      ['Wick', 'Tell the Regents what you saw through the scope. They might let us through.'],
      ['You', 'Which one has the key?'],
      ['Wick', 'They both do. It takes two keys to open the stair.'],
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
      ['You', 'There’s an empty frame at the end. Was that for me?'],
      ['Wick', 'Yes. I took your plate before the Keeper could wire you in.'],
      ['You', 'Then let’s get the other six out.'],
    ],
  },
];

const DESCENT_ENDING_LINES = [
  {
    title: 'The release',
    speaker: 'Wick',
    text: 'The gate lever is under that cover. Pull it all the way down.',
  },
  {
    title: 'The supply',
    speaker: 'You',
    text: 'The gate’s open. The Hearth lamp’s still on.',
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
    text: 'The road’s still there. I can see it from the steps.',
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
    'The Hearth',
    'The Gatehouse',
    [
      ['Wick', 'Easy. You went down on the nursery stairs. Can you stand?'],
      ['You', 'I think so. Where is everyone?'],
      ['Wick', 'Up at the Hearth. The outside gate’s locked, so they’re staying by the fire.'],
      ['You', 'How do we open it?'],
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
    'The old coat',
    'The Empty Barracks',
    [
      ['You', 'Whose coat was that?'],
      ['Wick', 'The old lamplighter’s. The nursery used their record when it made you.'],
      ['You', 'I don’t remember any of this.'],
      ['Wick', 'You wouldn’t. The record could make another Ember. It couldn’t give you their memories.'],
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
      ['Wick', 'Down to the Keeper, Mara. We need him to open the outside gate.'],
      ['The Star Warden', 'I let two people down these stairs last week. Neither came back.'],
      ['You', 'People are still waiting at the Hearth. We have to try.'],
      ['The Star Warden', 'I’m barring the door. Go back upstairs.'],
    ],
  ],
  gardenArrival: [
    'The flooded nursery',
    'The Overgrown Walk',
    [
      ['You', 'Did the water get all the way up here?'],
      ['Wick', 'Right up to that dark line on the wall. Watch for roots under the water.'],
    ],
  ],
  gardenChoice: [
    'The dry shelf',
    'The Still Courtyard',
    [
      ['You', 'These seedlings are still alive.'],
      ['Wick', 'Let’s leave them up here. It’s the only shelf that stayed dry.'],
    ],
  ],
  nurseryTalk: [
    'The nursery frames',
    'The Nursery',
    [
      ['You', 'Were all seven of us made here?'],
      ['Wick', 'Yes. Each Ember had a plate that let the Keeper call them back to a frame.'],
      ['You', 'Where’s my plate?'],
      ['Wick', 'I took it off. I needed someone who could reach the Keeper without him calling them back.'],
    ],
  ],
  matriarchBefore: [
    'The nursery',
    'The Root Chamber',
    [
      ['The Hollow Matriarch', 'Seven, come here. Let me see your plate.'],
      ['You', 'Wick took it off. I need to get to the pumps.'],
      ['The Hollow Matriarch', 'Then I can’t call you back if you get hurt. I’m closing the stair.'],
      ['Wick', 'Seven, back up. The roots are moving.'],
    ],
  ],
  reservoirArrival: [
    'The flooded walkway',
    'The Spillway',
    [
      ['Wick', 'Take the upper walk. The water’s already torn part of the lower one loose.'],
    ],
  ],
  bellkeeperBefore: [
    'The closed sluice',
    'The Bell Cistern',
    [
      ['The Bellkeeper', 'Don’t touch that wheel. There’s too much water behind the gate.'],
      ['You', 'Is there another way to the Foundry?'],
      ['The Bellkeeper', 'The service stair by the bell, but I’ve shut it for now.'],
      ['You', 'We need to get through.'],
      ['The Bellkeeper', 'I’m not opening it. Go back the way you came.'],
    ],
  ],
  foundryArrival: [
    'The cooling line',
    'The Cold Forge',
    [
      ['You', 'I can hear water in that pipe.'],
      ['Wick', 'That’s the cooling line. Follow it to the furnace.'],
    ],
  ],
  colossusBefore: [
    'The furnace platform',
    'The Furnace Crown',
    [
      ['The Ember Colossus', 'Stay clear of the furnace. The cooling line’s failed.'],
      ['You', 'We heard water coming through the other pipe. Can you try that one?'],
      ['The Ember Colossus', 'I can’t reach its valve from here. Get back before the floor gives way.'],
      ['Wick', 'Move. It’s coming this way.'],
    ],
  ],
  obsArrival: [
    'The observation shaft',
    'The Fallen Orrery',
    [
      ['You', 'Is that daylight?'],
      ['Wick', 'Yes. The observatory looks out over the road. We might be able to see how much of it is left.'],
    ],
  ],
  astronomerBefore: [
    'The road',
    'The Shattered Dome',
    [
      ['The Glass Astronomer', 'Careful where you step. That glass is barely holding.'],
      ['You', 'Can I look through the small scope?'],
      ['The Glass Astronomer', 'It’s still pointed at the bend. You can look from there.'],
      ['You', 'The road’s still there. I can see the far wall.'],
      ['The Glass Astronomer', 'You can’t tell if it’ll hold from here. I’m closing the shutters.'],
    ],
  ],
  archiveArrival: [
    'The intake shelves',
    'The Intake Desk',
    [
      ['You', 'Every page here has the same date.'],
      ['Wick', 'That’s the day the wall came down. Look for anything written after it.'],
    ],
  ],
  scribeBefore: [
    'The records',
    'The Last Margin',
    [
      ['The Pale Scribe', 'Leave that drawer shut. Those records tell the Heart where to send an Ember back.'],
      ['You', 'I need to know where the other six went.'],
      ['The Pale Scribe', 'They never left the Heart. The Keeper ordered me to lock their files.'],
      ['You', 'I need the wiring plan, too. Can the Hearth stay on if we shut off the return bell?'],
      ['The Pale Scribe', 'They’re on separate lines. Leave the Hearth line alone. Now let go of the drawer.'],
    ],
  ],
  courtArrival: [
    'The paired locks',
    'The Servants’ Door',
    [
      ['You', 'Why are there two keyholes on the same door?'],
      ['Wick', 'The Regents made it so neither of them could open it alone.'],
    ],
  ],
  regentsBefore: [
    'The evacuation locks',
    'The Audience Chamber',
    [
      ['The Second Regent', 'You saw the road from the observatory?'],
      ['You', 'As far as the bend. I thought we could send someone out to check it.'],
      ['The Second Regent', 'I’d go. We can take a rope.'],
      ['The First Regent', 'Last time we sent people out, the wall came down on them. The stairs stay shut.'],
    ],
  ],
  choirArrival: [
    'The return bells',
    'The Low Refrain',
    [
      ['You', 'Who’s ringing those bells?'],
      ['Wick', 'The Keeper. That’s how he calls the Embers back. The big bell’s the one we need to stop.'],
    ],
  ],
  seraphBefore: [
    'The bell junction',
    'The Open Belfry',
    [
      ['The Void Seraph', 'Leave the bell alone. It’s how I bring them home.'],
      ['You', 'The six are stuck in their frames. Ringing it won’t get them out.'],
      ['The Void Seraph', 'Then how are you going to bring them back?'],
      ['You', 'I’ll open the frames and take them up myself. We can leave the Hearth’s power on.'],
      ['The Void Seraph', 'I’m not turning off the bell. It’s the only way back I know.'],
    ],
  ],
  citadelArrival: [
    'The inward defenses',
    'The Inward Wall',
    [
      ['You', 'Why do the cannons face the stairs?'],
      ['Wick', 'People tried to leave after the collapse. The Keeper turned the guns on them.'],
    ],
  ],
  tyrantBefore: [
    'The checkpoint',
    'The Siege Hall',
    [
      ['The Obsidian Tyrant', 'Put your return plate on the reader.'],
      ['You', 'I don’t have one. I need to see the Keeper.'],
      ['The Obsidian Tyrant', 'Then you’ll wait here for an officer.'],
      ['Wick', 'Get out of the way. It’s moving.'],
    ],
  ],
  heartArrival: [
    'The copied rooms',
    'The Borrowed Gate',
    [
      ['You', 'That looks just like our gate.'],
      ['Wick', 'It’s a copy. Look at the stairs. Ours are worn down the middle.'],
    ],
  ],
  keeperBefore: [
    'The gate controls',
    'The Heart of the Star',
    [
      ['Wick', 'We came for the six Embers. Are they still in their frames?'],
      ['The First Keeper', 'Yes. I shut the frames down when they kept asking me to open the gate.'],
      ['You', 'I saw the road. It’s still there as far as the bend. We could go that far and check.'],
      ['The First Keeper', 'I watched that wall come down. I’m not sending anyone else out there.'],
      ['Wick', 'The lever under the cover opens the gate. The Hearth has its own line.'],
      ['The First Keeper', 'I won’t let you open it.'],
    ],
  ],
};

function installDescentDialogueCopy() {
  for (const [id, [title, where, lines]] of Object.entries(DESCENT_DIALOGUE_COPY))
    HOLLOW_SCENES[id] = { title, where, lines };
}
