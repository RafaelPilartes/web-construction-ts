# 0001 · Model the house in code

**Status:** accepted

**Context.** The build animation needs every part of the house (footings, slabs, columns, walls, roof, interiors) as a
separate, named object that can appear, rise and change material. Stock models rarely split that way, and their
licences and file sizes vary.

**Decision.** Model the house, street and garden in code in `src/scene/parts/`, sized from one layout file
(`constants/houseLayout.constant.ts`).

**Consequences.** Every part is addressable by name for the timeline and the exploded view; there are no third-party
3D licences; the bundle carries geometry code, not meshes. The look is deliberately simple (low-poly), and changing
the house means editing code, not a file in a 3D tool.
