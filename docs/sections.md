# Section blocks (phase 2)

Block layout of every section, drawn before any effect was added.
Desktop is 1440 px and phone is 390 px. `[3D]` means the fixed scene behind the page shows through.

## 1–6 · Build stops (phase 1, unchanged)

```
desktop                                   phone
┌───────────────────────────────────┐     ┌─────────────┐
│ logo                     PT|EN    │     │ logo  01/06 │
│                                   │     │             │
│ kicker                            │     │    [3D]     │
│ TITLE          [3D house]   rail  │     │             │
│ body                              │     │┌───────────┐│
│                                   │     ││ text card ││
└───────────────────────────────────┘     │└───────────┘│
                                          └─────────────┘
```

## 7 · "A tua casa": interactive model

The camera leaves the living room and frames the finished house. The model can be rotated by dragging.

```
desktop                                   phone
┌───────────────────────────────────┐     ┌─────────────┐
│ kicker · TITLE                    │     │ TITLE       │
│ one-line help                     │     │ help        │
│                                   │     │   [3D]      │
│        [3D drag surface]          │     │ drag (x)    │
│                                   │     │             │
│ ┌ Fachada ─────┐ ┌ Luz ─┐ ┌Vista┐ │     │┌───────────┐│
│ │ ● ● ●        │ │dia|noite│ │expl.│ │     ││ controls  ││
│ └──────────────┘ └──────┘ └─────┘ │     │└───────────┘│
│                       −  +  ⟲     │     │  − + ⟲      │
└───────────────────────────────────┘     └─────────────┘
```

From here down the page is opaque, so the scene stops rendering once it is covered.

## 8 · Serviços

```
┌───────────────────────────────────┐     ┌─────────────┐
│ kicker                            │     │ kicker      │
│ TITLE (2 lines)      intro text   │     │ TITLE       │
│───────────────────────────────────│     │ intro       │
│ 01 Construção │ 02 Remodelação    │     │ ─ 01 ─────  │
│    text       │    text           │     │ ─ 02 ─────  │
│ 03 Projeto    │ 04 Fiscalização   │     │ ─ 03 ─────  │
│    text       │    text           │     │ ─ 04 ─────  │
└───────────────────────────────────┘     └─────────────┘
```

## 9 · Processo (5 steps)

```
┌───────────────────────────────────┐     ┌─────────────┐
│ TITLE                             │     │ TITLE       │
│ ①──②──③──④──⑤  (line draws in)    │     │ ①│ text     │
│ txt txt txt txt txt               │     │ ②│ text     │
└───────────────────────────────────┘     │ ③│ ...      │
                                          └─────────────┘
```

## 10 · Obras (3 concepts)

```
┌───────────────────────────────────┐     ┌─────────────┐
│ TITLE            [CONCEITO] note  │     │ TITLE       │
│ ┌────────┐ ┌────────┐ ┌────────┐  │     │ ┌─────────┐ │
│ │ image  │ │ image  │ │ image  │  │     │ │ image   │ │
│ └────────┘ └────────┘ └────────┘  │     │ └─────────┘ │
│ CONCEITO   CONCEITO   CONCEITO    │     │ CONCEITO ×3 │
│ name/desc  name/desc  name/desc   │     └─────────────┘
└───────────────────────────────────┘
```

## 11 · Materiais

```
┌───────────────────────────────────┐     ┌─────────────┐
│ TITLE / intro                     │     │ TITLE       │
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐       │     │ ┌───┐ ┌───┐ │
│ │cal │ │lat.│ │mad.│ │bet.│       │     │ │   │ │   │ │
│ └────┘ └────┘ └────┘ └────┘       │     │ └───┘ └───┘ │
│ name · where it is used           │     │ ┌───┐ ┌───┐ │
└───────────────────────────────────┘     └─────────────┘
```

## 12 · Orçamento (visual only)

```
┌───────────────────────────────────┐     ┌─────────────┐
│ TITLE           │ [form fields]   │     │ TITLE       │
│ text            │ [type ▾][area]  │     │ form        │
│ demo notice     │ [message]       │     │ notice      │
│                 │ [Enviar] → note │     │ [Enviar]    │
└───────────────────────────────────┘     └─────────────┘
```

## Footer

```
logo · short line | fictional contacts | concept notice (Rafael Pilartes portfolio)
```
