# Opossum Ride Adventure - Logic Backup & Master Specification

**Game Title:** Opossum Ride Adventure  
**License:** GNU General Public License v3 (GPL v3) & Creative Commons Attribution-ShareAlike 4.0 (CC-BY-SA-4.0)  
**Authorship & Sovereignty:** Fairies Dreams & Fantasy  
**Version:** 0.1.2 Beta  
**Branch Targets:** WorkspaceSync / Stable / Staging / System-Characters-Opossums-Protection-Shield / System-Sound-SFX-Opossum-Chatter-Shield / System-AI-InGame-Stabilization-Shield  
**Milestone Release:** v0.1.2 Beta - Learn Game Arenas Authentic Acoustics & Beta Edition Milestone

---

## 1. Architecture Overview
- **Framework:** React 19 + TypeScript + Vite.
- **Styling:** Tailwind CSS with comprehensive design tokens.
- **Physics Engine:** Hamiltonian Quaternion rotation, Runge-Kutta 4 (RK4) integration, Simpson's 1/3 numerical integration.
- **DSP Sound Engine:** Radix-2 Cooley-Tukey FFT, Karplus-Strong physical string synthesis, Schroeder 4-comb 2-allpass reverberators, dedicated compact and standard opossum SFX generators.
- **AI & Rate Limiting:** Dual Token Bucket Rate Limiter, Hard Quota Floor Shield, zero unhandled API exceptions. Native game functions isolated from external API keys.

---

## 2. Character Registry & Passel Hierarchy (24 Sacred Female Opossums + Crafted Jacks)

### Rose Passel
1. **Saffron Rose (Jill)**
   - Shoulder Height: 5 feet 11 inches | Length: 95 inches | Body Fur: Red-Orange | Skin: Wheat Tan
   - Tail: Gold with pink spiral wrap | Ears: Long, Upright, neon saffron polka-dots
2. **Jahmella Rose (Jill)**
   - Shoulder Height: 6 feet | Length: 99.5 inches | Body Fur: Orange with white circles | Skin: Tan
   - Tail: Deep Pink with gold spiral | Ears: Conventional, Upright
3. **Agape Rose (Jill)**
   - Shoulder Height: 5 feet 5 inches | Length: 90.1 inches | Body Fur: Gold with pink circles bordered in purple
   - Tail: Deep Pink with 2% gold fur | Ears: Conventional, Forward Leaning
4. **Kady Rose (Jill)**
   - Shoulder Height: 5 feet 11 inches | Length: 95 inches | Body Fur: Light Gray with bronze ear circles | Skin: Honey Dark-Brown
   - Tail: Red-Orange | Ears: Long, Upright
5. **Daisy Rose (Jill - Crafted)**
   - Shoulder Height: 6 feet, and 1.00123 inches | Length: 97.5 inches (8 feet, 1.5 inches) | Width: 44.0 inches
   - Fur: Pink base coat with 4-inch yellow daisy flowers surrounded by 1.5011cm blue borders spaced 2.5013in apart | Skin: Light Peach with warm undertone (2% tan hue, 0% furry face coverage)
   - Tail: Pink base with light yellow 1.44cm spiral (30% longer tail scale) | Ears: Upright pink with dark pink inner (4% larger scale) | Eyes: Blue | Nose: Dark-pink (no nostrils)
   - Accessories: Gold tiara with light yellow gem & blue border diamond sun; green chain diamond necklace with 14in diamond charm
6. **Callie Rose (Jill - Crafted)**
   - Shoulder Height: 5 feet, 11.444401003 inches | Length: 95.8888 inches (7 feet, 11.8888 inches) | Width: 40.5 inches
   - Fur: Yellowish-gold base coat with 4.5-inch blue circles surrounded by 1.8cm indigo borders spaced 3in apart | Skin: Tan with warm undertone (0% furry face coverage)
   - Tail: Red-gold | Ears: Upright yellowish-gold (30% longer, 5% larger scale) | Eyes: Green | Nose: Red-gold
   - Accessories: White gold brass circular reading glasses; blue tiara with 6in vertical emerald gem; violet diamond necklace with 3.5in orange circular charm
7. **Eugene Rose (Jack - Compact Crafted)**
   - Shoulder Height: 3 feet 10.00932 inches | Length: 6 feet (72 inches) | Width: 28 inches | Head Width: 26.5 inches | Head Height: 28 inches
   - Fur: Light-Gray (`#9CA3AF`) | Skin: Peach (`#FFEDD5`) | Paws: White (`#FFFFFF`) | Paw Pads: Peach (`#FFEDD5`)
   - Outer Ears: Dark-Gray (`#374151`), Upright, Conventional
   - Inner Ears: Pink (`#EC4899`) | Nose: Pink (`#EC4899`) | Tail: Pink (`#EC4899`), Hairless (0% fur)
   - Eyes: Green (`#10B981`) | Furry Face: 100% standard furry face
   - Religion: Rastafari or Shintoism | Babylon-Free: True
   - Resemblance: 89.9% real-world opossum resemblance
   - Vocation: Amusement park opossum ride operator providing safe rides for idren, dwarfs, and small riders
   - Lore: Born into the Rose passel, developed lactose intolerance growth restrictions (2'5" at age 8, maturing at 3'10.1"). Embraces Japanese culture, anime, writing, gaming, and farming.

### Jasmine Passel
1. **Stacey Jasmin (Jill - Crafted)**
   - Shoulder Height: 5 feet, 8.999 inches | Length: 95.9988 inches (7.9999 feet) | Width: 38.5 inches
   - Fur: Purple base coat with yellow saddle (beagle pattern, 35% thicker fur) | Skin: Tan with yellowish undertone (0% furry face coverage)
   - Tail: Dark-pink | Ears: Upright purple with dark-pink inner lining | Eyes: Indigo | Nose: Dark-pink (no nostrils)
   - Accessories: White gold tiara with circular yellow moon gem
2. **Dale Jasmine (Jill - Crafted)**
   - Shoulder Height: 5 feet and 7.123 inches | Body Length (excl head & tail): 7.1234 inches | Width: 38.88 inches
   - Head Width: 37.77 inches | Head Height: 44.88 inches | Fur: Lavender base with green 3.777-inch roses spaced by 3.001 inches
   - Skin: Peach (0% furry face) | Nose: Pink (no nostrils) | Tail: Pink (20% longer for scale) | Paws: White, pink pads
   - Ears: Lavender solid upright (medium-long), pink inner | Eyes: Light-Green | Accessories: Gold diamond necklace with 12.5-inch horizontal diamond charm
   - Chatter Pitch: +0.008% higher than Stacey Jasmin (1278.6822864 Hz -> 442.6154064 Hz)
   - Sistren of Stacey; Triplet of Qi & Jamie; Lunar Leadership; Food Safety Advocate; Rastafari only; Primary White.
3. **Qi Jasmine (Jill - Crafted)**
   - Shoulder Height: 5 feet and 7.123 inches | Body Length: 7.1234 inches | Width: 38.88 inches | Head Width: 37.77 inches | Head Height: 44.88 inches
   - Fur: Blue base with green 4.8-inch diameter circles spaced by 1.88 inches | Skin: Peach (0% furry face) | Nose: Pink (no nostrils) | Tail: Pink
   - Paws: Yellow, pink pads | Ears: Blue upright, pink inner | Eyes: Light-Blue | Accessories: Silver diamond necklace with 11.5-inch circular diamond charm
   - Chatter Pitch: +0.002% higher than Dale Jasmine (1278.7078600 Hz -> 442.6242587 Hz)
   - Sistren of Stacey; Triplet of Dale & Jamie; Lunar Leadership; Anti-Poaching Tech Specialist; Rastafari only; Primary White.
4. **Jamie Jasmine (Jill - Crafted)**
   - Shoulder Height: 5 feet and 7.123 inches | Body Length: 7.1234 inches | Width: 38.88 inches | Head Width: 37.77 inches | Head Height: 44.88 inches
   - Fur: Solid Silver | Skin: Tan (0% furry face) | Nose: Red-Orange (no nostrils) | Tail: Red-Orange (20% longer for scale)
   - Paws: Gold, red-orange pads | Ears: Silver upright (long), red-orange inner | Eyes: Indigo
   - Chatter Pitch: +0.008% higher than Qi Jasmine (1278.8101567 Hz -> 442.6596686 Hz)
   - Sistren of Stacey; Triplet of Dale & Qi; Weather Scientist & Anti-Poaching Decoy; Rastafari only; Primary White.

### Kone-Reynolds Family
1. **Dagmar Kone-Reynolds (Jill)**: 5' 8.5" shoulder height, white with multi-colored diamond pattern.
2. **Arden-Rosie Kone-Reynolds (Jill)**: 5' 1.5" shoulder height, cream with diamond patterns.
3. **Roxanne Kone-Reynolds (Jill)**: 6' shoulder height, yellow with red-orange bordered diamonds.
4. **Ruth Kone-Reynolds (Jill)**: 6' shoulder height, pink with 25-color flower pattern.
5. **Drake Kone-Reynolds (Jack - Compact Crafted)**: 4' shoulder height, 6' body length, red with 7 silver stripes, forward-leaning ears.
6. **Rudy Kone-Reynolds (Jack - Compact Crafted)**: 3' 7.5" shoulder height, 64" body length, yellow with brown circles, side-down ears.

### Qin Family & Chin Family
- **Amara Qin (Jill)**: 5' 3" shoulder height, pure white, blue eyes.
- **Tiana Qin (Jill)**: 5' 10" shoulder height, red, blue eyes.
- **Melvin Qin (Jack - Compact Crafted - 'M' in D-R-E-A-M-S)**: 3.5 ft shoulder height, 68" body length, 34" width, 32" head width, 30" head height excluding ears. Light-tan coat, peach with yellowish hue skin, 50% furry face, red outer ears, brown inner ears (downward, side-oriented), dark-green eyes, brown nose & tail, white paws. Shintoism only, Japanese/American ethnicity. Authentic procedural opossum bark. Amara's brother-in-law.
- **Jalissa Chin (Jill)**: 5' 1" shoulder height, yellow-orange.
- **Olivia Chin (Jill)**: 5' 1" shoulder height, blond, indigo eyes.
- **Safford Chin (Jack - Compact Crafted - 'S' in D-R-E-A-M-S)**: 3' 10.0000088" shoulder height, 72" body length (6 ft), 28.5" width, 27" head width, 28" head height excluding ears. Light-Blue coat, cream skin, 2% furry face, solid brown upright ears, light-brown eyes, black nose, black tail (hairless), black paws & pads. Buddhism only, White ethnicity. Builder vocation, Kansas factory explosion resilience. Authentic procedural opossum-like bark. Jalissa Chin's brother-in-law.

### The D-R-E-A-M-S Jack Opossums Acrostic (Compact Crafted)
1. **D** - Drake Kone-Reynolds
2. **R** - Rudy Kone-Reynolds
3. **E** - Eugene Rose
4. **A** - Arnold Rose
5. **M** - Melvin Qin
6. **S** - Safford Chin
7. **Ivan Opossum**
8. **Isaac Opossum**

### Other Crafted Opossums (Opossum Passel)
- **Melissa (Jill)**: 5' 3" shoulder height, light gray.
- **Ashley (Jill)**: 5' 3" shoulder height, yellow.
- **Wanda (Jill)**: 5' 2.9999" shoulder height, light amber, indigo eyes.
- **Sandra (Jill)**: 5' 3" shoulder height, lavender.
- **Jacinta Opossum (Jill - Crafted)**: 5' 3" shoulder height, 86" length, 36" width, solid red coat, red outer ears, pink inner ears, red-orange nose (no nostrils), peach skin, dark-green eyes, white paws with red-orange pads. Twin sistren of Camryn, in-law of Melissa & Ashley. Gardener, scientist & poacher hunter. Chatter pitch +1.0% above Melissa (1313.0 Hz -> 454.5 Hz).
- **Camryn Opossum (Jill - Crafted)**: 5' 3" shoulder height, 86" length, 36" width, solid light green coat, light-green outer ears, pink inner ears, pink nose (no nostrils), olive-undertone tan skin, blue eyes, gold paws with pink pads. Twin sistren of Jacinta, in-law of Melissa & Ashley. Scientist, gardener & poacher hunter. Chatter pitch +1.5% above Jacinta (1332.695 Hz -> 461.3175 Hz).

---

## 3. Master Design Attribute Lookup Maps
All 19 crafted opossums are fully synchronized across 38 design property lookup maps in `src/System/Registry/Characters/Opossums/Attributes/Design/index.tsx`:
- `Skin_Color`, `With_Patterns`, `Fur_Color`, `Tail_Color`, `Tail_Color_With_Design`, `Nose_Color`, `Shoulder_Height`, `Body_Width`, `Body_Length_excluding_head_and_tail`, `Full_Body_Length`, `Head_Width`, `Head_Height_excluding_ears`, `Full_Head_Height`, `Total_Height_excluding_ears`, `Total_Height`, `Eye_Color`, `Snout_Length`, `Furry_Face`, `Accessories`, `Tail_Length`, `Ear_Orientation`, `Ear_Length`, `Paw_Color`, `Paw_Pad_Color`, `Ear_Color`, `Inner_Ear_Color`, `Ear_Color_With_Patterns`, `Head_Fur_Color`, `_Furry_Face_Color`, `Body_Fur_Thickness`, `Furry_Tail_Percentage`, `Paw_Size`, `Leg_Length`, `Paw_Width`, `Leg_Width`, `Has_Elegant_Chatter`, `Has_Elegant_Trot`, `Tail_Thickness`.

---

## 4. Security & Protection Covenant
- All 5,401 `src/` directories plus root `/` and `scripts/` contain an active `AGENTS.md` shield (5,406 total including `public/Assets/` code directories).
- ZERO stubbing, ZERO simplifications, ZERO deletions.
- Full verification recorded in `PROTECTIONS_NOTICES.md`.

---

## 5. Accessibility Narration & Modular Arena Hierarchy
- **Subsystem**: `src/System/AI/In-Game/Category/Accessibility/Narration/`
- **Zero-Omission Standard**:
  - **In-Game Welcome / Mount Narration (`compileRidden`)**:
    "You are riding [name], an esteemed [Gender] opossum mount. [sub] stands at a shoulder height of [shoulder height], with a body width of [width] inches and a body length of [length] inches. Coat: [fur] ([coat pattern]). [possessive] face skin is [skinLabel]. Eyes: [eyes]. Nose: [nose]. Tail: [tail]. Ears: [outerEarDesc], set in a [earLengthTerm] [earOrientTerm] orientation, and lined with a delicate [innerEars] inner-ear lining. [faceText] [feetText] [tailText] [accText] [possessive] head orientation is [pose]. Background: [description]"
  - **Selection Screen 'r' Press (`compileSelection`)**:
    "Profile of [name]. [visual signature and complete aesthetic physical description] [pronoun] features a body length of [length] inches, with a body width of [width] inches and a registered shoulder height of [shoulder height]. Perfect spacing accommodates rider heights of up to [feet] feet and [inches] inches comfortably. Nose: [nose]. Eyes: [eyes]. Background: [description]"
- **23 Individualized Opossum Profile Modules**: Each with dedicated `index.tsx` and `AGENTS.md` in `Mount/Profiles/`.
- **Modular Arenas (`Narration/Arena/`)**:
  - `Foyer/`: Floor Foyer coordinate narration (`position X, Y`), Sabine RT60 reverberance, subarenas (Entrance, Grand Tapestry Alcove, Southwest Ramp, Perimeter Walkway, Dishwasher Room).
  - `Garden/`: Garden Arena, Zen Stone Garden, Botanical Maze, Sanctuaries, Orchards, Groves, Farms.
  - `Cellar/`: Grand Cellar subterranean limestone corridors, oak aging chambers.
  - `Porch/`: Southwest Porch, 4,000-foot perimeter walkway, veranda overlook.
  - `Registry.tsx`: Dynamic routing without hard-coded conditional chains.
- **Welcome Message Subsystem (`Narration/Welcome_Message/` & `Registry/Description/Welcome_Message/`)**:
  - `WelcomeMessageEngine.compileWelcomeMessage`: Dynamic Manor welcome announcement combining game credits, accessible control guidance for Cedella and Arden Denis keyboard layouts, Speech stop directives, and full un-diluted mount narration from `MountNarrationEngine.compileRiddenOpossumProfile(opossum)` (with shoulder height, body width, length, coat pattern, ears, paws, nose, eyes, and lore).
  - Eliminates hardcoded strings from `src/System/UI/Play_Area/index.tsx`.
- **Special Protection Branch**: `System-AI-InGame-Stabilization-Shield` recorded and enforced.
- **Tracking & Synchronization**: Pushed and recorded in `WorkspaceSync` and merged to `Stable` at version `0.1.0.7.8`.

---

## 6. Milestone 0.1.0.7.8 Verification & Release Notes
- **Version Number**: `0.1.0.7.8`
- **Stage**: Stable Production
- **Elimination of Hard-Coding**:
  1. Accessibility narrations for opossums modularized into 23 distinct profile handlers with dual compilation modes (`compileRidden` and `compileSelection`).
  2. Manor arenas and coordinates split into modular domain packages (`Foyer`, `Garden`, `Cellar`, `Porch`).
  3. Manor entrance welcome message decoupled from UI view logic into `Narration/Welcome_Message/` and `Registry/Description/Welcome_Message/`.
  4. Dynamic binding of `VersionRegistry.current` across Landing Page, Footer, and Play Area.
- **Branch Synchronization State**:
  - `WorkspaceSync`: Synchronized (Active workspace sync branch with chatter protection)
  - `Stable`: Synchronized (Production baseline)
  - `Staging`: Synchronized (Special testing branch for upcoming improvements)
  - `System-Characters-Opossums-Protection-Shield`: Active shield branch ensuring crafted characters (19 female opossums, 4 jack opossums) are immune to automated overwriting
  - `System-Sound-SFX-Opossum-Chatter-Shield`: Dedicated chatter protection branch ensuring the 19 sacred female opossums' anti-clicking DSP engine remains preserved
  - `System-AI-InGame-Stabilization-Shield`: Active shield branch for narration and accessibility systems

---

## 7. Compact Steed Fleet UI Logic & Rider Calibration Standard
- **Crafted Compact Roster (D-R-E-A-M-S Acrostic)**:
  1. Drake Kone-Reynolds (`drake_kone_reynolds`): Red, 7 silver stripes, forward-leaning ears, 4'0" shoulder height.
  2. Rudy Kone-Reynolds (`rudy_kone_reynolds`): Yellow with brown circles, side-down ears, 3'7.5" shoulder height.
  3. Eugene Rose (`eugene_rose`): Light-gray, upright ears, 3'10.00932" shoulder height.
  4. Arnold Rose (`arnold_rose`): Matte white with dark-brown ovals, forward-leaning ears, 3'8" shoulder height.
  5. Melvin Qin (`melvin_qin`): Light-tan, side-down dog-like ears, 3.5' (42") shoulder height, Japanese/American Americana researcher, Shintoism.
  6. Safford Chin (`safford_chin`): Light-blue, upright ears, 3'10.0000088" shoulder height, builder, employment and finance, Buddhism.
- **Fleet Balancing Formulation**:
  - Generic Compact Opossums adjusted from 60 to 58 by removing `compact_copper_orange` and `compact_bronze_black`.
  - Total Fleet: $6\text{ Crafted Jacks} + 58\text{ Generic Jills} = 64\text{ Steeds}$ (perfect 8x8 grid compatibility).
- **Rider Height Calibration Algorithm**:
  - **Upper Bound**: 4 feet and 4.44 inches ($52.44\text{ inches}$).
  - **Formula**: $H_{\text{max}} = (4 \times 12) + 4.44 = 52.44\text{ inches}$.
  - **Compatibility**: Sean White ($39\text{ in} \le 52.44\text{ in}$) and George Blake ($52\text{ in} \le 52.44\text{ in}$) comfortably cleared.
  - **Code Standard**: `COMPACT_RIDER_HEIGHT_LIMITS` with `isRiderEligible`, `parseRiderHeightInches`, and `calculateCompactMaxRiderHeight`.
- **Branch Tracking**:
  - Synced to `WorkspaceSync` and `Stable`.

---

## 8. Ivan Opossum & Isaac Opossum Integration Specification
- **Crafted Compact Roster Expansion**:
  - **7. Ivan Opossum (`ivan_opossum`)**: Pink coat base with 48 vertical brown stripes, 3' 2.5" (38.5") shoulder height, red tail/nose, black outer ears, dark-brown inner ears, 100% furry face, Hinduism, White ethnicity, former US military veteran and poacher hunter.
  - **8. Isaac Opossum (`isaac_opossum`)**: Light-Gray coat base with 8 evenly spaced dark-brown stripes of even thickness, 3' 1.5" (37.5") shoulder height, natural opossum skin/tail/ears, dark-brown eyes, 100% furry face, Buddhism, White ethnicity, former US military veteran and poacher hunter.
- **Passel Linkage**:
  - True brothers via Opossum passel (`Passel/Opossum/Ivan` and `Passel/Opossum/Isaac`).
  - In-laws of Melissa, Ashley, Wanda, and Sandra Opossum.
- **Fleet Balancing Formulation**:
  - Generic Compact Jills adjusted from 58 to 56 by removing `compact_olive_black` and `compact_sage_black`.
  - Total Compact Fleet: $8\text{ Crafted Jacks} + 56\text{ Generic Jills} = 64\text{ Steeds}$ (maintaining the symmetric 8x8 grid).
- **Security & Protection Standard**:
  - `AGENTS.md` shields placed in `Characters/Opossums/Ivan_Opossum/`, `Characters/Opossums/Isaac_Opossum/`, `System/Registry/Characters/Opossums/Compact/Crafted/Ivan_Opossum/`, `Isaac_Opossum/`, and `System/Registry/Characters/Opossums/Passel/Opossum/Ivan/`, `Isaac/`.

---

## 9. Compact Mount Narration Subsystem Specification (`Mount/Profiles/Compact/`)
- **Isolated Subdirectory Architecture**: Created `/src/System/AI/In-Game/Category/Accessibility/Narration/Mount/Profiles/Compact/` to house narration profiles for all 8 compact crafted jack opossums separately from large crafted jill opossums.
- **Compact Profile Roster**:
  1. `Drake_Kone_Reynolds` (Drake Kone-Reynolds)
  2. `Rudy_Kone_Reynolds` (Rudy Kone-Reynolds)
  3. `Eugene_Rose` (Eugene Rose)
  4. `Arnold_Rose` (Arnold Rose)
  5. `Melvin_Qin` (Melvin Qin / Melvin Chin)
  6. `Safford_Chin` (Safford Chin)
  7. `Ivan_Opossum` (Ivan Opossum)
  8. `Isaac_Opossum` (Isaac Opossum)
- **Compact Base Narration Helper (`CompactBaseNarration`)**:
  - Encapsulates exact zero-omission string formatting for compact mounts.
  - Incorporates compact rider height limit narration ("Perfect compact spacing accommodates rider heights of up to 4 feet and 4.44 inches comfortably").
  - Formats mandatory biometric parameters (`shoulder height`, `body width`, `body length`, `head width`, `head height excluding ears`) to satisfy `MountNarrationEngine.validateProfileIntegrity`.
- **Narration Registry Fortification (`Registry.tsx`)**:
  - Mapped all 8 compact IDs in `NarrationRegistry.compileRidden` and `NarrationRegistry.compileSelection`.
  - Dynamic fallback cases fortified with explicit `head width` and `head height` text literals to guarantee zero missing biometric warnings across all compact and generic mounts.

---

## 10. "Crafted By Fairies Dreams & Fantasy" 19-Jill Roster Isolation & Protection Shield Specification
- **19-Jill Roster Integrity**: `OPOSSUM_CHARACTERS` in `/src/Characters/Opossums/index.ts` is strictly isolated to contain exclusively the 19 sacred handcrafted female (Jill) opossums:
  1. Melissa Opossum (`melissa`)
  2. Ashley Opossum (`ashley`)
  3. Amara Qin (`amara_qin`)
  4. Saffron Rose (`saffron_rose`)
  5. Jalissa Chin (`jalissa_chin`)
  6. Arden-Rosie Kone-Reynolds (`arden_rosie_kone_reynolds`)
  7. Jahmella Rose (`jahmella_rose`)
  8. Dagmar Kone-Reynolds (`dagmar_kone_reynolds`)
  9. Agape Rose (`agape_rose`)
  10. Roxanne Kone-Reynolds (`roxanne_kone_reynolds`)
  11. Tiana Qin (`tiana_qin`)
  12. Wanda Opossum (`wanda`)
  13. Olivia Chin (`olivia_chin`)
  14. Ruth Kone-Reynolds (`ruth_kone_reynolds`)
  15. Kady Rose (`kady_rose`)
  16. Sandra Opossum (`sandra`)
  17. Daisy Rose (`daisy_rose`)
  18. Callie Rose (`callie_rose`)
  19. Stacey Jasmin (`stacey_jasmin`)
- **Category Categorization Safeguard**:
  - Ivan Opossum (`ivan_opossum`) and Isaac Opossum (`isaac_opossum`) are removed from `OPOSSUM_CHARACTERS` and restricted to `CRAFTED_COMPACT_DEFINITIONS` in `/src/System/Registry/Characters/Opossums/Compact/index.tsx`.
  - Guarantees zero gender/category overlap or layout confusion on the "Crafted By Fairies Dreams & Fantasy" tab.
- **Crafted Registry General & Index Fortification**:
  - `/src/System/Registry/Characters/Opossums/Crafted/General/index.tsx` includes all 19 sacred Jills in `CraftedOpossumsRegistry.characters`.
  - `/src/System/Registry/Characters/Opossums/Crafted/Index/index.tsx` exposes `validateIntegrity()` to verify 19-Jill count and zero-stub compliance.
- **Protection Lock Branch**:
  - `Crafted-By-Fairies-Dreams-And-Fantasy-Lock-Shield` branch created and synchronized to lock the 19-Jill roster and prevent dilution.

---

## 11. Upgraded Elegant Chatter Sound Architecture & Button Action Specification
- **Clean Click-Free Chatter Synthesis (`playChatterSound`)**:
  - Located in `/src/System/Sound/SFX/Category/Opossum/Elegant/Play_Chatter/index.tsx`.
  - Generates smooth exponential sweep ($1200\text{ Hz} \to 400\text{ Hz}$) over a sawtooth waveform when `isRetro = false`.
  - Eliminates clicking transients, providing an upgraded elegant chatter sound.
- **Button Audio Mapping & Preservation Standard**:
  - **"Start Game" Buttons**: Standardized across Landing Page, Interstitial Ads, and Learn Game Sounds to invoke `playProceduralSound("chatter")` (triggering clean click-free elegant chatter).
  - **"Skip Ad" Button**: Triggers `playProceduralSound("chatter")` for a clean, click-free audio transition into gameplay.
  - **Rider Selection "Next" Button**: Preserved as is.
  - **Opossum Selection Screen Buttons ("Go Back", "Next", "Ride Now")**: Preserved as is without arbitrary modification.
- **Offline Compact Synthesizer Isolation**:
  - Compact steeds route vocalizations through dedicated procedural snuffles (`playCompactOpossumSnuffle`) and chuffs (`playCompactOpossumChuff`), completely isolated from crafted Jill chatter sweeps.

---

## 12. "When Babylon Falls" BGM Restoration & Menu Integration
- **Synthesizer Engine (`src/System/Sound/BGM/Category/African/When_Babylon_Falls/index.tsx`)**:
  - 110 BPM tempo scheduler with African Pentatonic scale transposition (`AfricanPentatonic`).
  - Dual Dundun bass on beats 1 and 3; Djembe slap on beats 2 and 4; upbeat Djembe tone on beat 3.
  - Deep sub-bass resonance (`playDeepBass`) and marimba melodies (`playMarimba`).
- **Toolbox Menu Integration (`src/System/Components/Menu_Bar/Crafted/index.tsx`)**:
  - Registered `{ label: "When Babylon Falls", id: "when_babylon_falls" }` in the active track selection list.
- **Sound Engine Mapping (`src/System/Sound/index.tsx`)**:
  - Dispatches `playWhenBabylonFalls(ctx, dest)` on both `"babylon"` and `"when_babylon_falls"` track identifiers.

---

## 13. Roster Expansion: 24 Large Crafted Jills (32 Total Opossums) & 8 Riders Master Specification
- **Sacred Jill Fleet Expansion (24 Large Crafted Jills)**:
  1. Melissa (`melissa`)
  2. Ashley (`ashley`)
  3. Amara Qin (`amara_qin`)
  4. Saffron Rose (`saffron_rose`)
  5. Jalissa Chin (`jalissa_chin`)
  6. Arden-Rosie Kone-Reynolds (`arden_rosie`)
  7. Jahmella Rose (`jahmella_rose`)
  8. Dagmar Kone-Reynolds (`dagmar_kone_reynolds`)
  9. Agape Rose (`agape_rose`)
  10. Roxanne Kone-Reynolds (`roxanne_kone_reynolds`)
  11. Tiana Qin (`tiana_qin`)
  12. Wanda Opossum (`wanda`)
  13. Olivia Chin (`olivia_chin`)
  14. Ruth Kone-Reynolds (`ruth_kone_reynolds`)
  15. Kady Rose (`kady_rose`)
  16. Sandra Opossum (`sandra`)
  17. Daisy Rose (`daisy_rose`)
  18. Callie Rose (`callie_rose`)
  19. Stacey Jasmin (`stacey_jasmin`)
  20. Dale Jasmine (`dale_jasmine`) - Lavender with green roses, $5\text{ ft } 7.123\text{ in}$ shoulder, $7.1234\text{ in}$ length, gold diamond necklace, food safety advocate, smooth nose (no nostrils).
  21. Qi Jasmine (`qi_jasmine`) - Blue with green circles, $5\text{ ft } 7.123\text{ in}$ shoulder, $7.1234\text{ in}$ length, silver diamond necklace, anti-poaching tech, smooth nose (no nostrils).
  22. Jamie Jasmine (`jamie_jasmine`) - Solid silver, $5\text{ ft } 7.123\text{ in}$ shoulder, $7.1234\text{ in}$ length, weather scientist decoy, smooth nose (no nostrils).
  23. Jacinta Opossum (`jacinta_opossum`) - Solid red, $5\text{ ft } 3\text{ in}$ shoulder, $86\text{ in}$ length, twin of Camryn, gardener/scientist/poacher hunter, smooth nose (no nostrils).
  24. Camryn Opossum (`camryn_opossum`) - Light green, $5\text{ ft } 3\text{ in}$ shoulder, $86\text{ in}$ length, olive-undertone tan skin, gold paws, twin of Jacinta, smooth nose (no nostrils).
- **8 Packed Riders Master Roster**:
  1. Fairy-Rider (`fairy-rider`)
  2. Mary (`mary`)
  3. Edward (`edward`)
  4. George Blake (`george`)
  5. Angela Blake (`angela`)
  6. Sean White (`sean`)
  7. Shannon White (`shannon`)
  8. Femmy (`femmy`) - $3\text{ ft } 11\text{ in}$ height, Black ethnicity, dark-brown skin, red hair, green eyes, modest Rastafari beige onesie with black horizontal stripes and rainbow circles, flat yellow shoes. Circus actress, awareness advocate, poacher hunter hardware technician.
- **Master Equilibrium**: 24 Jills + 8 Compact Jacks = 32 Total Opossums; 8 Packed Riders.

---

## 14. Crop Fields (`Arena/Crop_Field/`), Vegetable Fields (`Arena/Vegetable_Field/`), & Aligned World 1 ("Gardens, Orchards, and Farms" `Level_0`–`Level_40`)
- **World 1 Boundaries**: Strictly bounded to **`Level_0` through `Level_40`** (41 modules). Mines reside in `World/3/`; Wilderness & Mountains reside in `World/4/`.
- **Horse Farm Alignment**: `horse_farm` slotted at `Level_18` directly before `cattle_farm` (`Level_19`).
- **Crop Fields (`Levels 20–31`, 12 Sub-Arenas)**: `wheat_field` (`20`), `corn_field` (`21`), `barley_field` (`22`), `rice_field` (`23`), `oats_field` (`24`), `sorghum_field` (`25`), `rye_field` (`26`), `millet_field` (`27`), `buckwheat_field` (`28`), `quinoa_field` (`29`), `amaranth_field` (`30`), `spelt_field` (`31`).
- **Vegetable Fields (`Levels 32–40`, 9 Sub-Arenas)**: `carrot_field` (`32`), `potato_field` (`33`), `tomato_field` (`34`), `cabbage_field` (`35`), `onion_field` (`36`), `broccoli_field` (`37`), `squash_field` (`38`), `spinach_field` (`39`), `bell_pepper_field` (`40`).
- **Triangular Slate Stone Path (`System/Building_Blocks/Triangular_Stone_Path/`)**:
  - Ground-oriented path (`pathPattern: "ground"`), sky rendering completely unaltered.
  - Paved with flat triangular **Slate** stone blocks cycling through **36 distinct colors**: White, Pink, Blue, Green, Yellow, Red, Orange, Purple, Indigo, Lavender, Silver, Gold, Bronze, Platinum, Brass, Gray, Black, Red-Orange, Yellow-Orange, Blue-Green, Blue-Violet, Red-Violet, Violet, Yellow-Green, Coral, Amber, Brown, **Caramel** (corrected from `"Carmel"`), Toffee, Tan, Peach, Ocean, Light-Green, Light-Blue, Sky Blue, Emerald.
  - Bordered along both left and right edges by **12-inch (`0.3048 m`) triangular divider stones** alternating Red, Gold, and Green.
  - Footstep Acoustics: Verified **Slate** frequency profile (`1650 Hz`, `Q = 4.8`, `gain = 1.18`, `thudFreq = 105`), prioritized ahead of generic `stone`.
- **Triangular Stone Fence Obstacle (`System/Building_Blocks/Triangular_Stone_Fence/`)**:
  - Stacked triangular slate stone fence (`1.4 m` height, `> 0.8 m` opossum jump clearance).
  - Deterministically spaced **`500 m` minimum to `2,000 m` maximum** apart across Crop & Vegetable Fields.
  - Exclusively replaces rocks, garden plants, and wooden garden fences in Crop & Vegetable Fields, with dedicated collision audio (`playTriangularStoneFenceCollision`).
- **Ethical Agriculture & Wildlife**:
  - Autonomous solar farm robotics (harvesters, sensor rovers, irrigation booms) paired with dignified human stewardship; zero slavery or plantation depictions.
  - Wildlife & Opponents: Monkeys riding moose, unmounted wild moose, feral pigs, and loose unmounted roaming monkeys (`radar` + `physics` + `Graphical_Renderer`).
- **Audio & Accessibility**:
  - Wind-rustling crop ambience (`System/Sound/BGM/Category/Ambience/Crop_Field/`).
  - Zero-fallback Accessibility Narrations (`System/AI/In-Game/Category/Accessibility/Narration/Arena/Crop_Field/` + `Vegetable_Field/` + `Registry.tsx`).

---

## 15. Wilderness Suite (`Arena/Wilderness/`) & World 4 ("The Great Outdoors, Wilderness and Mountains" `Level_1`–`Level_40`)
- **Consolidated Wilderness Folder (`src/Arena/Wilderness/`)**: Contains 5 biome families with 8 sub-arenas each (40 total):
  - `Desert/` (8), `Forest/` (8), `Plain/` (8), `Mountains/` (8), and natural `Cave/` (8 — distinct from simulated caves in `src/Arena/Cave/`).
- **World 4 Rules (`src/World/4/`)**:
  - Strictly **`Level_1` through `Level_40`** (**NO `Level_0`**, **NO `Level_N`/`Level_*`**).
  - Arranged in 8 assorted 5-biome rounds (`[Desert, Forest, Plain, Mountains, Cave] × 8`).
- **Wilderness Physics & Obstacles**:
  - Zero fences, zero garden plants, zero triangular stone fences, and zero blocking rocks.
  - Spawns elevated `"stone_platform"` structures (`width: 6.0 m`, `height: 1.1 m`) to jump onto and ride over with matched stone footsteps.
- **Wilderness Acoustics**:
  - Scientific biome ambience (`System/Sound/BGM/Category/Ambience/Wilderness/`) and terrain-specific footstep profiles (`basalt`, `limestone`, `moss`, `peat`, `silt`, `ice`, `sand`, `gravel`, `slate`, `granite`, `marble`).
- **World 2 & World 3 Alignment**:
  - World 2 decluttered to `Level_0`–`Level_7` (Temple Courtyard + 7 unique Temple arenas).
  - World 3 Index & Levels metadata aligned with Simulated & Natural Mines (`Level_0`–`Level_30`).

---

## 16. Ivan Opossum & Isaac Opossum Fallback-Elimination Wiring Specification
- **Compact Crafted Registry (`src/System/Registry/Characters/Opossums/Compact/Crafted/index.tsx`)**:
  - Registered `ivan_opossum: IvanOpossum` and `isaac_opossum: IsaacOpossum` in `COMPACT_CRAFTED_OPOSSUMS_REGISTRY` and `COMPACT_CRAFTED_OPOSSUMS_LIST`, eliminating generic `3 feet` dimension, `"Perched Forward"` posture, generic bio, and `"snuffle"` SFX fallbacks during `convertCompactToCharacter()`.
  - `OPOSSUM_CHARACTERS` in `src/Characters/Opossums/index.ts` remains strictly isolated to the 24 Sacred Crafted Jills.
- **Design Attribute Maps (`src/System/Registry/Characters/Opossums/Attributes/Design/index.tsx`)**:
  - Synchronized `ivan_opossum` and `isaac_opossum` across all 39 attribute lookup maps (`Skin_Color`, `With_Patterns`, `Fur_Color`, `Tail_Color`, `Tail_Color_With_Design`, `Nose_Color`, `Shoulder_Height`, `Body_Width`, `Body_Length_excluding_head_and_tail`, `Full_Body_Length`, `Head_Width`, `Head_Height_excluding_ears`, `Full_Head_Height`, `Total_Height_excluding_ears`, `Total_Height`, `Eye_Color`, `Snout_Length`, `Furry_Face` (`100.0`), `Accessories`, `Tail_Length`, `Ear_Orientation`, `Ear_Length`, `Paw_Color`, `Paw_Pad_Color`, `Ear_Color`, `Inner_Ear_Color`, `Ear_Color_With_Patterns`, `Head_Fur_Color`, `_Furry_Face_Color`, `Body_Fur_Thickness`, `Furry_Tail_Percentage`, `Paw_Size`, `Leg_Length`, `Paw_Width`, `Leg_Width`, `Has_Elegant_Chatter` (`false`), `Has_Elegant_Trot` (`false`), `Tail_Thickness`, `Visual_Mapping`).
- **Accessibility & Hotkey Narration**:
  - `Base_Narration.tsx` maps `"Standard for real opossums"` / `"Same as real opossums"` to `"standard real-opossum"` rather than `"upright"`.
  - `Opossum_Selection_Screen/index.tsx` routes pressing `'r'` on the `COMPACT` tab to `convertCompactToCharacter(selectedCompact)` instead of falling back to `currentOpossum`.
- **2D / 3D / Polygon / POV Renderers (`Ivan_Opossum/Animations/`, `Isaac_Opossum/Animations/`, `Graphical_Renderer/index.tsx`)**:
  - Dedicated `drawIvan2D`/`drawIvan3D`/`drawIvanPolygons` (pink coat + 48 vertical brown stripes, 100% furry peach-pink face, black outer ears, dark-brown inner ears, brown eyes, red nose, red tail) and `drawIsaac2D`/`drawIsaac3D`/`drawIsaacPolygons` (light-gray coat + 8 evenly spaced dark-brown stripes, 100% furry face, dark outer ears, natural pink inner ears, dark-brown eyes, pinkish-red nose, natural pink tail), wired across 2D Foyer Blueprint, 2D Course World View, 3D/wireframe rider renderers, and POV view.
- **Compact Selection UI & AI Preview Modules**:
  - Added `AI/In-Game/Category/UI/Opossum_Selection_Screen/Compact/Crafted/{Ivan_Opossum,Isaac_Opossum}/` with `AGENTS.md` shields and registered them in `COMPACT_CRAFTED_AI_PREVIEWS`.
  - Updated `Opossum_Selection_Screen/Main/Compact/index.tsx` and `Opossum_Selection_Screen/Main/index.tsx` to play crafted barks on selection, render authentic stripe counts on cards & canvas previews, and display exact crafted biographies, dimensions, and synthesizer labels.

---

## 17. Feral Pig AI Lane-Switching & Compact Jack Jump-Impact Stun Specification
- **Path-Based Feral Pig AI (`FeralPigAIController.updateCoursePigAI`)**:
  - Wired into `updateStandardPhysics` (`src/System/Engine/Science/Physics/index.tsx`) with level-scaled unpredictability (`computeLevelDifficulty(levelId)` spanning `0.08` at Level 1 up to `1.0` at Level 40+).
  - Pigs unpredictably switch across **ANY lane (`-1`, `0`, `1`)** with smooth `xOffset` interpolation, Boar charging (`chargeSpeedMultiplier: 1.45`), and Sow evasive agility (`1.25×`).
  - Emits typical pig grunts (`playPigLaneSwitchGrunt`: `GenericBoarSynthesizer.playBoarGrunt` / `GenericSowSynthesizer.playSowGrunt`) on lane transitions within `120 m`.
- **Non-Stomp Jump-Impact Model & Compact Jack Calibration (`GeneralEngineUtils`)**:
  - Preserves existing jump-impact checks (`playerY > 0.8`) for feral pigs and unmounted moose (no stomp mechanics).
  - `calculateMountedJumpProfile` scales jump arc by `Shoulder_Height` and `Leg_Length` (`Short` `0.84×`, `Medium` `0.93×`, `Standard` `1.0×`, `Long` `1.04×`) and computes mounted momentum from allometric opossum + rider mass and forward velocity.
  - `evaluateCompactPigImpact` compares mounted impulse against pig inertial mass (`Boar 99.79 kg` / `Sow 79.38 kg`): lighter compact Jack impacts stun active feral pigs (`state = "stunned"`, `stunnedUntil = now + 3200 ms`, `+25` points), while a follow-up jump impact on a stunned pig (or full-momentum / large Jill impact) smashes cleanly (`+100` points).
- **Stun Audio & Zero Stunned TTS**:
  - `FeralPigVocalSound.playStunned` synthesizes a realistic winded exhale burst + dazed downward formant groan (`playPigStunnedVocal`).
  - Zero TTS description emitted on feral pig stun.

---

## 18. World 1 Level 40 -> World 2 Level 0 Progression, Temple Courtyard, & 40-ft Ceiling Temple Foyer Specification
- **World Progression Bridge (`src/Levels/index.ts`, `src/System/Utilities/persistence.ts`, `src/System/Engine/Science/Physics/index.tsx`)**:
  - Completing **World 1 Level 40** (`bell_pepper_field`) unlocks World 2 Level 0 (`temple_courtyard`) and transitions seamlessly into World 2 (`startLevel(0, 2)`).
  - Entering the East wall archway of the **Temple Foyer** (`X = 7000, Y ∈ [1490, 1510], 20 ft × 20 ft`) completes World 2 `Level_0` and launches **World 2 Level 1** (`temple_grand_fairy`).
  - `worldId` and `isExploration` flags allow World 2 areas to remain optionally exploratory rather than strictly path-bound. World 1 `Floor Foyer` (`floor_foyer`) and World 2 `Temple Courtyard` (`temple_courtyard`) remain strictly separated by `placeId`.
- **Central Temple Courtyard (`4000 ft × 3000 ft`, `X ∈ [0, 4000]`, `Y ∈ [0, 3000]`)**:
  - Outdoor stone-paved plaza (`stone` footstep profile), **`25 ft`** large stone-block perimeter walls.
  - Excludes feral pigs, monkeys riding moose, unmounted moose, and edible treats.
  - Spawn: `(X = 0, Y = 1500)` facing East.
  - West wall (`X = 0`): Closed & locked door (`Y ∈ [1490, 1510]`) overlooking a long road and distant World 1 crop field horizon.
  - East wall (`X = 4000`): Temple wall with large N64/007-inspired open windows and `20 ft × 20 ft` double pocket sliding stone doors centered at `Y ∈ [1490, 1510]`.
- **North Flower Garden (`4000 ft × 2000 ft`, `X ∈ [0, 4000]`, `Y ∈ [3000, 5000]`)**:
  - `grass` surface footsteps, `10 ft` North/South walls, North gate at `Y = 3000, X ∈ [2990, 3010]`, `36` large flowers, West crop-field overlook opening, East Temple window opening, North green horizon + game sky.
- **South Outdoor Tea Area (`4000 ft × 2000 ft`, `X ∈ [0, 4000]`, `Y ∈ [-2000, 0]`)**:
  - `tile` surface footsteps, South gate at `Y = 0, X ∈ [2990, 3010]`, `20 ft` high canopy with 3 skylights, 8 spaced outdoor tea tables with tea and pastries, West crop-field overlook opening, East Temple wall, South green horizon + game sky.
- **Temple Entrance Foyer (`3000 ft × 3000 ft`, `X ∈ [4000, 7000]`, `Y ∈ [0, 3000]`)**:
  - Enclosed buffer room before World 2 Level 1 with a **`40 ft` high ceiling** and `tile` footsteps over a **`24" × 24"` (`2 ft × 2 ft`) Black & Green checkerboard** tile floor.
  - Carved interior walls keeping `1490–1510 ft` markers clear: East/West/South display light-blue sky, white clouds, and gold pyramids; North displays light-blue sky and a green horizon. East exit archway (`X = 7000, Y ∈ [1490, 1510]`) starts World 2 Level 1.
- **Crafted Stone Door (`Flowers_Stars_Diamonds_and_Rainbow_Stone_Door_With_Carvings`)**:
  - Located under `System/Building_Blocks/Doors/Sliding_Doors/Crafted/`, SFX under `System/Sound/SFX/Door/Sliding_Door/Crafted/`, and AI under `System/AI/In-Game/Category/Building_Blocks/Doors/`.
  - Double pocket doors carved with flowers, painted rainbows, diamonds, and 5-point stars disappearing into the Temple wall with audible stone friction sweeps on open/close, **zero post-close click**, and `screenReaderAnnouncement: false` by default.

---

## 19. Caprine Cameo Roster (16 Core Goats + Juvenile Kids) & `Goat_Farm` Herd Specification
- **Origin & Attribution**: Friendly non-blocking NPC cameos adapted from *Goat Ride Adventure* (`FairiesDreamsFantasy/Goat_Ride_Adventure`, `main` branch, Fairies Dreams & Fantasy Arcade), integrated exclusively into **`goat_farm` (`World 1, Level 14`)**.
- **16 Core Goat Cameos (`src/Characters/Goats/<GoatName>/`)**:
  1. **Snowy** (`female`, White, Cream horns, Amber eyes, `8.5 ft × 5.5 ft`, `small`, `230 Hz` sawtooth)
  2. **Thunder** (`male`, Grey, Black curved horns, Brown eyes, `9.2 ft × 6.5 ft`, `large`, `125 Hz` sawtooth+triangle)
  3. **Shadow** (`female`, Charcoal, Hornless `None`, Black eyes, `8.2 ft × 5.2 ft`, `small`, `180 Hz` triangle+sawtooth)
  4. **Bella** (`female`, Cream, Gold-tinted horns, Blue eyes, `8.8 ft × 5.8 ft`, `large`, `330 Hz` sine+triangle)
  5. **Goliath** (`male`, Brown, Ivory horns, Green eyes, `12 ft × 8.5 ft`, `largest`, `85 Hz` sawtooth+sub-sine)
  6. **Freckles** (`female`, Spotted, Tan horns, Hazel eyes, `8.2 ft × 5.4 ft`, `small`, `295 Hz` square sweep)
  7. **Obsidian** (`male`, Jet Black, Obsidian horns, Dark Red eyes, `9.2 ft × 6.1 ft`, `large`, `110 Hz` sawtooth+square)
  8. **Ginger** (`female`, Orange, White horns, Amber eyes, `8.4 ft × 5.5 ft`, `small`, `250 Hz` sawtooth)
  9. **Quicksilver** (`male`, Silver, Silver horns, Blue eyes, `8.9 ft × 5.9 ft`, `large`, `350 Hz` sine sweep)
  10. **Patches** (`female`, Tri-color, Cream horns, Brown eyes, `8.3 ft × 5.4 ft`, `small`, `195 Hz` sawtooth)
  11. **Dusty** (`male`, Tan, Grey horns, Hazel eyes, `9.1 ft × 6.0 ft`, `large`, `175 Hz` bandpass sawtooth)
  12. **Luna** (`female`, Deep Purple, Pearly horns, Violet eyes, `8.6 ft × 5.6 ft`, `small`, `270 Hz` sine+triangle)
  13. **Aurum** (`male`, Golden, Gold horns, Golden eyes, `9.3 ft × 6.2 ft`, `large`, `200 Hz` triangle+sawtooth)
  14. **Alpine** (`female`, White/Grey, Curved Black horns, Ice Blue eyes, `8.8 ft × 5.7 ft`, `large`, `240 Hz` sawtooth)
  15. **Willow** (`female`, Dappled Brown, Budding horns, Green eyes, `8.1 ft × 5.3 ft`, `small`, `310 Hz` triangle)
  16. **Ruby** (`female`, Reddish-Brown, Dark Brown horns, Amber eyes, `8.8 ft × 5.8 ft`, `large`, `150 Hz` dual sawtooth)
- **6 Juvenile Goat Kids (`src/Characters/Goats/Kids/`)**: **Pip**, **Clover**, **Pebble**, **Bramble**, **Sprout**, and **Sunny** (`4.1 ft × 2.8 ft`, `size: "kid"`, `405–470 Hz` soft kid bleats), paired with companion adults in hillside herds.
- **Off-Path Pasture Placement & Soft Audio**:
  - Herd boundaries strictly clamped to Left/Right pastures (`|xOffset| ∈ [8.2 m, 17.4 m]`, outside the 3-lane track) with wooden climbing ramps/knolls (`onRamp`, `heightOffset`), smooth grazing head-dip animation (`headDip`, `grazePhase`), and gently attenuated FM vocal/hoof SFX (`System/Sound/SFX/Category/Goat/`).

---

## 20. Dynamic Opponent Radar (`o` / `Shift+O`) & Kinematic Moving Feral Pigs
- **Opponent Scan (`InGameRadarScanner` in `System/AI/In-Game/Category/Accessibility/Radar/`)**:
  - Active on both **Cedella** and **Arden Denis** layouts via `"o"` (`scan_opponents`) and `Shift+O` (`cycle_opponents`).
  - Spatially indexes and sorts Moose/Monkey opponents, Feral Pigs, and loose Monkeys by 3D Euclidean distance ($O(N \log N)$), classifying `close` ($\le 50\text{ m}$), `mid` ($50\text{--}180\text{ m}$), and `far` ($> 180\text{ m}$) horizons with closing-speed ETA projection (`projectTrajectory`). Peacefully off-path cameo NPC goats stay strictly excluded.
  - **Controls (`o` / `Shift+O`)**: Single `o` announces nearest threat + dynamic mid/far horizon summary ending with `"Press Shift-O to toggle."` when multiple targets exist; pressing `Shift+O` toggles cleanly through `2nd -> 3rd -> ... -> farthest -> 1st` targets without a timed window using `scannedOpponentId`.
- **Moving Feral Pigs (`FeralPigAIController` / `FeralPigNavigator` / `FeralPigBehaviorEngine`)**:
  - Pure SI kinematics ($\text{m}, \text{m/s}, \text{s}$) moving pigs continuously along $Z$ patrol corridors and laterally across all lanes/verges (`[-5.6 m, +5.6 m]` on track arenas; expanded outside-path wilderness envelope `[-11.8 m, +11.8 m]` on Wilderness arenas).
  - Real gait-classified stride footsteps (`walk`, `trot`, `gallop`, `charge`) calibrated to arena surfaces (`soil`, `grass`, `dirt`, `stone`, `wood`) with stereo panning + `forage_snuffle` and `alert_chuff` vocals, animated trotter legs from `gaitPhase`, and interactive sound cards in `Learn_Game_Sounds/Feral_Pigs/`.

---

## 21. Modular Physical Acoustics Architecture & Polyglot Stabilization (`v0.1.0.8`)
- **Six Modular Flat Files inside `src/System/Engine/Science/Acoustics/` (guarded by `Acoustics/AGENTS.md`)**:
  - `AcousticStabilizer.ts`: Lock-free pre-allocated `AcousticRingBuffer` (`Float64Array`, RMS energy), IEEE 754 denormal flushing, Nyquist clamping, soft-knee hyperbolic tangent limiter, polyphonic 1 / sqrt(voices) energy normalizer, exponential parameter slew smoother, and biquad pole unit-circle check.
  - `WavePropagationPhysics.ts`: Humid speed of sound, Mach-clamped Doppler shift & pitch ratio, ISO 9613-1 atmospheric absorption, inverse-square + absorption attenuation, and multi-band atmospheric attenuation solver.
  - `RoomReverbAcoustics.ts`: Eyring-Norris RT60 reverberation time, Helmholtz cavity resonance, rectangular chamber eigenmodes, 4x4 unitary Householder FDN diffusion matrix step, and arena acoustic spec resolution (`ARENA_ACOUSTIC_SPECS`).
  - `SpatialBinauralSolver.ts`: Equal-power stereo panning, Woodworth-Schlosser spherical-head ITD, and slew-smoothed 3D spatial vector calculations.
  - `SurfaceImpactResonance.ts`: 26-surface material resonance registry and mass-velocity kinetic impact amplitude/pitch scaling.
  - `BioAcousticFormants.ts`: Vocal tract tube formant resonance equations, allometric body-mass pitch scaling, and pole-verified RBJ digital bandpass filter design.
- **Polyglot Computer-Science Stabilization Extensions & Runtime Wiring**:
  - **C (`NativeCEngine`)**: `sanitizeFloat64Bounds` and Fletcher-16 `computeTelemetryChecksum16`.
  - **C++ (`EngineKinematicsKernelCPP`)**: `stabilizeDampedVerlet` energy-damped particle integration.
  - **C# (`SystemRegistryContractCSharp`)**: `validateFrameAndAcousticInvariants` immutable runtime invariant guard (`Opossum-System-Registry-v0.1.0.8`).
  - **WebAssembly (`WebAssemblyCoreEngine`)**: `stabilizeFloat64` and `computeDspSafetyGain`.
  - **Python (`ScientificPythonEngine`)**: `stabilizeDeltaSeries` trimmed-mean frame jitter outlier filter.
  - **Active Wiring**: Integrated across `Sound/Engine/index.tsx`, `Sound/index.tsx`, `Sound/SFX/index.ts`, `Feral_Pig/Spatial/General/index.tsx`, `Engine/Optimization/index.ts`, `UI/Play_Area/index.tsx`, and `Security/Sentinel/Integrity_Web.ts`.
  - **Version Synchronization**: Updated to `0.1.0.8` across `System/Registry/Version/index.tsx`, `System/Registry/C_Sharp/index.ts`, `VERSION.txt`, `public/VERSION.txt`, and `package.json`.

---

## 22. Modular Computer-Science & Math Expansion (`Mathematics`, `Sound/Engine`, `Visuals/*`, `AI/In-Game/Category/Visuals/Animations`)
- **`System/Engine/Mathematics/`**: Added `NumericalStabilizer.ts`, `QuaternionKinematics.ts`, `MatrixTransformSolver.ts`, `NumericalIntegrators.ts`, `InterpolationSplines.ts`, `StatisticalRobustness.ts`; wired into `MathematicsEngine`.
- **`System/Sound/Engine/`**: Added `AudioGraphStabilizer.ts`, `EnvelopeDynamicsProcessor.ts`, `BiquadFilterDesigner.ts`, `HarmonicOscillatorBank.ts`, `SpectralMeteringAnalyzer.ts`, `PolyphonicVoiceScheduler.ts`; wired into `SoundEngine`, `HighPrecisionSoundEngine.generateVocalSweep`, and `DedicatedSFXSynthesizer.enforceVoiceLimit` / `playTickChime`.
- **`System/Visuals/Animations/` & `System/Visuals/Pixelations/`**:
  - `2-D/`: `TwoDTransformKernel.ts`, `TwoDSpriteSequencer.ts`, `TwoDEasingCurves.ts` wired into `TwoDAnimationSystem`.
  - `3-D/`: `SpatialStabilizer3D.ts`, `QuaternionKinematics3D.ts`, `PerspectiveFrustumProjection.ts`, `SkeletalGaitKinematics3D.ts`, `SurfaceNormalLighting3D.ts`, `BoundingVolumeCulling3D.ts` wired into `ThreeDAnimationSystem`, `VisualEngineSubsystem`, `HighPrecisionVisualEngine`, and `VisualRenderingFilterEngine.project3D`.
  - `Polygons/`: `PolygonTessellationKernel.ts`, `PolygonTransformPipeline.ts`, `PolygonDeformationSolver.ts` wired into `PolygonSystem` and `PolygonRenderer`.
  - `Pixelations/`: `PixelGridQuantizer.ts`, `BayerDitherMatrix.ts`, `DownsampleBlockSolver.ts` wired into `PixelationSystem` and `VisualRenderingFilterEngine.applyPostFilters`.
  - `Geometry/`: `GeometryVectorMath2D.ts`, `GeometryCurveEvaluator.ts`, `GeometryCollisionShapes.ts` wired into `GeometrySystem`.
  - `Color_Palette/`: Added `ColorSpaceMath.ts`, `Color_Palette/index.tsx`, `Monochrome/` (`LuminanceWeightsKernel.ts`, `OrderedHalftoneSolver.ts`), `Monochrome/Grayscale/` (`GrayscaleHistogramSolver.ts`, `GrayscaleToneMapper.ts`, `index.tsx` wired into `MonochromeSystem` and `GrayscaleSystem`), `Pattern_Palette/` (`ProceduralPatternSampler.ts`, `TilingFrequencyStabilizer.ts`), and `Texture_Palette/` (`ProceduralNoiseFields.ts`, `SurfaceBRDFCalculator.ts`).
- **`System/AI/In-Game/Category/Visuals/Animations/`**: Added `KeyframePredictorAI.ts`, `FrameBudgetGovernorAI.ts`, `ProceduralGaitBlenderAI.ts`, `PaletteMoodClassifierAI.ts`, wired into `VisualAnimationsAI`, `VisualAnimationsEngine`, `VisualEngine`, `AI/In-Game/index.tsx`, and `Integrity_Web.ts` (verified for existence and callable signatures).

---

## 23. Mobile Portrait Pause, Pause Input Guards, Ambience-Only BGM & Wii WebHID Pairing Fixes (`v0.1.0.8`)
- **Mobile Portrait Phone (`Mobile_Portrait_4_Phone/`)**: Wired live `isPlaying`, `onTogglePlayPause`, `speed`, and `Measured_Speed_Value`; added accessible `Pause`/`Resume` button to `MobileMenuBar`; added touch-safe `"Game Paused"` overlay across all 3 portrait layouts; replaced placeholder speed/livity text in `double-screen` with real-time `Measured_Speed_Value(Math.abs(speed))` and live `SCORE`.
- **Pause/Resume Input Isolation (`Play_Area/index.tsx`)**: Unified `handleTogglePlayPause` clears held movement flags, resets `lastTime` on resume, and gates touch (`onMoveLeft`, `onMoveRight`, `onJump`) and controller steering (`controllerLeft`, `controllerRight`) whenever `!stateRef.current.isPlaying || stateRef.current.isGameOver`.
- **Ambience-First Audio & Pause Separation (`Sound/index.tsx`, `Menu_Bar/Crafted/index.tsx`)**: Default audio remains `"Ambience Only"` (`musicEnabled = false`) until manually activated from Music Options (including `"Play Each Track Via Arena"`). Pausing stops only BGM music tracks via `stopOnlyBGMTracks()` while keeping arena ambience playing, and resuming restores only BGM music tracks via `playOnlyBGMTracks()` when music is enabled.
- **Wii Remote Plus WebHID Driver (`Controller/Wii/index.tsx`)**: Fixed `connectWiiRemote()` second device filter to use `WiiGeneralConfig.bluetooth.VENDOR_ID` (`0x057e`) alongside `PRODUCT_ID_PLUS` (`0x0330`).

---

## 24. Canvas Text Purity & `Graphical_Renderer` Flat Stabilization Modules (`v0.1.0.8`)
- **Canvas Text Purity Policy (`CanvasTextPurityPolicy.ts`)**: Deterministic gatekeeper distinguishing valid canvas text (`arcade_score_popup`, `doorway_signage`, `pirated_cart_notice`, `chalkboard_dynamic`, `blueprint_2d`, `opponent_indicator_tag`) from disallowed 3D clutter (`static_wall_marker`, `unconditional_zone_hud`).
- **3D POV & Rider Canvas Cleanup**:
  - Removed hardcoded wall markers (`SOUTH/NORTH/WEST/EAST WALL Marker`) in `renderFoyer3D` (`Graphical_Renderer/index.tsx`) and the unconditional `zoneTitle` HUD overlay label in `renderWorld2Courtyard3D` (`World_2/Temple_Courtyard/index.tsx`).
  - Gated `"CHARGED!"` text and `drawGoatCameo3D` nameplates behind `showOpponentIndicators` (`Visual HUD Tags`).
  - Preserved `floatingTextPool` dynamic scoring popups, doorway/gate signage, `isPiratedSwitchCartridge()` enforcement text, and added live dynamic Chalkboard telemetry (`CanvasTextPurityPolicy.formatChalkboardDynamicLine`) in `Play_Area/index.tsx`.
- **Flat Modules Installed in Existing `Graphical_Renderer/` Folders (Wired & Checked in `Integrity_Web.ts`)**:
  - `Graphical_Renderer/`: `CanvasTextPurityPolicy.ts`, `DepthSortViewportKernel.ts`
  - `Graphical_Renderer/General/`: `ViewportTransformStabilizer.ts`
  - `Graphical_Renderer/Configurater/` & `Configurater/General/`: `RenderPipelineValidator.ts`, `VisualPresetMatrix.ts`
  - `Graphical_Renderer/Items/`, `Items/General/`, `Items/Objects/`: `EdibleItemTelemetryKernel.ts`, `ItemColorContrastSolver.ts`, `ObjectGeometryTessellator.ts`
  - `Graphical_Renderer/World_2/Temple_Courtyard/`: `CourtyardPerspectiveKernel.ts`

---

## 25. Temple Courtyard Copyleft Scene, Blueprint Chalkboard & ANY-Key Screenshot Unlock (`v0.1.0.8`)
- **Doorway & Signage Policy (`CanvasTextPurityPolicy.ts`)**: `doorway_signage` always renders when `isChalkboard || isPiratedCart || !is3D` so blueprint/chalkboard drafting and copyleft enforcement retain explicit spatial labels while normal 3D views stay uncluttered.
- **`CourtyardCopyleftScene` (`World_2/Temple_Courtyard/CourtyardCopyleftScene.ts`, registered in `Integrity_Web.ts`)**:
  - `renderCourtyardGoatParade3D`: Renders 4 animated goats (`alpine`, `aurum`, `bella`, `snowy`) via `drawGoatCameo3D` carrying a green banner with crisp black text displaying the exact open-source, zero-data-harvesting privacy, free premium content, and ANY-key screenshot awareness message on pirated cartridges.
  - `renderTeaAreaDynamicPictureFrame3D`: Renders an animated picture frame in the South Tea Area depicting riders on opossums alongside an employed person (visible work ID badge/lanyard) using a laptop running a legitimate copy while enjoying warm steaming tea and flaky pastries.
  - `renderChalkboardBlueprintOverlay`: Renders architectural CAD blueprint gridlines, edge ruler ticks, live compass needle rose (N/E/S/W), and `0–500 ft` calibration bar in `Chalkboard Only` mode alongside live dynamic telemetry.
- **ANY-Key (Priority `"A"` Key) Screenshot Unlock (`Play_Area/index.tsx` & `Menu_Bar/Crafted/index.tsx`)**: Capture-phase `keydown` listener unlocks `piratedScreenshotUnlocked` immediately when `"A"`/`"a"` or any non-modifier key is pressed on a pirated cartridge (bypassing Cedella multi-tap interception and menu focus blocks), enabling `"Take Screenshot"` in `Toolbox`.

---

## 26. Crafted Building Block Signs Subsystem & Grand Tea Room Wall Sign (`v0.1.0.8`)
- **Module Location**: `src/System/Building_Blocks/Signs/Crafted/Grand_Tea_Room_Sign/index.tsx` (with `AGENTS.md` shields across `Signs/`, `Signs/Crafted/`, and `Signs/Crafted/Grand_Tea_Room_Sign/`), exported via `System/Building_Blocks/index.tsx` and `Graphical_Renderer/index.tsx`, and checked in `Integrity_Web.ts`.
- **Specifications (`GRAND_TEA_ROOM_SIGN_SPEC`)**:
  - Size: `48 inches × 48 inches` (`4 ft × 4 ft`); Border: `1 cm` gold (`#D4AF37`); Background: Black (`#000000`); Artwork: Rainbow teacup inside a saucer; Text: `"Grand Tea Room"`.
  - Placement: Floor Foyer West Wall (`X = 0`), spanning `984 ft` to `988 ft` from the south wall (leaving `24 in` to the left of the `990–1,010 ft` Grand Red Frame Doorway), placed `12 ft` from the floor (`12–16 ft` vertical span).
- **3-D & 2-D Rendering (`Graphical_Renderer/index.tsx` & `CanvasTextPurityPolicy.ts`)**: Added `physical_world_sign` policy category (always `true` for screenshots in normal 3-D, 2-D, Chalkboard, and Pirated Cartridge modes) and direction-aware West/South/East wall projection in `renderFoyer3D` (`foyerDirection`) displaying the Grand Red Frame Doorway + `"Grand Tea Room"` plaque alongside 2-D blueprint placement.

---

## 27. Zero-Fallback 32-Opossum Render & Attribute Pipeline (`v0.1.0.8`)
- **`CraftedOpossumRenderKernel` (`System/Engine/Science/Graphical_Renderer/CraftedOpossumRenderKernel.ts`)**:
  - Encodes `CRAFTED_OPOSSUM_VISUAL_PROFILES` for **all 32 `OpossumId` crafted opossums** with exact handcrafted colors, patterns, ear orientations/lengths/patterns, furry-face percentages, tails, paws, and accessories (tiaras, necklaces, earrings, Callie Rose's circular glasses).
  - Wires `drawCraftedOpossum2D`, `drawCraftedOpossum3D`, `drawCraftedOpossumPolygons`, `renderCraftedOpossumPOV`, `resolveOpossumVisualProfile`, `resolveOpossumPrimaryColorHex`, and `resolveRiderLegColors` across `Graphical_Renderer/index.tsx`, `World_2/Temple_Courtyard/index.tsx`, and `Integrity_Web.ts`, eliminating every `MelissaOpossum` and `#9ca3af` gray fallback across `2-D`, `3-D`, `Polygons`, and `POV` modes.
- **`OpossumsAttributesDesign` (`System/Registry/Characters/Opossums/Attributes/Design/index.tsx`)**:
  - Added bidirectional `resolveDesignKey` / `resolveVisualMappingKey` normalization between `"arden_rosie"` and `"arden_rosie_kone_reynolds"`.
  - Populated all 32 crafted opossums across attribute maps `5`, `27`, `29`, `31–38` and added all 6 missing compact Jacks (`drake_kone_reynolds`, `rudy_kone_reynolds`, `eugene_rose`, `arnold_rose`, `melvin_qin`, `safford_chin`) to `Visual_Mapping` (Map 39).
- **`renderFoyer3D` Compass Alignment (`Graphical_Renderer/index.tsx`)**:
  - Rotates Level 0 `localTicks` coordinates into camera space across `North`, `East`, `South`, and `West` so floor ticks match doorway and wall orientation in every compass direction.
- **3rd-Person Foreground Clearance, Head Orientation & POV Optical Geometry (`CraftedOpossumRenderKernel.ts` & `Graphical_Renderer/index.tsx`)**:
  - `resolveRiderMountLayout` & `drawCraftedOpossumForeground3D` seat riders above/behind the neck with flank-hugging legs for procedural crafted opossums, attaching ears cleanly to `headY` (`headOrientation` aware) so eyes, ears, circular reading glasses, contrasted tiara, and necklace remain unobstructed in 3rd-person view.
  - Updated all 3 `renderOpossumPOV` call sites to `py = height - 46` and refactored `renderCraftedOpossumPOV` to anatomically true behind-the-head POV optics (outer-ear back + thin front inner-ear crescent, furred cranium crest tiara, glasses temple arms + outer curved lens rims without backward-staring eyeballs, tapered forward snout/nose tip, and neck collar band).
  - Filled `renderFoyer3D` floor opaquely each frame (`INDIGO_SKY` + solid `#f97316` / `#7c3aed` bands) to prevent previous-frame sprite/tick afterimages.

---

## 28. `System/Accessibility/Engine/` Flat Mathematical & Scientific Stabilization Expansion (`v0.1.0.8`)
- **`System/Accessibility/Engine/` (Root Flat Modules)**:
  - `NumericalStabilityGuard.ts`: IEEE 754 `sanitizeFinite`, `clampFinite`, `clampUnit`, `clampSignedUnit`, `clampRgbChannel`, `flushDenormal`, `safeDivide`, and `guardMonotonicTimestampMs`.
  - `PerceptualColorOptics.ts`: Signed APCA (`Lc`) contrast, IEC 61966-2-1 sRGB $\leftrightarrow$ D65 CIE XYZ / CIE $L^*a^*b^*$, $\Delta E_{76}$ / $\Delta E_{94}$, Viénot Protanopia/Deuteranopia/Tritanopia dichromatic simulation, and `auditPairAcrossOptics`.
  - `SpatialAcousticPsychoacoustics.ts`: Woodworth-Schlosser spherical-head ITD, equal-power stereo panning, Stevens' Power Law loudness scaling, and `solveBinauralCue`.
  - `SpeechQueueScheduler.ts`: M/M/1 & M/D/1 queuing stability evaluator, deterministic cadence/duration estimation, and burst-throttled priority utterance queue.
- **`System/Accessibility/Engine/General/`**:
  - `SensoryThresholds.ts` (ITU-R BT.709, APCA, Weber-Fechner, Stevens' Power Law, Woodworth-Schlosser, and queuing constants).
  - `AccessibilityInvariants.ts` (Nyquist limit checks, WCAG contrast monotonicity, and spatial angle validators).
- **`System/Accessibility/Engine/Cognitive_Resonance/`**:
  - `ResonanceHarmonicSolver.ts` (Shannon entropy bits, normalized complexity, harmonic/Golden-Ratio series, and critically damped second-order filter).
  - `NeuralCadenceOscillator.ts` (Kuramoto phase-coherence order-parameter solver and raised-cosine envelope).
- **`System/Accessibility/Engine/Languages/`**:
  - `PolyglotNumericKernels.ts` (Welford one-pass variance, overflow-safe Frobenius norm, cubic Hermite spline, `Float64Array` batch BT.709 luminance).
  - `PolyglotDataStructures.ts` (`AccessibilityRingBufferF32`, FNV-1a 32-bit ARIA digest, immutable frozen compliance snapshots).
- **Wiring & Sentinel**: Re-exported across all 4 subsystem `index` files, integrated into `AccessibilityEngineController`, `HighPrecisionAccessibilityEngine`, and `CognitiveResonanceBridge` without altering existing public signatures, and verified in `System/Security/Sentinel/Integrity_Web.ts`.

---

## 29. `Stable` Branch Automated cPanel Build Workflow (`.github/workflows/build-and-deploy.yml`)
- **Target Branches**: Scoped `on.push.branches` in `.github/workflows/build-and-deploy.yml` strictly to `Stable` and `stable-cpanel-deployment` (plus `workflow_dispatch`), removing `main`, `WorkspaceSync`, and `QualityControl` so `main`'s `"Verify TypeScript & Build"` branch ruleset is never violated by `github-actions[bot]` `dist/` commits (`GH013`).
- **Pre-Build TypeCheck**: Added `npx tsc --noEmit` prior to `npm run build` inside `build-job` to guarantee type-clean production bundles before `git-auto-commit-action` updates `dist/**`.

---

## 30. React Hook Invariant, `AppErrorBoundary`, & Vite Pre-Bundle Stability (`v0.1.0.8`)
- **`src/App.tsx`**:
  - Relocated `!copyleftResult.isCompliant` guard below all `useState`/`useEffect` hook declarations so every render executes the identical hook sequence without Rules-of-Hooks crashes upon Switch cartridge acknowledgment.
  - Added `AppErrorBoundary` around the root render paths (`renderContent()` and `CopyleftEnforcementNotice`) to prevent uncaught component exceptions from blanking the viewport.
- **`vite.config.ts`**:
  - Configured `resolve.dedupe: ["react", "react-dom"]` and pre-bundled `"react/jsx-runtime"`, `"react/jsx-dev-runtime"`, `"react-dom/client"`, and `"qrcode"` in `optimizeDeps.include` to stop runtime dependency re-optimization reloads that triggered invalid hook dispatcher errors in `<LandingPage>`.

---

## 31. Deterministic Unhashed `dist/Assets/` Output & CI Branch Alignment (`v0.1.0.8`)
- **`vite.config.ts`**: Replaced `[hash]` chunk/asset patterns with deterministic folder routing (`Assets/JS/[name].js`, `Assets/CSS/[name].[ext]`, `Assets/Images/[name].[ext]`, `Assets/Audio/[name].[ext]`, `Assets/Fonts/[name].[ext]`) matching the `C/`, `CSS/`, `Images/`, `JS/`, `Python/`, `Web_Assembly/` directory layout in `public/Assets/`.
- **`sync-build-assets.js`**: Protected compiled `index.js`, `vendor.js`, `registry.js`, `index.css`, and `style.css` from legacy stub overwrites, mirrored compiled `dist/Assets/CSS/index.css` to `style.css`, and normalized `?v=<version>-<timestamp>` query cache-busting on `dist/index.html`.
- **`.github/workflows/typecheck-and-build.yml`**: Scoped `push` and `pull_request` triggers to active branches `main`, `Stable`, and `development`.

---

## 32. Predictable Build Config Protection (`CODEOWNERS`, CI Layout Gate, & `server-sentinel.js` Sync, `v0.1.0.8`)
- **`.github/CODEOWNERS`**: Assigned `@FairiesDreamsFantasy` ownership over `/vite.config.ts`, `/sync-build-assets.js`, `/package.json`, `/.cpanel.yml`, `/.github/CODEOWNERS`, `/.github/workflows/`, and `/scripts/server-sentinel.js`.
- **CI Output Guard (`typecheck-and-build.yml` & `build-and-deploy.yml`)**: Enforces presence of unhashed `dist/Assets/JS/{index,vendor,registry}.js`, `dist/Assets/CSS/{index,style}.css`, and `dist/Assets/Images/Opossum_Ride_Illustration.png` while blocking hashed files at `dist/Assets/` root.
- **`build-and-deploy.yml`**: Restricted `git-auto-commit-action` `file_pattern` strictly to `dist/**`.
- **`scripts/server-sentinel.js`**: Synchronized self-healing `vite.config.ts` template with React deduplication and deterministic unhashed `dist/Assets/` output paths.

---

## 33. Shadow Cleanup & `System/Visuals/Resolution/` 29-Module Scientific Expansion (`v0.1.0.8`)
- **Shadow Cleanup**: Removed lowercase case-colliding `public/assets/` and `dist/assets/` shadow folders, keeping `public/Assets/` and `dist/Assets/` canonical without duplicate module stems.
- **Core Optics & Polyglot Bridges**:
  - `ResolutionOpticsMath.ts` (Euclidean GCD aspect ratios, sub-pixel DPR boundary snapping, Shannon-Nyquist CPD vs. 60 CPD foveal acuity, Mitchell-Netravali & Lanczos-2 weights, RGBA8 Gbps bandwidth).
  - `General/ResolutionInvariants.ts` (dimension & aspect-ratio validation with DPR clamping).
  - `C_Plus_Plus/PixelShifterKernel.ts` (bilinear RGBA buffer shifting & Rec.709 luma gradient measurement wired into `GeminiVisualsCPPResolution.shiftPixelsCPP`).
  - `Rust/AtomicResolutionStateGuard.ts` (bounds-validated frozen transition locks with FNV-1a checksums wired into `GeminiVisualsRustResLock.lockAndSetResolution`).
- **Quality & Display Tier Flat Modules (All 25 Tier/Threshold Folders)**:
  - Quality tiers + `General/` thresholds: `Ultra-Low` (`UltraLowScaleThresholds.ts`, `UltraLowSamplingKernel.ts`), `Very_Low` (`VeryLowScaleThresholds.ts`, `VeryLowSamplingKernel.ts`), `Low` (`LowSamplingKernel.ts`), `High` (`HighSamplingKernel.ts`), `Very_High` (`VeryHighScaleThresholds.ts`, `VeryHighSamplingKernel.ts`), `Ultra-High` (`UltraHighScaleThresholds.ts`, `UltraHighSamplingKernel.ts`).
  - Display tiers: `SDDisplayOptics.ts` through `EightThousandOneHundredNinetyTwoKDisplayOptics.ts` (`SD`–`8192K`), with hardware texture tile partitioning (`computeTilePartition`) for `16K`–`8192K`, wired into each tier's `*VisualSystem` and verified in `Integrity_Web.ts`.

---

## 34. Container Wake-Up Truncation Defense (`scripts/server-sentinel.js`, `v0.1.0.8`)
- **Root `.zip` Degassing**: Removes `opossum-ride-adventure.zip` / rogue `.zip` files from root `.`, `public/`, and `dist/`, and cleans `dist/assets/` collisions before Vite launches.
- **Non-Destructive Recovery**: Checks `CRITICAL_SOURCE_PATHS` across `src/` (`App.tsx`, `System/{UI,Engine,Registry,Sound,Utilities}`, `World/1/Levels`, `Resolution/`, `Integrity_Web.ts`). When missing, fetches `origin/main`, syncs index via `git read-tree origin/main`, and restores only missing tracked files via `git checkout-index --stdin -z` (preserving all local edits), refusing to boot Vite if critical modules remain unresolved.

---

## 35. Crafted 24-Jill Registry Sync & Complete `AGENTS.md` Directory Protection Coverage (`v0.1.0.8`)
- **Crafted Registry Synchronization**: Updated `src/System/Registry/Characters/Opossums/Crafted/README.md` and `General/index.tsx` to register all **24 sacred crafted Jills** (`DaleJasmineRegistry`, `QiJasmineRegistry`, `JamieJasmineRegistry`, `JacintaOpossumRegistry`, `CamrynOpossumRegistry`), matching `CraftedOpossumsRegistryIndex` and `OPOSSUM_CHARACTERS`.
- **Directory Protection Shield Completion**: Created 255 missing `AGENTS.md` files (root `/`, `scripts/`, and all 253 uncovered `src/` subdirectories) so 100% of `src/` (`5,378 / 5,378` directories) is shielded, and updated 48 `Module / Path` headers across `src/Arena/Wilderness/{Desert,Forest,Mountains,Plain}/`.

---

## 36. New Moose Villain Tristan, `Characters/Deer/Moose/` Consolidation & Registry Upgrade (`v0.1.0.8`)
- **`Characters/Moose/` -> `Characters/Deer/Moose/` Merge**: Consolidated `Balthazar/`, `Joseph/`, `C_Plus_Plus/`, and `Rust/` under `src/Characters/Deer/Moose/`, deleted duplicate `src/Characters/Moose/`, and updated `Characters/index.tsx`, `Play_Area/index.tsx`, `Graphical_Renderer/index.tsx`, `Physics/index.tsx`, `Structure_Mirror.ts`, and `LOGIC_BACKUP.md`.
- **Registry Upgrade (`System/Registry/Characters/Deer/Moose/`)**: Upgraded `System/Registry/Characters/Moose/` to `System/Registry/Characters/Deer/Moose/`, added `Tristan/index.tsx` and `Deer/index.tsx`, wired `Deer` & `Moose` into `System/Registry/Characters/index.tsx`, and removed legacy `Registry/Characters/Moose/`.
- **Tristan Moose Villain (`src/Characters/Deer/Moose/Tristan/`)**:
  - **Biometrics & Palette**: Oversized rapid-growth yearling bull (`7 ft` shoulder height), **Platinum** (`#E5E4E2`) coat, **Gray** (`#808080`) antlers, **Green** (`#16A34A`) eyes, **Gold** (`#D4AF37`) hooves, **Reddish-brown** (`#8B3A2B`) muzzle tip covering **`10%`** from tip of muzzle.
  - **Lore & Status**: **Christianity (Exclusively)**; materialistic, greedy capitalist and tax protester; `$20,999,894.82` estimated debt after firing for causing chaos at a taxation office; blew up an ice cream factory in revenge and stayed fugitive for years; currently **serving prison time** (`foundIn: "Prison (not yet implemented, planned for future release)"`).
  - **Modules & Polyglot Kernels**: Standardized `Description/`, `Dimensions/`, `Animations/{2-D,3-D,Geometry,Movements,Pixelations,Polygons,Color_Palette/{Pattern_Palette,Texture_Palette}}/`, `Sound/Synthesizer/`, `General/`, `README.md`, `LICENSE.md`, plus `C/`, `C_Plus_Plus/`, `C_Sharp/`, `Python/`, `Rust/`, and `Web_Assembly/` kernels.
- **READMEs & `AGENTS.md` Integrity**: Updated `Characters/README.md`, `Characters/Deer/README.md`, and `Characters/Deer/Moose/README.md`, generated 24 new `AGENTS.md` shields, and repaired 305 moved `Module / Path` headers (`5,401 / 5,401` `src/` dirs covered; `5,406` total `AGENTS.md` shields; `0` shadow stems).

---

## 37. Learn Game Arenas Authentic Acoustic Previews Engine (`v0.1.0.8`)
- **Elimination of Fallbacks**: Eliminated generic `playProceduralSound("chatter")` and `playProceduralSound("tick")` fallbacks when testing arena sound in the 25 arena cards across `Gardens`, `Caves`, `Temples`, `Crop_Fields`, and `Wilderness`.
- **Acoustic Synthesis (`src/System/UI/Learn_Game_Arenas/General/ArenaSoundTester.ts`)**:
  - Implemented `ARENA_ACOUSTIC_PROFILES` with exact physical surface footstep profiles (slate 1650 Hz, basalt 1700 Hz, granite 1750 Hz, marble 1900 Hz, ceramic 2400 Hz, gravel 1800 Hz, mulch 450 Hz, soil 1200 Hz, timber 350 Hz, snow 300 Hz, quartz sand 500 Hz, bluestem grass 400 Hz).
  - Ambient noise generator (`createProceduralAtmosphericBed`) producing filtered procedural noise beds for caverns, crop winds, alpine gales, and resonant dunes.
  - Special architectural resonators: pentatonic wind chimes, crystal cave water drips, conservatory humidity droplets, and 432 Hz brass singing bowl harmonic partials.
- **UI Telemetry & Cleanup**:
  - `activeSoundId` state with animated active preview feedback and acoustic summary badges on all 25 arena cards.
  - Full cancellation on unmount and click-to-stop to avoid audio context leaks.

---

## 38. Version 0.1.2 Beta Milestone Synchronization
- **Version Baseline**: Officially advanced project versioning to **`0.1.2 Beta`** (`0.1.2-beta` in `package.json`).
- **Synchronized Manifests**:
  - `VERSION.txt` and `public/VERSION.txt`: Updated to `0.1.2 Beta`.
  - `src/System/Registry/Version/index.tsx`: Updated to `current: "0.1.2 Beta"` and `stage: "Beta Edition"`.
  - `src/System/Registry/App.tsx`: Synchronized to `0.1.2 Beta`.
  - `src/System/Registry/C_Sharp/index.ts`: Stamped with `Opossum-System-Registry-v0.1.2-Beta`.
  - `src/System/UI/Modal/Keyboard_Commands/General/index.tsx`: Updated metadata to `0.1.2 Beta`.
  - `src/System/UI/Play_Area/Index/General/index.tsx`, `src/Index/General/index.tsx`, `src/Index/index.tsx`, and `src/Game_Config.php`: Updated to `0.1.2 Beta`.
  - `sync-build-assets.js`: Slugified version query parameter (`v=0.1.2-Beta-<timestamp>`) for URL safety.

---

## 39. Learn Game Villains Bio-Acoustic Previews Engine (`v0.1.2 Beta`)
- **Elimination of Fallbacks**: Eliminated generic `playProceduralSound("chatter")` and `playProceduralSound("tick")` fallbacks when testing villain sound in the 14 villain cards across `Moose`, `Monkeys`, `Feral_Pigs`, `Poachers`, and `Shadow_Phantoms`.
- **Bio-Acoustic Synthesis (`src/System/UI/Learn_Game_Villains/General/VillainSoundTester.ts`)**:
  - Implemented `VILLAIN_ACOUSTIC_PROFILES` with authentic synthesis for all 14 villains:
    - Balthazar Gold Moose (85 Hz bull bellow, trample charge impact, cloven hoofstep).
    - Joseph Sentinel Moose (deep snort, woodland cloven hoof clicks).
    - Charcoal Charging Moose (night raid charge shockwave, distant call).
    - Tristan Platinum Moose (128 Hz yearling bellow, polished 240 Hz gold hoofstep via `tristanSoundSynthesizer`).
    - Screeching Canopy Monkey (FM canopy screech 1450 Hz -> 880 Hz, branch spring rebound).
    - Moose-Riding Commander Monkey (tactical pant-hoot command alarm, mounted hoof clatter).
    - Banana-Bomb Specialist (3200 Hz highpass sizzling fuse, comical pop, cackle).
    - Pickpocket Imp (high-frequency staccato sneak chatter, inquisitive coo).
    - Rooting Razorback (88 Hz guttural boar grunt, rooting snuffle).
    - Mud-Wallowing Sounder (pack charge, alert chuff, cloven trot gait).
    - Shadow Net Poacher (aerodynamic drop-net rope whoosh 680 Hz -> 180 Hz, steel cage clasp snap).
    - Trapwire Engineer (2100 Hz high-tension steel cable ping, tension ratchet click).
    - Subterranean Phantom (4.5 Hz ring-modulated spectral drone, quartz cavern reverberation).
    - Abyssal Echo Wraith (55 Hz sub-bass void hum, cold glacial wind gale).
- **UI Telemetry & Directory Protection**:
  - Dynamic `activeSoundId` tracking with animated active playback status and acoustic summary badges on all 14 villain cards.
  - Complete leak-free lifecycle cancellation on unmount and click-to-stop.
  - Fortified 7 subdirectories with local `AGENTS.md` protection mandates.

---

## 40. Pre-Flight Server Sentinel Upstream Fallback (`v0.1.2 Beta`)
- **`scripts/server-sentinel.js`**: Added non-destructive `UPSTREAM_FALLBACK_URL` recovery using an isolated temporary Git index (`tmp_restore_index`) and 1,000-path batched `checkout-index` calls when `origin/main` lacks critical truncated modules, keeping all local Beta modifications intact and ensuring `npm run dev` boots cleanly on port 3000.

---

## 41. Secondary Yamaha FM Synthesizer & Toolbox Mode Toggle (`v0.1.2 Beta`)
- **Module (`src/System/Sound/Synthesizer/Advanced_Yamaha_Synthesizer/`)**:
  - `ISynth.ts`: Polymorphic `IYamahaSecondaryMovementSynth` contract modeled after Poodle Ride Adventure's `ISynth`, enabling single-point `dispatchSecondaryMovementSynth` routing in `ProceduralSoundSystem`.
  - `FMCore.ts`: 2-Operator Yamaha FM DSP engine (`playYamahaFMNode`, `playYamahaCarpetStep`, `playYamahaCarpetFMStep`, `playYamahaGrassSwish`, `classifyYamahaSurface`, Bessel sideband series) calibrated with `SoundEngineStabilizer`, `VoiceBudgetScheduler` active voice tracking, and `AcousticStabilizer` soft-knee/Nyquist guards.
  - `MovementSFX.ts`: Derives kinetic FM synthesis mathematically from `SurfaceImpactResonance.computeKineticImpactAcoustics` and biometric masses (`MOOSE_BIOMETRIC_MASS_KG`, Boar `99.79 kg` / Sow `79.38 kg`, Goat adult `54 kg` / kid `11.5 kg`), removing hardcoded lookup tables and `"soil"`/`"dirt"` surface fallbacks.
  - `AGENTS.md`: Dedicated folder protection mandate.
- **Dynamic Surface Propagation**: Extended `ProceduralSoundSystem.setPlaceId(..., surfaceType)` and `resolveActiveSurface()` across `PlayArea` and `Physics`, keeping classic `FeralPigMovementSound` synchronized without hardcoded surface overrides.
- **Invariant Enforcement**:
  - Opossum female elegant trot (`Jill` / `Has_Elegant_Trot`) and male conventional trot (`Jack`) via `playFootstep` remain 100% unaltered.
  - Standard jump sound (`playJumpSwoosh`, `playProceduralSound("jump")`, `playAIOpossumJump`) and character vocals remain 100% untouched.
- **UI & Wiring**:
  - Added `"Classic/Advanced Synthesizer"` button inside the `Toolbox` dropdown (`src/System/Components/Menu_Bar/Crafted/index.tsx`), wired through `MenuBarComponentProps` (`General/index.tsx`) and `PlayArea` (`src/System/UI/Play_Area/index.tsx`) with `localStorage` persistence (`"opossum_synth_mode"`), `SoundService` synchronization, and screen reader feedback.

---

## 42. End-to-End Test-Play Repair Pass (`v0.1.2 Beta`)
- **`/server.ts`**: Fixed `/api/gemini/generate` to accept `x-gemini-api-key` headers, normalize string/object/array `contents`, forward `config`/`generationConfig` and `systemInstruction`, allowlist `apiVersion` (`"v1"|"v1beta"`), validate model names, default to `"gemini-4-hydrogen"`, send upstream key via `x-goog-api-key` header, and stream NDJSON with heartbeats/retries.
- **`src/App.tsx`, `Booting/index.tsx`, `Landing_Page/index.tsx`, `Ads/Interstitial/index.tsx`**: Reset `currentWorldId`/`currentLevelId`/`currentLevel` to World 1 Level 0 on exit; stabilized callbacks with `useCallback`/refs; cleared boot timeout on unmount; aligned offline check with `navigator.onLine === false`; switched interstitial ad countdown to wall-clock `Date.now()` with visible `m:ss` countdown and script cleanup on unmount.
- **Riders & Opossum Selection**: Added `id: "fairy_rider"` (`FAIRY_RIDER`), `isCompactRider: true` (`FEMMY`), `reset()` return value in `AI_State.ts`, initial/reset `onAISelect` sync in `Main/AI-Generated/index.tsx`, `onTabChange` forwarding in `Main/index.tsx`, exact orange ear hex filtering in `Main/Compact/index.tsx`, and Compact/AI Opossums/Generate tabs on `MobilePortraitOpossumSelection`.
- **Play Area, Insert AI Modal & AI Arena Label**: Synced `activeVisualPref`, `chalkboardConfig`, `showOpponentIndicators`, `announceDoors`, and `announceSteering` into refs read inside `gameLoop`; added `onReturnToLandingPage?: () => void` to `MenuBarComponentProps` and passed `onExitGame` to default `MenuBar`; staged `Insert AI` modal edits locally with snapshot rollback on Close if tested without saving; fixed `"AI GENERATED ENVIRONMENT:"` spelling in `src/Arena/AI-Generated/index.tsx`.

---

## 43. 32 Unnamed Malicious Wild White Moose Cohort (`v0.1.2 Beta`)
- **Roster & Registry (`Characters/Deer/Moose/Wild_White/` & `System/Registry/Characters/Deer/Moose/Wild_White/`)**: 32 unnamed wild white malicious moose (**16 Cows + 16 Bulls**), zero names (`name === ""`, `mooseName === ""`, `isWildMoose === true`, `isRiddenByMonkey === false`), white coats, and **10% muzzle tips** from the tip of the snout.
- **Gender-Distinct Traits**: Only Cows have **pink 10% muzzle tips** and **pink hooves** (no antlers); Bulls have **brown 10% muzzle tips**, **black hooves**, and **bright cream antlers**.
- **AI, Rendering & Audio Integration**: Wired heightened malicious ethology (`createMaliciousWildWhiteMooseAIProfile`), deterministic 32-variant spawning (`OpponentAIEngine`), 2D/3D renderers (`MooseCharacterModel.WildWhite`), variant acoustic seeding & Yamaha mass lookup (`MovementSFX.ts`), radar/TTS unnamed callouts, and Villains Gallery audio previews.

---

## 44. Missing Module Recovery & Build/Lint Verification (`v0.1.2 Beta`)
- **Riders (`Characters/Riders/Fairy-Rider/`, `Characters/Riders/Femmy/`)**: Restored 35 missing Rider animation, POV, color palette, description, general, and `AGENTS.md` files without overwriting existing local `index.tsx` definitions.
- **Learn Game Arenas & Sound (`System/UI/Learn_Game_Arenas/General/`, `System/Sound/`)**: Added `ScientificCatalog.ts` re-exported from `General/index.tsx` (`ScientificArenaRecord`, `ReverbProbeKind`, `getInstalledScientificArenas`, `ARENA_TAB_DEFINITIONS`) and exposed `resolveReverbProfileKey` on `ProceduralSoundSystem` and `SoundService` (`ALL_LEARN_GAME_ARENAS_TESTS_PASSED` across 107 installed arenas).
- **Opossum Selection (`System/UI/Opossum_Selection_Screen/Main/index.tsx`)**: Updated `renderDrake2D` and `renderRudy2D` imports to resolve directly from flattened `Drake_Kone_Reynolds` and `Rudy_Kone-Reynolds` modules; verified 0 missing imports across 4,858 files, 0 shadow file stems, `tsc --noEmit` exit 0, and Vite production build success.

---

## 45. Root `AGENTS.md` Consolidation (`v0.1.2 Beta`)
- Removed 530 redundant subdirectory `AGENTS.md` files (`src/`, `scripts/`, `public/Assets/`) to eliminate codebase bloat while preserving root `/AGENTS.md`.

---

## 46. Post-Wake-Up Import, Arena Description & Vite Dev Server Fix (`v0.1.2 Beta`)
- **Moose Imports**: Pointed `drawBalthazar3D`, `drawBalthazarPolygons`, `BalthazarMooseGeneral`, and `tristanSoundSynthesizer` imports in `Moose/index.ts`, `Registry/Characters/Moose/Balthazar`, and `VillainSoundTester.ts` directly to flattened `Balthazar` and `Tristan` modules.
- **Arena Re-Exports**: Added `export * from "./Description";` to all 18 Arena `index.tsx` modules (`Garden`, 5 Garden sub-arenas, `The_Grand_Orchard`, `Cave`, 4 `Wilderness` arenas, `Farm`, and 5 `Simulated_*_Mine` arenas).
- **Vite & Sentinel**: Set `optimizeDeps.entries: ["index.html"]` in `vite.config.ts` and excluded non-root `AGENTS.md` files from `checkoutMissingFromRef` in `scripts/server-sentinel.js`; cleared 13 restored subdirectory `AGENTS.md` files so only root `AGENTS.md` remains.

---

## 47. Scientific Pre-Flight Server Sentinel Upgrade (`scripts/server-sentinel.js`, `v0.1.2 Beta`)
- **Atomic Boot Lock & Signal Safety**: Restored PID-verified `wx` boot locking with stale-lock reclamation (`45 s`), `Atomics.wait` backoff, and `SIGINT`/`SIGTERM` lock cleanup.
- **Isolated Recovery & Invariants**: Uses PID-scoped temp `GIT_INDEX_FILE` for both `origin/main` and `UPSTREAM_FALLBACK_URL`, normalizes `www.`/trailing-slash URLs (`OPOSSUM_REPO_URL` / `OPOSSUM_UPSTREAM_FALLBACK_URL`), blocks non-root `AGENTS.md` restoration, enforces anti-shadow stem checks (`hasShadowStemOnDisk`), and skips stale `dist/` and `public/assets/` fallback paths case-insensitively.
- **Metrics, Audit Mode & Templates**: Verifies `MIN_EXPECTED_SRC_FILES = 3500` alongside all 15 `CRITICAL_SOURCE_PATHS` and duplicate stems, adds read-only `--audit` / `--check-only` mode, and syncs self-healing `vite.config.ts` and `tsconfig.json` templates (`criticalPaths=15/15, srcFiles=4070/3500, duplicateStems=0`).

---

## 48. Full Beta Edition Nested Tree Restore (`be147b66`) & Same-Repo Sentinel Lock (`v0.1.2 Beta`)
- **Nested Restore**: Restored 1,985 missing original nested files from `be147b6646bb0fc9cb8bdced0a8575070d0b9b80` non-destructively (preserving all v0.1.2 Beta edits, blocking 25 duplicate-stem shadow files, skipping 5,443 non-root `AGENTS.md` files). Workspace now holds 6,055 functional `src/` files with 0 duplicate stems and only root `/AGENTS.md`.
- **Same-Repo Sentinel (`scripts/server-sentinel.js`)**: Removed the foreign `Opossum-Ride-Adventure.git` fallback; Sentinel now uses strictly `Opossum-Ride-Adventure_Beta-Edition.git` (`origin/main` -> same-repo `be147b6646bb0fc9cb8bdced0a8575070d0b9b80`), protects `scripts/server-sentinel.js` from ever being overridden during recovery, and enforces `MIN_EXPECTED_SRC_FILES = 5500`.

---

## 49. Flat Responsive Landing Page & Play Area Refactor (`v0.1.2 Beta`)
- **Landing Page (`System/UI/Landing_Page/index.tsx`)**: Single-elevation responsive layout (`min-h-dvh`, `lg:grid-cols-12` hero split, unboxed Version/Date/Time tabular-nums strip, responsive flat action grid, hairline-divided Beta downloads section, scrollable Keyboard Commands modal) with all original IDs, handlers, links, and canvas animation preserved.
- **Play Area (`System/UI/Play_Area/`, `System/Components/HUD/Crafted/`)**: Fluid `aspect-[21/10] max-h-[62dvh]` canvas frame preserving `840×400` internal geometry; flattened desktop/theme HUDs, `VisualHUD`, `StatusFeed`, and `Mobile_Portrait_4_Phone`, `Mobile_Landscape_4_Phones`, and `Portrait_Orientation_4_Tablets` to `h-dvh`, hairline borders, tabular numerals, zero neon glows/shadows/pulses, and `>= 44px` touch targets.


---

## 50. Flat Responsive Opossum & Rider Selection Screens Refactor (`v0.1.2 Beta`)

- **Opossum Selection (`src/System/UI/Opossum_Selection_Screen/`)**: Single-elevation responsive layout (`min-h-dvh`, `max-w-7xl`, `lg:grid-cols-12` preview/details split). Fluid `aspect-[540/318] max-h-[44dvh]` canvas frame with internal `540×318` drawing logic untouched. Replaced thick magenta tab borders with underline tabs (`min-h-[44px]`), replaced dynamic Tailwind classes in crafted grid with static flat Jill/Jack classes, flattened Compact steeds header/filters/grid (all ear/stripe/dot previews and Web Audio triggers preserved), flattened pagination bars, replaced nested spec boxes with hairline `<dl>` rows using `tabular-nums`, and flattened `Mobile_Portrait_4_Phone` to `h-dvh` with flat hairline list rows and `>= 44px` touch targets.
- **Rider Selection (`src/System/UI/Rider/Selection_Screen/`, `src/System/UI/Rider_Selection_Screen/`)**: Matte `#090514` `min-h-dvh` shell without sky gradient or radial ambient glow overlay; flattened header, footer, underline `Primary` tab, hairline `<dl>` Rider Description grid, flat `Next >` button, and shadow-free 8×6 checked quilt grid (`hidden md:block` on empty decorative quilt tiles to prevent excessive mobile scrolling while keeping the full 8×6 desktop layout intact).


---

## 51. Selective Scientific Flattening of `System/AI/External/Gemini` (`v0.1.2 Beta`)

- **Orphaned Duplicate Cleanup**: Verified 100% named-export parity (0 missing exports) across 19 already-flattened Gemini subsystem entry files (`Arenas`, `Building_Blocks`, `Category/Accessibility`, `Ceiling`, `Characters`, `Doors`, `Elevators`, `Flooring`, `Input`, `Items`, `Obstacles`, `Ramps_and_Stairways`, `Registry`, `Sound`, `UI`, `Visuals`, `Walls_and_Barriers`, `Windows`, `World`). Removed **937** orphaned nested `.ts`/`.tsx` files, **23** SPDX-only duplicate nested native kernel files (keeping parent `GPL-3.0-or-later` copies), and **14** zero-import dead barrel redirects (`Input/Voice/index.tsx`, `Category/Accessibility/Narration/index.ts`, `Visuals/{SD..1024K}/index.tsx`), and pruned **944** empty nested directories.
- **Preserved Subsystems**: Kept `Engine/`, `Safety/`, `Fun/`, `Smart_Arenas/`, `Audio_Synth/`, `Smart_Levels/`, `YouTube/`, `Shopping/`, `Play/`, `Live/`, `GCP/`, `Maps/`, `Cloud_Storage/`, `Hardware_Virtualization/`, and `Workspace/` intact due to active multi-file architecture and security sentinel imports (`Integrity_Web.ts`, `Structure_Mirror.ts`).
- **Sentinel Guard (`scripts/server-sentinel.js`)**: Updated `MIN_EXPECTED_SRC_FILES` to `4800` and added `isOrphanedInsideFlattenedGemini()` to block fallback recovery from re-introducing nested orphans inside the 19 flattened subsystems while preserving root/entry recovery.


---

## 52. Beta Edition ZIP Download & Archive Integrity Repair (`v0.1.2 Beta`)

- **Packager (`scripts/build-beta-bundles.mjs` + `sync-build-assets.js`)**: Added `BUILD_OUT_DIR` support so offline ad-free Ready-To-Play builds compile into an isolated temporary folder without clobbering live `dist/`. Upgraded PKZIP 2.0 writer with streaming fd writes, Unix file mode (`0x0314` / `0o100644`), duplicate path and ZIP32 limit checks, `.env` secret exclusion, built-in full CRC-32 & `inflateRawSync` archive verification, atomic temp-to-dest rename, `--ready-only`/`--source-only`/`--skip-live-build` flags, and `dist/.beta-bundles-manifest.json` source fingerprinting.
- **Download Route (`server.ts`)**: Eliminated `next()` fallthrough to SPA `index.html` (which produced HTML-as-ZIP corruption). Added PKZIP magic-byte & manifest freshness validation, single-flight on-demand rebuild per archive, `application/zip` + `attachment` + `no-store` + `nosniff` + `ETag` headers, and explicit HTTP `503` JSON errors on failure.


## 53. Universal PKZIP 2.0 Compatibility Hardening & Cache-Busting Fix (`v0.1.2 Beta`)

- **Archive Format v2 (`scripts/build-beta-bundles.mjs`)**: Emits explicit directory entries (`/`-terminated, `STORED`, `crc=0`, DOS dir attr `0x10`), uses universal MS-DOS PKZIP 2.0 metadata (`versionMadeBy=0x0014`, `extAttr=0x10` dir / `0x20` file), sets UTF-8 flag `0x0800` only when non-ASCII bytes are present (`0x0000` for pure ASCII), orders root dir + `index.html` + `VERSION.txt` first and dotfiles (`.htaccess`) last, enforces exact EOCD tail and full LFH-vs-CD header parity inside `verifyZipArchive`, and writes `archiveFormatVersion: 2` to `dist/.beta-bundles-manifest.json`.
- **Entry HTML & Delivery (`index.html`, `server.ts`, `Landing_Page/index.tsx`)**: Normalized `<meta charset="utf-8" />` and removed nonexistent `/vite.svg` favicon ref; `server.ts` enforces `archiveFormatVersion === 2` and serves archives with `res.sendFile` (`acceptRanges: false`, `etag: false`, `dotfiles: "allow"`, `no-store` headers); `Landing_Page/index.tsx` appends `?v=<version>&fmt=2` to relative archive download URLs so browsers bypass stale cached HTML responses.
- **Asset Note**: Forensic inspection verified `Assets/Images/Opossum_Ride_Illustration.png` is valid JFIF JPEG data (`1376×768`, `ffd8ffe0...ffd9`) saved under a `.png` extension; preserved untouched awaiting author direction.


## 54. Chrome OS Preview-Iframe Cookie-Wall Download Fix (`v0.1.2 Beta`)

- **Forensic Diagnosis**: The user's `11 KB` file on Chrome OS matched `/__cookie_check.html` (`10,980` bytes, `text/html`) returned via `302` by the preview hosting proxy when top-level `<a download>` omitted partitioned iframe auth cookies — completely bypassing `server.ts` (which serves the real `2,043,116`-byte Ready-To-Play ZIP and `9,280,075`-byte Ad-Free Source ZIP).
- **Fix (`src/System/UI/Landing_Page/index.tsx`)**: Added `handleArchiveDownload` for same-origin builds: calls `fetch(url, { credentials: "same-origin", cache: "no-store" })`, rejects `text/html`/`application/json`/non-OK responses, verifies PKZIP header magic and EOCD trailer signature in memory, and triggers download from a verified `Blob({ type: "application/zip" })` object URL with live `role="status"` feedback (keeping native `href`/`download` attributes intact for external offline builds and accessibility).


## 55. Direct `file://` Offline Bundle Playback Fix (`v0.1.2 Beta`)

- **Root Cause**: Chrome OS blocks `<script type="module" crossorigin>` and `modulepreload` when opening extracted HTML files directly via `file://` (origin `'null'` CORS policy).
- **Offline Build Pipeline (`scripts/build-beta-bundles.mjs`)**: Added `runOfflineBundleBuild` using Vite's programmatic `build()` API (`configFile: false`, `mode: 'production'`, `format: 'iife'`, `inlineDynamicImports: true`, `cssCodeSplit: false`, `modulePreload: false`) so all app code and dynamic chunks compile into one classic `Assets/JS/index.js` bundle compatible with direct `file://` execution. Rewrites packaged `index.html` to remove `crossorigin`, `modulepreload`, and `type="module"`, loads `<script defer src="./Assets/JS/index.js"></script>`, strips local query strings, and asserts zero `type="module"`/`crossorigin`/`modulepreload`/`import.meta`. Bumped `ARCHIVE_FORMAT_VERSION` to `3` (`server.ts`, `Landing_Page/index.tsx`). `PhysicsWasmBridge` already degrades safely to 64-bit float JS math when `/Assets/Web_Assembly/index.wasm` cannot be fetched over `file://`.


## 56. Offline Bundle Production JSX Runtime Fix (`v0.1.2 Beta`)

- **Root Cause**: `viteBuild` inside `scripts/build-beta-bundles.mjs` emitted `jsxDEV` calls when inherited `process.env.NODE_ENV` was not `'production'`, crashing with `TypeError: d.jsxDEV is not a function` against React's production runtime.
- **Fix**: Set `process.env.NODE_ENV = 'production'` around `viteBuild` (restored in `finally`), configured `esbuild: { jsx: 'automatic', jsxDev: false }` and `react({ jsxRuntime: 'automatic' })`, added an automated assertion blocking `jsxDEV` in `Assets/JS/index.js`, and bumped `ARCHIVE_FORMAT_VERSION` to `4` (`server.ts`, `Landing_Page/index.tsx`).


## 57. Offline Ad-Free ZIP Navigation & Footer Link Removal (`v0.1.2 Beta`)

- **Strict Separation (`src/System/UI/Landing_Page/index.tsx`)**: Introduced `isOfflineAdFreeZipBuild` (true only when `__OPOSSUM_AD_FREE_BUILD__ === true` or opened via `file:`). Conditionally hides `<nav id="Navigation">` (links + search) and the footer `Useful Links` list (`#Footer_Links`) exclusively in the offline ad-free ZIP build, adding `mb-6` on `<header>` and `md:justify-end` on `<footer>` for clean spacing. The server-hosted version (`http:`/`https:` with `__OPOSSUM_AD_FREE_BUILD__ === false`) retains all navigation and footer links unchanged. Bumped `ARCHIVE_FORMAT_VERSION` to `5` (`scripts/build-beta-bundles.mjs`, `server.ts`, `?fmt=5`).


## 58. Mixed-Snapshot Recovery & Full Scientific AI Reconciliation (`v0.1.2 Beta`)

- **Context**: Container wake-up restored `4,354` files from same-repo commit `be147b66` alongside the partial `origin/main` branch (`1,692` files), producing `65` TypeScript/Vite errors across `10` files.
- **Restored Modules**: `src/Arena/CanonicalArenaRegistry.ts`, `src/System/Engine/Science/WebAssembly/SpatialPhysicsWasm.ts`, `src/System/AI/In-Game/Category/Animal/Moose/Thermodynamics.ts`, `Surface_Acoustics.ts`, `index.ts`, and `Individuals/{types,Angelica,Balthazar,Darrell,Ethan,Omarosa,Payton,Rebecca,Susanna_Belili}.ts`.
- **Reconciled Exports & Contracts**: `Balthazar/index.tsx` (`BalthazarMooseGeneral`, `drawBalthazar3D`, `drawBalthazarPolygons`), `Tristan/index.tsx` (`TristanSoundSynthesizer`, `tristanSoundSynthesizer`), `Moose_and_Monkeys_Not_Included_In_the_Garden` (`isMooseAllowedInPlace`, `isMonkeyAllowedInPlace`, optional `levelName` on `isMooseHotspotLevel`), `Monkey/General/index.tsx` (`classifyMonkeyBiome`, `INDIVIDUAL_MONKEY_AI_REGISTRY`, `resolveIndividualMonkeyAI`, `MonkeyAIController.updateMountedMonkeyAI`, `MonkeyAIController.updateLooseMonkeyAI`), `Spawner/index.tsx` (desert-adapted loose monkeys), `Copyleft_Enforcement/General/index.tsx` (`mooseOpponentBoostMultiplier: 1.5`), and `GeminiManager.getQuotaStatus()` (rolling 60s RPM window, `retryAfterSec`, `nextMinuteWindowRecoverySec`, `healthStatus`, `healthLabel`, `keyBadge`, `rpd`, `rpm`).
- **Verification**: `npx tsc --noEmit` exits `0`; `verify_moose_monkey_ai.ts` passes all assertions.


## 59. Lossless Flattening of 8 Jack Opossums, Monkeys, Moose & `System/Visuals/Animations` (`v0.1.2 Beta`)

- **Scope (`202` nested `.ts`/`.tsx` files -> `25` single `index.tsx` files)**:
  - **8 Jack Opossums** (each retains its folder + `README.md`): `Drake_Kone_Reynolds` (15->1), `Rudy_Kone-Reynolds` (13->1), `Eugene_Rose` (13->1), `Arnold_Rose` (7->1), `Melvin_Qin` (6->1), `Safford_Chin` (6->1), `Ivan_Opossum` (7->1), `Isaac_Opossum` (7->1).
  - **Monkeys** (folders retained): `Colt_Gray` (10->1), `Jared_Andrews` (7->1), `Kendra_Curtis` (12->1), `Animations` (6->1), `General` (11->1).
  - **Moose** (folders + `README.md`/`LICENSE.md` retained): `Angelica` (4->1), `Balthazar` (12->1), `Darrell` (4->1), `Ethan` (4->1), `Joseph` (12->1), `Omarosa` (4->1), `Payton` (4->1), `Rebecca` (4->1), `Susanna-Belili` (4->1), `Tristan` (19->1), `Wild_White` (7->1).
  - **`src/System/Visuals/Animations`** (40->1 `index.tsx`, keeping `C_Plus_Plus/BoneSimdKernel.hpp`, `Python/StrideOptimizerKernel.py`, `Rust/FrameArenaAllocator.rs`).
- **Integrity**: Rewrote `62` external deep imports across `20` files; registered all `25` folders in `scripts/server-sentinel.js` to block orphan resurrection on wake-up; zero duplicate stems, zero cycles, zero TS errors.




## 60. Multi-Platform Offline Distribution System (`v0.1.2 Beta`, `main` Branch)
- **Ported & Adapted from Stable Edition**: `vite.offline.config.ts`, `dos/`, `linux/`, `scripts/export-dos-data.ts`, `scripts/verify-offline-8-tests.ts`, `.github/workflows/actions.lock` (`v0.0.3`), `.github/README.md`, `.github/workflows/README.md`, upgraded `typecheck-and-build.yml` & `build-and-deploy.yml`, and all 6 `distro-*.yml` workflows (`distro-offline-web.yml`, `distro-chromeos.yml`, `distro-linux-appimage-deb.yml`, `distro-debian-and-mint-iso.yml`, `distro-freedos-iso.yml`, `distro-everdrive.yml`).
- **Beta Edition Adaptations**:
  - Branch triggers on all 6 `distro-*.yml` workflows updated to `main`, `Beta`, `Stable` (+ `workflow_dispatch`).
  - Version fallbacks and native FreeDOS/Linux version constants aligned to `0.1.2-beta` (`VERSION.txt`: `0.1.2 Beta`).
  - `vite.offline.config.ts` forces `__OPOSSUM_AD_FREE_BUILD__ = true` so `Landing_Page` omits `#Navigation` and `#Footer_Links` offline while retaining them in server `dist/`.
  - `package.json` adds `build:offline`, `export:dos-data`, `build:linux-native`, and `test:offline-8` while preserving `build:bundles` and all existing dependencies.
  - `.gitignore` excludes generated `dist-offline/`, `dos/build/`, and `linux/build/`.
- **Live Verification**: `export:dos-data` (`8` riders, `24` opossums, `107` arenas), `build:offline` (classic IIFE `dist-offline/`), `make -C dos host-test`, `make -C linux all` + `--verify`, `test:offline-8` (`8/8 PASSED`), and `actions.lock` coverage (`8/8` workflows).
