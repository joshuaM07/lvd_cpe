# LVD Curepipe · Studio survey, 23 December 2026

This is a visual reconstruction for review. The room has no measured baseline yet. Model units are approximate metres. The strip of black desks sits at ground level under the gallery on the audience's right when facing the stage. The stage is toward positive Z. The operators face positive X.

## Video coverage

All five clips decoded at 25 fps with contiguous zero-based frame indices. The review used a 320 × 240 pass over every frame for motion and edge changes, contact sheets and larger views of selected frames for matching landmarks. The camera track interpolates estimated viewpoints. There is no solved camera calibration.

| Clip | Frames | Landmarks used |
| --- | ---: | --- |
| 1000592896 | 636 | 0–80 double doors and end panel, 175–225 rack, 250–300 covered mixer and computer, 325–400 tiled pillar, 425–475 switcher and tripod sightline, 530–635 laptop |
| 1000592897 | 6,281 | 2400 gallery toward stage, 2540–3210 upper enclosure, 4877–4883 stage–studio–door alignment from across the hall, 5390 rear area |
| 1000592898 | 387 | Foyer and glazed entrance |
| 1000592899 | 1,061 | Arrival and canopy |
| 1000592900 | 451 | Driveway and gate |
| Total | 8,816 | |

## Checks for the next survey

- Measure double-door width, pillar centre to door jamb and desk end to stage edge. Photograph both ends of the partition in one continuous pass.
- Confirm counter lengths, gallery height, row counts, stair openings and exact locations of the tripods. The rear upper enclosure has no assigned equipment role.
- Identify both laptop roles, the recording machine, mixer variant and port labels. The visible controls are schematic. Cable paths, technical functions and connection endpoints are provisional. Never use the demonstration paths for electrical work.
- The roof-off view provisionally aligns the 28 by 17.8 hall with the broad dark roof, matching the side entrance to the glazed wing. Verify the stage end, entrance centreline and a common corner before using this for lengths. The site uses 8 pixels per metre on the wider aerial.

Edit building.txt for the hall, booth.txt for the desks, site.txt for exterior geometry, views.txt for the cameras, and network() in index.html for wire anchors. Bump the service worker cache version after changes. Source video and audio are excluded from the deployment.


## View references

- The narrow approach and blue double gate follow 2900. The gate is at the opposite end from the parking area.
- The curb, tropical planting and stepped front wall follow 2899 at 00:04–00:24. The entrance glazing, ribbed canopy and striped pavers follow 00:28–00:41.
- The outlined plot follows the wide aerial. Stall lines, water tank and forecourt planting use the tighter aerial. The neighbouring lots are omitted. Roof details, side walls, hidden faces and planting are simplified.
- The model is the opening screen. Tap the title to choose a view or the roof control to inspect the ground level. The field log, X32 patch list, signal editor and troubleshooting guide are under Tools. The three-dot menu holds import, export and print.

## Equipment references, version 8.0

These are original 3D reconstructions. Dimensions come from product drawings. Placements, finishes, labels and control states are illustrative. No vendor mesh, private recording or photograph is embedded.

- [Full-size Behringer X32](https://www.behringer.com/en/products/0603-ACE) and [manual, page 73](https://cdn-media.empowertribe.com/2f4ea7e0bddc49fcb0880c598930ae2f/X32_M_EN.pdf#page=73). The reference footprint is 900.23 × 527.05 mm. The 16 input strips, 8 bus/DCA strips, main fader and display bridge are modelled separately. The cover in 2896 obscures the installed model. Confirm the variant before using this footprint.
- [ATEM Mini Pro](https://www.blackmagicdesign.com/products/atemmini/techspecs). The four large sources and record/stream section in 2901 match the Pro family. The ISO suffix, connected inputs and labels need a closer look. Rear ports on both decks show approximate groups. They do not establish a patch.
- The computer, monitors, receivers, tripods, cameras, stage instruments, router and other unverified items are visual approximations. Confirm each make and model from a readable nameplate. Never infer a cable from a display or LED state.

Open /#x32 and /#atem to inspect the control surfaces, or /#mixer and /#video for their surroundings. Use surfaces.txt for the physical deck geometry and printing. The panel canvas is generated offline in the browser. WebGL uses a depth pass for contact shadows. The fallback reads the same panel with perspective-correct texture coordinates.

## Next capture

1. With the operator present, take a square overhead photograph of each uncovered deck with all edges visible. Add one from a low front corner showing the slope. Include the model suffix.
2. Photograph the backs without unplugging or moving equipment. Include a wide shot and overlapping close-ups with port names and cable labels visible. Keep passwords, QR codes, serial numbers and faces out of frame.
3. For each remaining item, photograph it in place and then close enough to read the make and model. Pair both ends of a cable with one identifier.
4. From the double doors take a slow continuous pass along the desks to the rack and back, then along the hall side of the partition. Keep the same 1× lens, plenty of overlap and steady lighting. Include floor and ceiling joins. Record one measured distance between visible landmarks, ideally the counter length from tiled pier to end wall.
