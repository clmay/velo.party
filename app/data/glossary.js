/* velo.party mock data — the jargon the UI uses; also shown as tooltips.
   Classic script: registers on window.VeloSeed so it works from file:// and inlines when bundled.
   Assembled into window.VeloData by lib/api.js. */
(window.VeloSeed = window.VeloSeed || {}).glossary = [
  { term:"No-drop", def:"The group waits at every regroup. Nobody gets left behind on a road they don't know." },
  { term:"Pace", def:"How hard the group actually rides, 1–5. Three or below is conversational." },
  { term:"Terrain", def:"How much climbing, 1–5. Scores every climb by its height and steepness, then adds them up: back-to-back climbs count in full, spread-out ones count less." },
  { term:"Surface", def:"What's under the tyres, 1–5. Four or above means loose or technical." },
  { term:"Dawn patrol", def:"A ride that starts at or before sunrise and finishes before work." },
  { term:"Hike-a-bike", def:"A section too steep or rough to ride, where everyone walks and carries." },
  { term:"Coffee outside", def:"Riding somewhere scenic to brew or buy coffee, then riding home." },
  { term:"Coffeeneuring", def:"A ride whose whole purpose is visiting coffee shops by bike." },
  { term:"Out & back", def:"A route that rides to a turnaround point and returns the same way." },
  { term:"Loop", def:"A route that starts and finishes in the same place without repeating itself." },
  { term:"Point to point", def:"A route that finishes somewhere other than the start. Plan your way home." },
  { term:"Road", def:"Paved streets and roads, shared with cars." },
  { term:"Bike path", def:"A paved path closed to cars. You'll share it with walkers and runners." },
  { term:"Gravel", def:"Unpaved but maintained road: packed dirt and small stones, wide enough for a car." },
  { term:"Easy trail", def:"Smooth dirt trail or wide singletrack with few roots or rocks. Most bikes with wider tires can handle it." },
  { term:"Rough trail", def:"Singletrack with roots, rocks, drops or loose sections. Expect to pick lines, and maybe walk a bit." },
  { term:"Any bike", def:"Paved or smooth the whole way. Road bike, city bike, e-bike, whatever you've got." },
  { term:"Wider tires", def:"Some gravel or easy trail. Tires 35mm or wider (a gravel, cyclocross, hybrid or mountain bike) make it comfortable." },
  { term:"Mountain bike", def:"Rough trail. You'll want a mountain bike: wide, knobby tires and ideally suspension." },
  { term:"Singletrack", def:"Trail only one bike wide. Riders follow in single file." },
  { term:"Tempo", def:"A sustained, brisk effort. Talking becomes difficult but not impossible." },
  { term:"Regroup", def:"A planned stop where the group waits until everyone is back together." },
  { term:"Crew", def:"A self-organising group of riders who host rides under a shared name." },
  { term:"Alley cat", def:"An informal city race between checkpoints, usually not actually raced." }
];
