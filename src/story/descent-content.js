const DESCENT_CHAPTERS = [
  {
    id: 'gate',
    from: 1,
    to: 5,
    title: 'The Hollow Gate',
    mainFloor: 2,
    npc: 'wick',
  },
  {
    id: 'garden',
    from: 6,
    to: 10,
    title: 'The Rootbound Gardens',
    mainFloor: 7,
    npc: 'nell',
    intro: [
      [
        'Nell',
        'Stay on the stones. I pulled my beans out this morning and nearly went in after them.',
      ],
      ['You', 'Are you coming back upstairs?'],
      [
        'Nell',
        'Once I find a dry place for the trays. If you see the Matriarch, tell her the nursery still needs water. Just less of it.',
      ],
    ],
  },
  {
    id: 'reservoir',
    from: 11,
    to: 15,
    title: 'The Drowned Reservoir',
    mainFloor: 12,
    npc: 'oren',
    intro: [
      ['Oren', 'Oren. I look after the pumps. You can come closer, just stay off the belt.'],
      ['You', 'Can you send water to the Foundry?'],
      [
        'Oren',
        'The pump can do it. Bellkeeper shut the line when the lower walk washed out. Ask him where the water can still go.',
      ],
    ],
  },
  {
    id: 'foundry',
    from: 16,
    to: 20,
    title: 'The Ember Foundry',
    mainFloor: 17,
    npc: 'oren',
    intro: [
      [
        'Oren',
        'See the white paint on that crack? I marked it before I changed the pipe. This morning the old pipe was back.',
      ],
      ['You', 'Could the Heart be putting it back?'],
      [
        'Oren',
        'It did the same to a door I fixed upstairs. I’ve put the water through a spare line this time.',
      ],
    ],
  },
  {
    id: 'observatory',
    from: 21,
    to: 25,
    title: 'The Shattered Observatory',
    mainFloor: 22,
    npc: 'wick',
    intro: [
      [
        'Wick',
        'The Astronomer used to swing the little lens down when I asked. We could see who was coming up the road.',
      ],
      ['You', 'When was the last time you asked?'],
      ['Wick', 'The day we saw the wall go. I’d like to look again.'],
    ],
  },
  {
    id: 'archive',
    from: 26,
    to: 30,
    title: 'The Buried Archive',
    mainFloor: 27,
    npc: 'oren',
    intro: [
      [
        'Oren',
        'I followed the kitchen feed this far. There’s a thin cable tied to it that goes up to the bells.',
      ],
      ['You', 'Can we cut that one?'],
      [
        'Oren',
        'Let me see the diagram first. I’ll watch the kitchen lamp from the belfry when we cut it.',
      ],
    ],
  },
  {
    id: 'court',
    from: 31,
    to: 35,
    title: 'The Silent Court',
    mainFloor: 32,
    npc: 'wick',
    intro: [
      [
        'Wick',
        'Take the plate to the Regents. They’ll want to see it from the same angle you did.',
      ],
      ['You', 'Can either of them open the way through?'],
      ['Wick', 'Each has a key. They put two locks on every door after the collapse.'],
    ],
  },
  {
    id: 'choir',
    from: 36,
    to: 40,
    title: 'The Choir Spire',
    mainFloor: 37,
    npc: 'oren',
    intro: [
      [
        'Oren',
        'I can see the kitchen lamp from here. It’ll stay on if the cable we cut is the thin one.',
      ],
      ['You', 'What if the Seraph won’t let us near it?'],
      [
        'Oren',
        'Tell her I’ll watch the lamp. If it goes out, I can get power back before the bells stop swinging.',
      ],
    ],
  },
  {
    id: 'citadel',
    from: 41,
    to: 45,
    title: 'The Black Citadel',
    mainFloor: 42,
    npc: 'oren',
    intro: [
      [
        'Oren',
        'I’m trying to raise the service shutter. Once it’s up, the people behind us can use this stair.',
      ],
      ['You', 'Does that bypass the siege hall?'],
      ['Oren', 'For them, yes. The controls for the gate are still down there.'],
    ],
  },
  {
    id: 'heart',
    from: 46,
    to: 50,
    title: 'The Heart of the Star',
    mainFloor: 47,
    npc: 'wick',
    intro: [
      ['Wick', 'Six frames. I used to count those lights on my way past the nursery.'],
      ['You', 'The empty socket on the end is for me, isn’t it?'],
      [
        'Wick',
        'Yes. Six leads run to the Keeper’s controls. Your lead is the only one he can’t touch.',
      ],
    ],
  },
];

const DESCENT_ENDING_LINES = [
  {
    title: 'The release',
    speaker: 'The First Keeper',
    text: 'Hold it there. You’ll feel it catch. That’s the outside gate coming off the latch.',
  },
  {
    title: 'The supply',
    speaker: 'Oren',
    text: 'Two lamps steady up here. You’ve got power to bring the frames back.',
  },
  {
    title: 'The maintenance frames',
    speaker: 'Wick',
    text: 'The first one’s sitting up. Get your feet under you, love. I’ll wait.',
  },
  {
    title: 'The way upstairs',
    speaker: 'Oren',
    text: 'The lift’s coming down. Send up anyone who can’t make the stairs.',
  },
  {
    title: 'The Hearth',
    speaker: 'Nell',
    text: 'Come all the way onto the landing. Pass a blanket back if you’ve got two.',
  },
  {
    title: 'The doorway',
    speaker: 'The Star Warden',
    text: 'I made it to the bend. You can see the roofs from here. Mind the step at the gate.',
  },
  {
    title: 'Outside',
    speaker: 'Wick',
    text: 'I think Nell can get a whole row of beans along that wall.',
  },
  {
    title: 'The first morning',
    speaker: 'You',
    text: 'Let’s wait for her here. There’s a warm spot in the sun.',
  },
];

const DESCENT_DIALOGUE_COPY = {
  arrival: [
    'The Hearth',
    'The Gatehouse',
    [
      ['Wick', 'Can you stand? You went out halfway up the nursery stairs.'],
      ['You', 'I can. Where’s everyone else?'],
      ['Wick', 'Nell brought them into the kitchen. They’ve got the stove going.'],
      ['You', 'I want to get them outside.'],
      [
        'Wick',
        'Then we need the Keeper. He’s got the release for the outer gate. I know a way to the garden stairs.',
      ],
    ],
  ],
  walks: [
    'The way down',
    'The Lantern Walks',
    [
      [
        'Wick',
        'Hear that under the floor? That cable goes back to the Hearth. The kitchen’s still got power.',
      ],
      ['You', 'Where do we go from here?'],
      [
        'Wick',
        'Look for a portal like the one we just used. Once you’ve seen it, it’ll show up gold on your map.',
      ],
    ],
  ],
  barracks: [
    'The old coat',
    'The Empty Barracks',
    [
      ['You', 'There’s a pocket inside the sleeve.'],
      [
        'Wick',
        'That’s where the lamplighter kept the gate key. The nursery made you from their record.',
      ],
      ['You', 'Is that how you knew me?'],
      ['Wick', 'I saw you reach for the rail. You missed the first time. They never did.'],
    ],
  ],
  firstDeath: [
    'Back at the Hearth',
    'The Gatehouse',
    [
      ['Wick', 'Stay there a second. I brought you back to the Hearth.'],
      ['You', 'Can I go down again?'],
      ['Wick', 'When you’re steady. There’s something I ought to show you first.'],
    ],
  ],
  firstSigil: [
    'A permanent sigil',
    'The Skill Tree',
    [
      ['You', 'Does it stay if I come back like that again?'],
      ['Wick', 'Yes. You only have to buy a sigil once.'],
    ],
  ],
  wardenBefore: [
    'The barred stair',
    'The Last Watch',
    [
      ['The Star Warden', 'Stop there. Show me who’s behind you.'],
      ['Wick', 'It’s just us, Mara. We need the garden stair.'],
      ['The Star Warden', 'I opened it for the last pair. Their beds upstairs are still made.'],
      [
        'You',
        'The people in the kitchen are waiting for the gate to open. How long do you want them to wait?',
      ],
      ['The Star Warden', 'Till I know the one I let through can come back. On your feet, then.'],
    ],
  ],
  wardenAfter: [
    'The garden stair',
    'The Last Watch',
    [
      ['The Star Warden', 'All right. I’ll lift the bar.'],
      ['You', 'Will you tell the people upstairs I got through?'],
      [
        'The Star Warden',
        'I will. Keep right on the garden stairs. You put weight on the left rail and it’ll go.',
      ],
    ],
  ],
  gardenArrival: [
    'The wet beds',
    'The Overgrown Walk',
    [
      ['You', 'There’s seed stuck to the wall above the landing.'],
      ['Wick', 'The nursery flooded that high. Look for the tops of the stones when you cross.'],
    ],
  ],
  gardenChoice: [
    'The dry shelf',
    'The Still Courtyard',
    [
      ['You', 'The writing on these pots is still dry.'],
      ['Wick', 'Nell moved them up before the water got here. Leave the tray where it is.'],
    ],
  ],
  nurseryTalk: [
    'The nursery frames',
    'The Nursery',
    [
      ['You', 'The beds have numbers. Where’s seven?'],
      [
        'Wick',
        'Last one on the right. Six Embers were made before you. The bell could pull any of them back to their beds.',
      ],
      ['You', 'Why hasn’t it pulled me back?'],
      ['Wick', 'I took your return plate off. I needed one of you to get all the way down.'],
    ],
  ],
  matriarchBefore: [
    'The nursery',
    'The Root Chamber',
    [
      ['The Hollow Matriarch', 'Seven. Come over here where I can see what Wick did to you.'],
      ['You', 'I’m all right. I need the stair to the pumps.'],
      [
        'The Hollow Matriarch',
        'You don’t have a plate. If you fall down there, I can’t call you back.',
      ],
      ['Wick', 'She’s closing the stair. Step out of the roots.'],
    ],
  ],
  matriarchAfter: [
    'The nursery drains',
    'The Root Chamber',
    [
      ['The Hollow Matriarch', 'Did the water get up to the beds?'],
      ['You', 'They’re dry. We can ask the Bellkeeper to lower the water when we cross.'],
      ['The Hollow Matriarch', 'Leave enough for the roots. The pump stair is clear.'],
    ],
  ],
  reservoirArrival: [
    'The flooded walkway',
    'The Spillway',
    [
      ['Wick', 'Take the upper walk. A piece of the lower one’s still hanging off the pipe.'],
      ['You', 'I can see it moving when the water hits.'],
    ],
  ],
  bellkeeperBefore: [
    'The closed sluice',
    'The Bell Cistern',
    [
      ['The Bellkeeper', 'Get back from the wheel. Feel it shaking? That’s the load on the gate.'],
      ['You', 'The Foundry’s dry. Is there another way to send water down?'],
      [
        'The Bellkeeper',
        'I’ve got a man working under that pipe. If you touch the wheel, I’ll put you in the water myself.',
      ],
    ],
  ],
  bellkeeperAfter: [
    'The bypass',
    'The Bell Cistern',
    [
      [
        'The Bellkeeper',
        'See the little lever beside the bell? That feeds the Foundry without touching the lower walk.',
      ],
      ['You', 'Why keep it shut?'],
      [
        'The Bellkeeper',
        'I didn’t know anyone was left down there. I’ll open it from this side. You take the stairs.',
      ],
    ],
  ],
  foundryArrival: [
    'The cooling line',
    'The Cold Forge',
    [
      ['You', 'Water’s coming through now. I can hear it in the pipe.'],
      ['Wick', 'Good. Stay off the handrail. The paint’s still soft.'],
    ],
  ],
  colossusBefore: [
    'The furnace platform',
    'The Furnace Crown',
    [
      ['The Ember Colossus', 'Coolant detected at intake. No pressure at furnace.'],
      ['You', 'You have water now. Check the other line.'],
      [
        'The Ember Colossus',
        'The backup line is outside the inspection area. Stand behind the yellow rail.',
      ],
      ['You', 'The rail melted. Look down.'],
      ['The Ember Colossus', 'Evacuation in progress. Keep clear of the operator.'],
    ],
  ],
  colossusAfter: [
    'The cooling cycle',
    'The Furnace Crown',
    [
      ['The Ember Colossus', 'Pressure confirmed at furnace. Emergency cycle cancelled.'],
      ['You', 'Can we use the stairs?'],
      [
        'The Ember Colossus',
        'Stair gate released. Avoid the lower landing until the steel stops glowing.',
      ],
    ],
  ],
  obsArrival: [
    'The observation shaft',
    'The Fallen Orrery',
    [
      ['You', 'I can see daylight through that slit.'],
      ['Wick', 'It comes out above the road. We need a lens to see past the wall.'],
    ],
  ],
  astronomerBefore: [
    'The secondary shutter',
    'The Shattered Dome',
    [
      [
        'The Glass Astronomer',
        'Wait. I’m holding that glass up with two screws. Mind where you step.',
      ],
      ['You', 'Can you point the little lens toward the road?'],
      [
        'The Glass Astronomer',
        'I took it off that shaft on purpose. I spent a year looking down at the same empty bend. Leave it where it is.',
      ],
    ],
  ],
  astronomerAfter: [
    'The observation plate',
    'The Shattered Dome',
    [
      ['The Glass Astronomer', 'It’s in focus. Lower left, past the crack.'],
      ['You', 'The road’s still there. There’s grass between the stones.'],
      [
        'The Glass Astronomer',
        'Take the plate while the light’s good. Bring me another look when somebody’s walking on it.',
      ],
    ],
  ],
  archiveArrival: [
    'The intake shelves',
    'The Intake Desk',
    [
      ['You', 'These all have the same date. Even the breakfast roster.'],
      [
        'Wick',
        'That’s the morning the road fell in. Look for a ledger somebody’s written in by hand.',
      ],
    ],
  ],
  scribeBefore: [
    'The locked records',
    'The Last Margin',
    [
      [
        'The Pale Scribe',
        'Let go of the drawer. One sheet out of order and the Heart can rebuild somebody in the wrong room.',
      ],
      ['You', 'I only need the cable plan and the six names on the repair crew.'],
      ['The Pale Scribe', 'That list has the Keeper’s seal. I’m under orders to keep it shut.'],
    ],
  ],
  scribeAfter: [
    'The independent line',
    'The Last Margin',
    [
      [
        'The Pale Scribe',
        'I copied the plan. Thick line feeds the Hearth. Thin one calls the Embers back.',
      ],
      ['You', 'And the people on the list?'],
      [
        'The Pale Scribe',
        'All six are still hooked up at the Heart. The Keeper signed every shutdown. Read his name at the bottom.',
      ],
    ],
  ],
  courtArrival: [
    'The paired controls',
    'The Servants’ Door',
    [
      ['You', 'Those two handles both go to the same door.'],
      ['Wick', 'One release on each side. If either Regent lets go, the bolt stays put.'],
    ],
  ],
  regentsBefore: [
    'The evacuation locks',
    'The Audience Chamber',
    [
      ['The Second Regent', 'Is that the bend? I used to take my daughter there.'],
      ['The First Regent', 'A picture won’t hold a person’s weight. Put the plate on the desk.'],
      ['You', 'Then send someone up to check. Let us through so we can open the gate.'],
      ['The Second Regent', 'I’d give it a try if the key were mine alone.'],
      ['The First Regent', 'It isn’t. Both doors shut.'],
    ],
  ],
  regentsAfter: [
    'Both controls',
    'The Audience Chamber',
    [
      ['The First Regent', 'I’ll hold my key down. Can you still turn yours?'],
      ['The Second Regent', 'Yes. I’ll go up and check the bend myself.'],
      ['The First Regent', 'Take Mara. She knows which stones are loose.'],
    ],
  ],
  choirArrival: [
    'The return bells',
    'The Low Refrain',
    [
      ['You', 'All the bells are moving. I don’t see anyone up there.'],
      [
        'Wick',
        'The Keeper is still sending the return signal. Listen for the big one. We need the line that feeds it.',
      ],
    ],
  ],
  seraphBefore: [
    'The bell junction',
    'The Open Belfry',
    [
      [
        'The Void Seraph',
        'I knew which Ember was coming home by their bell. I haven’t heard a return in years.',
      ],
      ['You', 'The six are wired in at the Heart. They can’t answer from there.'],
      ['The Void Seraph', 'Then who will hear them if you cut it?'],
      [
        'You',
        'I’m going to get them. The kitchen has its own line. You can watch the lamp while I cut this one.',
      ],
    ],
  ],
  seraphAfter: [
    'The supply stays on',
    'The Open Belfry',
    [
      ['The Void Seraph', 'The kitchen lamp’s still burning.'],
      ['Wick', 'Leave that cable alone. The return bell is off.'],
      [
        'The Void Seraph',
        'Take the stairs now. I’m holding the rim up and I can feel it slipping.',
      ],
    ],
  ],
  citadelArrival: [
    'The inward defenses',
    'The Inward Wall',
    [
      ['You', 'Why are the weapons pointed at the stairs?'],
      [
        'Wick',
        'People tried to leave after the collapse. The Keeper had the mounts turned around.',
      ],
    ],
  ],
  tyrantBefore: [
    'The containment order',
    'The Siege Hall',
    [
      ['The Obsidian Tyrant', 'Place your return plate flat against the reader.'],
      ['You', 'I don’t have one.'],
      [
        'The Obsidian Tyrant',
        'Departure refused. The escort will hold you at the upper checkpoint until an officer arrives.',
      ],
      ['Wick', 'The escort is the carriage. Back off.'],
    ],
  ],
  tyrantAfter: [
    'The carriage stops',
    'The Siege Hall',
    [
      [
        'The Obsidian Tyrant',
        'Parking brake engaged. Passage will resume when the officer arrives.',
      ],
      ['You', 'I can get under that axle.'],
      ['Wick', 'Go on. I’ll keep an eye on the wheels.'],
    ],
  ],
  heartArrival: [
    'The copied rooms',
    'The Borrowed Gate',
    [
      ['You', 'That looks like our gate. Same chip in the corner.'],
      ['Wick', 'Look at the steps. Ours are worn down the middle. The Heart remembers them new.'],
    ],
  ],
  keeperBefore: [
    'The final control',
    'The Heart of the Star',
    [
      ['The First Keeper', 'Wick, I need the return plate you took. The spare frame’s ready.'],
      ['Wick', 'It’s staying with me. What did you do with the other six?'],
      ['The First Keeper', 'I shut their frames down. They kept asking me to open the gate.'],
      [
        'You',
        'I saw the road through the lens. The bend’s still there. Let someone go out and walk it.',
      ],
      [
        'The First Keeper',
        'I counted twelve on that wall before it came down. I know what it looks like from a window. Away from the release.',
      ],
    ],
  ],
  keeperAfter: [
    'The release cover',
    'The Heart of the Star',
    [
      ['The First Keeper', 'Careful with that cover. The Hearth contact’s underneath.'],
      ['You', 'That line stays on. Show me the one that opens the gate.'],
      ['The First Keeper', 'What if the road gives way again?'],
      ['You', 'Mara can walk to the bend. If she says wait, we wait.'],
      [
        'The First Keeper',
        'All right. Get under the cover. I’ll show you which one is the release.',
      ],
    ],
  ],
};

function installDescentDialogueCopy() {
  for (const [id, [title, where, lines]] of Object.entries(DESCENT_DIALOGUE_COPY))
    HOLLOW_SCENES[id] = { title, where, lines };
}
