var e=`# Soldiers: credits

- **"Heavy Nazi Soldier"** by DJMaesen (https://sketchfab.com/bumstrum), CC-BY 4.0, https://sketchfab.com/3d-models/heavy-nazi-soldier-a099cd8bd1a54c34ab2bbb16c2fd1e96. Body mesh and its texture detail. Modified: helmet, holster and pistol removed (the model carries no insignia), fingers posed into a grip, decimated to three LODs, retextured, reskinned to our own 24-bone skeleton. In \`public/models/soldier.glb\`, \`soldier_a.jpg\`, \`soldier_b.jpg\`, \`soldier_c.jpg\`.
- **Universal Animation Library (Standard)** by Quaternius, CC0, https://opengameart.org/content/universal-animation-library. Pose clips (idle, kneel, aim, falling, fixing), retargeted and baked into \`soldier.glb\`; Death01 as one of the falls.
- **CMU Graphics Lab Motion Capture Database** by Carnegie Mellon University, free for research and commercial use, http://mocap.cs.cmu.edu (BVH conversion by una-dinosauria, cmu-mocap on GitHub). "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." Files 16_22, 35_18, 127_06: walk, jog, run, crouched run; 111_33, 127_25, 127_27, 128_10, 90_16, 90_18, 104_13, 140_01, 16_05, 113_08: throw, vault, jump, dive and falls (cut, joined, some turned or slowed). Every clip with its source: \`assets-src/chars/mocap/SOURCES.txt\`.
- **Microsoft Rocketbox Avatar Library** by Microsoft, MIT, (c) 2020, https://github.com/microsoft/Microsoft-Rocketbox. m_run_fast_01: run and sprint; f_walk_injured, m_idle_look_around_01/03, m_idle_roll_head_01, m_crouch_idle: limp, idles, kneeling.
- **100STYLE dataset** by Ian Mason and Sebastian Starke and Taku Komura (2022), CC-BY 4.0, https://zenodo.org/records/8127870. BentKnees_FR, Rushed_FW: crouched walk and run. Swat_FW/FR/SR/ID: walking and sidestepping with the gun up, standing with it, flinches. Cut to one cycle or pose, retargeted; the flinch itself is computed.
- **Open Motion Project** by ACCAD at The Ohio State University, CC-BY 3.0, https://accad.osu.edu/research/motion-lab/system-data. Male 1 and Male 2: walking backwards, quick retreat, duck, cross, crouch to lie. Cut, mirrored where needed, retargeted.
- Weapons, helmets, packs, armour, parachute, gore pieces and material tiles: made for this game by \`tools/build_soldier.py\`.

Rebuild: \`blender -b --factory-startup -P tools/build_soldier.py -- <path to the Universal Animation Library .glb>\`

## High-detail soldiers (high and ultra)

### Coalition soldier (bodyA, helmA, helmA2, helmA3, headA, headA2, packA, packA2)

Every source was changed: refitted to our skeleton, parts removed, all flags, patches, name tapes and lettering taken out, texture coordinates repacked, all cloth dyed anew with our own camouflage, detail levels rebuilt.

| Used for | Title | Author | Licence | Source |
|---|---|---|---|---|
| headA, headA2: faces and skin; bodyA: shape and folds of the uniform; helmA2: covered helmet, chin strap, night vision; helmA: chin strap; helmA3: field cap | Microsoft Rocketbox avatar library, Military_Male_01 to Military_Male_04 | Microsoft Corporation | MIT | https://github.com/microsoft/Microsoft-Rocketbox |
| bodyA: plate carrier | Combat Vest | csheffield | CC BY 4.0 | https://sketchfab.com/3d-models/ce92c014efd140deb6e918b3c59bf539 |
| bodyA: pouches | Mercenary men | Patyot.Suttipreecha (SomeDude) | CC BY 4.0 | https://sketchfab.com/3d-models/aec56a3ab9f241668f0dfbdd9898e398 |
| bodyA: boots | Military boots | D.art (DailyArt) | CC BY-NC 4.0 | https://sketchfab.com/3d-models/3e2dc40ef268419092f6c3044dc6443f |
| bodyA: pistol in the holster | 9mm Pistol | Urpo | CC BY 4.0 | https://sketchfab.com/3d-models/30222f9a59104426ba526a6b20cd7532 |
| helmA: covered high-cut helmet | Military Helmet | iptestcs | CC BY-NC 4.0 | https://sketchfab.com/3d-models/d660ba7bab304bb996c636bc9a345e2c |
| helmA, helmA3: headset; helmA: goggles | PBR Tactical Helmet | Simon Coenen (simoncoenen) | CC BY 4.0 | https://sketchfab.com/3d-models/ad5de2de22af429cbcaf2a96e3520b80 |
| packA: assault pack; packA2: bag behind the radio | Military Bag | kolopolo | CC BY 4.0 | https://sketchfab.com/3d-models/67ea6da8af1341cba1322027bc47feaa |
| packA2: radio and handset | Military Radio - Yes , another one :D | Dan Hardo (hzgamestudio) | CC BY 4.0 | https://sketchfab.com/3d-models/e52d4aa9a9c44a10b8bc06e708f84285 |

Own work, made for this project: the camouflage pattern, all colours, dirt and wear; belt, holster and thigh strap, boot shafts inside the trousers, turned-in hems, armband; goggle lens and strap, headset band; pack straps, whip antenna, handset cable, all blue army panels.

**Not for commercial use:** the boots and the helmet of helmA are CC BY-NC. If the game is ever sold, these two must be replaced.

Licences: CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · CC BY-NC 4.0 https://creativecommons.org/licenses/by-nc/4.0/ · MIT: Copyright (c) Microsoft Corporation; the licence text is in the repository linked above and has to ship with the game.

### Iron Guard soldier (bodyB, helmB, helmB2, helmB3, headB, headB2, packB, packB2)

Every source was changed: refitted to our skeleton, parts removed, all marks and lettering left out, texture coordinates repacked, all colours painted anew, detail levels rebuilt.

| Used for | Title | Author | Licence | Source |
|---|---|---|---|---|
| bodyB: jacket and trousers (shape and folds) | demo set of tactical light armor | DEYMAR (deymar) | CC BY 4.0 | https://sketchfab.com/3d-models/5999a2d0e5c14de5b74fa139329d36f3 |
| bodyB: boots (relief baked onto our own shape) | Boot For Ray II | ChamberSu1996 (chambersu1996) | CC BY 4.0 | https://sketchfab.com/3d-models/854ed56525674290b5e5b46d08a976d3 |
| named by ChamberSu1996 as the base of the boot's fabric shaders | Weavr - Procedural Textile Shader | Simon Thommes | CC BY | named in the description of "Boot For Ray II" (link above) |
| headB: gas mask, hose and canister | Old Gas Mask | Michał Wiśniewski (Poly Haven) | CC0 | https://polyhaven.com/a/old_gas_mask |
| headB2: balaclava, eyes and skin; headB: neck of the hood; helmB2: goggles | Microsoft Rocketbox avatar library, Police_Male_02 | Microsoft Corporation | MIT | https://github.com/microsoft/Microsoft-Rocketbox |

Own work, modelled for this project: steel helmet with comb, brow plate, bolts and chin strap; the hood; padded vest, collar, shoulder and knee plates, coat skirts, front flap, armband, belt, leather harness and pouches, boot soles; field pack with rolled blanket; radio set with handset and whip antenna. All colours, dirt and wear.

Licences: CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · CC0 https://creativecommons.org/publicdomain/zero/1.0/ · MIT: Copyright (c) Microsoft Corporation; the licence text is in the repository linked above and has to ship with the game.

### Hands and special classes of the high-detail soldiers

The Sketchfab sources below are under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), the Poly Haven source under CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Every one was changed: only some pieces taken, posed and scaled to our skeleton, reshaped, parts removed or added, texture coordinates repacked, marks and lettering removed, materials repainted, detail levels rebuilt.

| File here | Title | Author | Licence | Source |
|---|---|---|---|---|
| handRgripA, handLguardA, handLvertA, handLopenA, handRopenA (Coalition gloves; sheet \`hands\`, left half; the cuff strap is own work) | Gloves for fps game | bobeer | CC BY 4.0 | https://sketchfab.com/3d-models/3b321da343714e9597e3e86af8a0a7a6 |
| handRgripB, handLguardB, handLvertB, handLopenB, handRopenB (Iron Guard gloves; sheet \`hands\`, right half) | FP Arms | DJMaesen (bumstrum) | CC BY 4.0 | https://sketchfab.com/3d-models/8416c380544949bb9b224278819cbe6b |
| bodyJ (heavy trooper: uniform and boots under the armour) | Soldat | DJMaesen (bumstrum) | CC BY 4.0 | https://sketchfab.com/3d-models/ed0164a66261424b98e370a763cff4b3 |
| helmJ (heavy trooper: helmet shell and visor) | Combat helmet K6-3 | shamanoff | CC BY 4.0 | https://sketchfab.com/3d-models/94701874d8b949718708b018c8d4f61d |
| helmJ (heavy trooper: face plate) | Ballistic Mask | D3 (dentro) | CC BY 4.0 | https://sketchfab.com/3d-models/4c366eeadae14a47a4388d51832afbb9 |
| bodyF, headF (flamethrower man: protective suit, mask, filter) | antiradiation suit - ozk | sanyaork | CC BY 4.0 | https://sketchfab.com/3d-models/2e815542505d48d8be91e9f7dbebfd0a |
| packF (flamethrower man: tanks and frame) | Flamethrower | Charlie Tinley (Tnkii) | CC BY 4.0 | https://sketchfab.com/3d-models/1795a3b46ec24d39a0089b5338de894d |
| packE (engineer: fuel can on the tool pack) | Metal Jerrycan Green | Ulan Cabanilla | CC0 1.0 | https://polyhaven.com/a/metal_jerrycan_green |
| capeS (sniper cape), vestE, packR, packJ, the rest of packE, armour plates and collar of bodyJ, apron, shoulder cape, hose and harness of the flamethrower man | own design, modelled for this project | — | own work | — |

Tools: meshoptimizer (MIT, Arseny Kapoulkine, https://github.com/zeux/meshoptimizer) for the detail levels.

### Weapons of the high-detail soldiers

All sources below are from Sketchfab under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Every one was changed: rescaled, parts moved, removed or added, texture coordinates repacked, brand marks and lettering removed, all materials repainted, detail levels rebuilt.

| File here | Title | Author | Licence | Source |
|---|---|---|---|---|
| rifleA (red dot also on smgA) | SLR AR-15 | AlexFinsher | CC BY 4.0 | https://sketchfab.com/3d-models/429b6ef8516b46dca8992e78c4bf7a55 |
| rifleB (front grip and magazine ribs are own work) | AK-12 | rwroclav | CC BY 4.0 | https://sketchfab.com/3d-models/f78ad7ae10ad4335b3ad81be3ec15bb0 |
| smgA | MP7 | Siedh | CC BY 4.0 | https://sketchfab.com/3d-models/d64bdb37ae224897917f6ad65a35a562 |
| smgB | Saiga-9mm | rwroclav | CC BY 4.0 | https://sketchfab.com/3d-models/3d031dfeb2ad45beb19e89977225a631 |
| lmgA (belt, ammo pouch and hand rest are own work) | M240B Machine gun | unleasharun | CC BY 4.0 | https://sketchfab.com/3d-models/3d0d13cb1c694164b78b279e1d6da0e3 |
| lmgB (hand rest is own work) | PKP_pecheneg | chipmunkman | CC BY 4.0 | https://sketchfab.com/3d-models/ee7b308b1a7d45479776aa1ca57faf0f |
| sniperA (base under the scope is own work) | Sniper rifle GameReady Free | pashtetuser | CC BY 4.0 | https://sketchfab.com/3d-models/e520b234140049e7890db0b6c29d3925 |
| sniperB | SV-98M Sniper rifle | AlexFinsher | CC BY 4.0 | https://sketchfab.com/3d-models/bf79b7f1d4304123823bb345848de80f |
| rocketB | RPG-7 | Tactical_Gamer (Tactical_Beard) | CC BY 4.0 | https://sketchfab.com/3d-models/01c0fa7bb9e0439cac27264b3119a3fd |
| minigun (rear grip frame is own work) | M134 handheld (Minigun) | Alexander_Borisevich (boriseviav) | CC BY 4.0 | https://sketchfab.com/3d-models/8f008c3e18934707a834cde8c72364f5 |
| grenadeA | M67 Fragmentation Grenade | FJH | CC BY 4.0 | https://sketchfab.com/3d-models/26eda181849f4d188f69105302fd7b65 |
| grenadeB | Grenade RGD-5/РГД-5 | chyzhykov.roman (chijikoff.roma) | CC BY 4.0 | https://sketchfab.com/3d-models/f0fc11f5ca53489a92caaa875e572ad8 |
| rocketA, flamer | own design, modelled for this project | — | own work | — |

Tools: meshoptimizer (MIT, Arseny Kapoulkine, https://github.com/zeux/meshoptimizer) for the nearest detail level.

### Wound pieces (public/chars/gore.*)

Shapes and textures are generated by \`tools/soldier_gore_hd.py\` (own work, no photo textures, nothing downloaded for it), except:

| Part | Source | Author | Licence | URL | Changes |
|---|---|---|---|---|---|
| Bone and teeth (vault, face, both jaws) of the pieces \`skull\` and \`skull2\` | "Human Skull" | Sergey Egelsky (egelsky) | CC-BY 4.0 | https://sketchfab.com/3d-models/b0251e48e906418ebae34b7f811ca065 | Broken open in two ways, jaw moved, cut down from 36,000 to about 800 triangles, new texture; brain, eyes, tongue, muscle and skin added (own work). Author's note: free to use in projects, not to be sold as a single model. |

The source file was already in the project (\`assets-src/chars/gear/gore_human-skull_b0251e/\`).

## Mutants of the outbreak (public/assets/mutant)
Own work: runner, bloater and grown tree are sculpted by tools/mutants.py (Python + Blender) and wear cut and torn parts of the soldiers listed above (public/chars/hd). No new downloads.
`;export{e as default};