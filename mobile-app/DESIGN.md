# DESIGN.md - Design Rules & Guidelines

## Absolute Golden Rule
**EVERYTHING being built and edited—including UI elements, components, new functions, forms, dialogs, widgets, tables, cards, badges, buttons, and pages—MUST take the Shadcn Preset (`base-luma` OKLCH design system & official `@/components/ui` primitives) as the single, absolute source of truth.**

## Core Principles
1. **Clean Header Bar**:
   - The top header must ONLY display the shop name **ហាងមាសពេជ្រ ងួនលី** in a larger, prominent font (`text-lg font-black text-foreground`) on the left, and control buttons on the right.
   - **NO left icon**, **NO rate badge**, and **NO extra badges** next to the title.
2. **Icon-Only Bottom Navigation Dock**:
   - The bottom mobile navigation bar must be **ICON ONLY** with **NO text labels**, **NO middle floating action button**, and **NO background bubble highlight**.
   - Active state is indicated solely by the icon turning primary color (`text-primary`).
3. **Clean Card Headers (NO SUBTEXT)**:
   - **STRICTLY NO SUBTEXT OR PARAGRAPH DESCRIPTIONS** underneath card titles, headers, or section banners across the ENTIRE application. All card titles, headers, and module titles must be clean, bold, direct, and text-only without subtext paragraphs underneath.
4. **No Unnecessary Header Icons**:
   - Do NOT include decorative icons (such as package box icons or red accent icons) next to section titles and headers. Keep section headers clean, minimal, and direct with text only.
5. **Typography & Font**:
   - All text across the entire application must use the **Kantumruy Pro** font (`Kantumruy_Pro` from `next/font/google`) for 100% beautiful Khmer and numerical typography rendering.
6. **Uniform Metric Card Alignment**:
   - In side-by-side metric cards (e.g. 2-column grid), the title header container must have a fixed height (e.g. `h-5 flex items-center`) so that all metric numbers (`1,248.50g` and `$38,450.00`) align horizontally at the **exact same vertical baseline** regardless of line wrapping.
   - Bottom metadata dividers and indicators must also align at the exact same bottom position across adjacent cards.
7. **No Text Overflow on Mobile**:
   - Ensure rate cards and numeric displays fit comfortably inside the mobile viewport without text wrapping or spilling out. Use 2x2 grids (`grid-cols-2`) for 4-item stats to prevent cramped columns.
8. **Shadcn Preset as Source of Truth**:
   - Everything (UI, components, functions, pages) must use Shadcn OKLCH color tokens (`bg-primary`, `text-primary-foreground`, `bg-card`, `border-border`) and official Shadcn UI primitives (`Card`, `Button`, `Badge`, `Table`, `Dialog`, `Input`, `Select`) as the single source of truth.
9. **No Redundant Outer Card Wrapping (No Card-in-Card)**:
   - NEVER wrap a list of Card items inside another useless outer `<Card>`. Cards must sit cleanly directly on the section grid/container without double card borders, double card padding, or nested border containers.
10. **Maximum 2 Cards Per Row on Mobile Screens**:
   - ALWAYS restrict grid layouts to a MAXIMUM of 2 cards per row on mobile screens (`grid-cols-2 max`). NEVER attempt 3 or 4 columns per row on mobile viewports as this squishes text, causes horizontal clipping, and forces truncated `...` numbers.
