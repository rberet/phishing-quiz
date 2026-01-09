# 🍎 Apple-Style Unified Design DNA (Full Version)

This document merges **UI_STYLE_DNA.md** (philosophy & examples) and **UNIFIED_UI_STYLE_DNA.md** (technical implementation).  
It contains the full Apple-inspired visual philosophy, all gradient colors, Tailwind utility classes, and ready-to-apply patterns.  
No information was omitted — duplicates are merged where possible, keeping both examples and references.

---

# 🎨 Original Apple-Style Design Philosophy & Examples

# UI Style DNA - Ariona Study Abroad Application

**Complete Design System Reference** | _Apple-Inspired Minimalist Design Language_

---

## 🎨 Design Philosophy

### Core Principles

1. **Minimalism First** - Clean, uncluttered interfaces with purposeful whitespace
2. **Apple-Inspired** - Refined, elegant, sophisticated visual language
3. **Glass Morphism** - Subtle transparency and backdrop blur for depth
4. **Gradient Accents** - Strategic gradients for hierarchy and emphasis
5. **Consistent Typography** - `font-normal` weight throughout
6. **Smooth Interactions** - Subtle transitions for professional feel

---

## 🎨 Color System

### Primary Gradients

**Blue (Primary Brand)**

```css
from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400
```

**Status Gradients**

- Success: `from-emerald-500 to-green-500`
- In Progress: `from-blue-600 to-blue-500`
- Warning: `from-amber-500 to-yellow-500`
- Error: `from-red-500 to-rose-500`
- Review: `from-purple-500 to-violet-500`
- Default: `from-gray-500 to-slate-500`

**Fancy Card Gradients**

- Progress: `from-amber-500 to-orange-600`
- Details: `from-blue-600 to-indigo-700`
- Student: `from-emerald-600 to-teal-700`
- Messages: `from-purple-600 to-violet-700`
- Tasks: `from-cyan-500 to-blue-600`
- Notifications: `from-rose-500 to-pink-600`
- Files: `from-teal-600 to-cyan-700`

### Neutral Colors

**Light Mode**

```css
text-gray-900          /* Primary text */
text-gray-600          /* Secondary text */
text-gray-500          /* Muted text */
bg-white/60            /* Glass background */
border-gray-200/50     /* Glass border */
```

**Dark Mode**

```css
dark:text-gray-100     /* Primary text */
dark:text-gray-400     /* Secondary text */
dark:bg-slate-900/60   /* Glass background */
dark:border-gray-800/50 /* Glass border */
```

---

## ✍️ Typography

### Font Weights

```css
font-normal            /* 400 - Use everywhere (default) */
font-medium            /* 500 - Data values only */
font-light             /* 300 - Gradient cards only */
Don't use font-bold or font-semibold anywhere!
```

### Type Scale

````css
/* Page Title */
text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100

/* Section Heading */
text-xl font-normal text-gray-900 dark:text-gray-100

/* Card Title */
text-lg font-normal text-gray-900 dark:text-gray-100

---

## 📊 Statistic Cards (Key Metrics)

Use this pattern for analytics KPI blocks across Admin and Parent dashboards.

### Card Shell
```tsx
<Card className="group overflow-hidden border-0 bg-white/80 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl dark:bg-gray-800/80">
  <CardContent className="p-6">
    {/* content */}
  </CardContent>
  {/* Never use CardHeader in KPI tiles; place content in CardContent */}
</Card>
````

### Icon Container

```tsx
<div className="rounded-xl bg-linear-to-br from-[color]/20 to-[color2]/20 p-3 transition-all duration-300 group-hover:from-[color]/30 group-hover:to-[color2]/30">
  <Icon className="h-7 w-7 text-[iconColor] transition-transform duration-300 group-hover:scale-110" />
</div>
```

### Typography

```css
/* Label */
text-sm text-gray-600 dark:text-gray-400

/* Value */
text-2xl font-light text-gray-900 dark:text-gray-100

/* Meta row (dot + text) */
text-xs text-gray-500 dark:text-gray-400
```

### Meta Row (dot)

```html
<span class="mr-1.5 h-1.5 w-1.5 rounded-full bg-[color]"></span>
```

### Inline Progress (optional)

```tsx
<div className="mt-1">
  <div className="mb-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
    <div
      className="h-full rounded-full bg-linear-to-r from-[color] to-[color2]"
      style={{ width: `${value}%` }}
    />
  </div>
  <p className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
    <span className="inline-flex rounded-full bg-linear-to-br from-[color]/20 to-[color2]/20 p-1">
      <Target className="h-4 w-4 text-[color]" />
    </span>
    Helper text
  </p>
</div>
```

### Do / Don't

- Use `border-0`, glass background, and hover lift as above
- Use `font-light` for the value
- Keep labels secondary and values primary
- Avoid outline variants inside KPI tiles

This spec is the source of truth for statistic cards used in `app/admin/analytics/page.tsx` and `app/parent/analytics/page.tsx`.

### Gradient KPI Tiles

Use for colorful metric tiles (applications pages). Solid gradient background with white text.

```tsx
<Card className="overflow-hidden border-0 bg-linear-to-br from-[color] to-[color2] text-white shadow-lg">
  <CardContent className="p-6">
    <div className="flex items-center gap-4">
      <div className="rounded-xl bg-white/20 p-3 backdrop-blur-xs">
        <Icon className="h-6 w-6" />
      </div>
      <div className="space-y-0.5">
        <p className="text-sm font-light text-white/80">Label</p>
        <div className="flex items-baseline gap-1">
          <p className="text-3xl font-light">Value</p>
          <p className="text-sm text-white/70">Unit</p>
        </div>
      </div>
    </div>
    {/* Optional progress on gradient cards */}
    <div className="mt-4 border-t border-white/20 pt-4">
      <Progress value={percent} className="h-1.5 bg-white/20">
        <div className="h-full rounded-full bg-white" />
      </Progress>
      <p className="mt-1.5 text-xs text-white/80">{percent}% Avg. Progress</p>
    </div>
  </CardContent>
</Card>
```

Color mappings examples:

- Total: `from-blue-600 to-indigo-700`
- In Progress: `from-amber-500 to-orange-600`
- Submitted: `from-purple-600 to-violet-700`
- Decisions: `from-green-600 to-emerald-700`

### Distribution Card (List with inline bars)

Use for status distributions (e.g., Application Status, Student Status).

```tsx
<Card className="overflow-hidden border-0 bg-white/60 shadow-xs backdrop-blur-xl dark:bg-slate-900/60">
  <CardHeader className="pb-2">
    <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
      <div className="rounded-xl bg-linear-to-br from-[color]/20 to-[color2]/20 p-2">
        <Icon className="h-5 w-5 text-[color]" />
      </div>
      Title
    </CardTitle>
    <CardDescription className="text-gray-600 dark:text-gray-400">
      Subtitle
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="mt-2 space-y-4 rounded-xl border border-gray-100 bg-white/50 p-4 backdrop-blur-xs dark:border-gray-700 dark:bg-gray-800/50">
      {/* Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-linear-to-r from-[color] to-[color2]" />
          <span className="text-sm font-normal text-gray-900 dark:text-gray-100">
            Label
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-normal text-gray-900 dark:text-gray-100">
            Count
          </span>
          <div className="h-2.5 w-32 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
            <div
              className="h-full bg-linear-to-r from-[color] to-[color2]"
              style={{ width: `{{percent}}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  </CardContent>
</Card>
```

### Progress Summary Card

Use for single-metric progress (e.g., Task Completion, Average Progress).

```tsx
<Card className="overflow-hidden border-0 bg-white/60 shadow-xs backdrop-blur-xl dark:bg-slate-900/60">
  <CardHeader className="pb-2">
    <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
      <div className="rounded-xl bg-linear-to-br from-[color]/20 to-[color2]/20 p-2">
        <Icon className="h-5 w-5 text-[color]" />
      </div>
      Title
    </CardTitle>
    <CardDescription className="text-gray-600 dark:text-gray-400">
      Subtitle
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Completed</span>
        <span className="font-normal text-gray-900 dark:text-gray-100">
          {{ percent }}%
        </span>
      </div>
      <div className="mb-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
        <div
          className="h-full rounded-full bg-linear-to-r from-[color] to-[color2]"
          style={{ width: `{{percent}}%` }}
        />
      </div>
    </div>
  </CardContent>
</Card>
```

---

## 🔒 Mandatory Typography Rules

- Do not use `font-bold` or `font-semibold` anywhere in the project.
- Default to `font-normal` everywhere.
- Use `font-medium` only for data values when necessary.
- Use `font-light` only inside gradient cards.

/_ Body Text _/
text-sm text-gray-600 dark:text-gray-400

/_ Labels _/
text-sm font-medium text-gray-600 dark:text-gray-300

````

---

## 📐 Spacing & Layout

### Container & Sections
```css
px-4 sm:px-6 lg:px-8 py-2    /* Container padding */
space-y-6                     /* Section spacing */
gap-3                         /* Icon to text */
gap-4                         /* Card grids */
````

### Grid Layouts

```css
grid gap-4 sm:grid-cols-2 lg:grid-cols-4    /* Stats (4 col) */
grid gap-4 sm:grid-cols-2 lg:grid-cols-3    /* Cards (3 col) */
grid gap-4 sm:grid-cols-2                   /* Two column */
```

---

## 🧩 Components

### Buttons

#### 🔘 Button System – AI Coding Rules (Light & Dark Mode)

> This section is for AI-assisted coders (Windsurf / Claude / ChatGPT, etc.).  
> **Rule:** Wherever a clickable action is implemented (`<button>`, clickable `<a>`, or element with `onClick`), use one of the button variants below.  
> Do **not** invent new Tailwind button styles.

---

##### 1. Base button pattern (required for ALL buttons)

Every button **must** include this base pattern (either directly in `className` or via composition):

```tsx
/* Base button – always include these classes */
className="
  inline-flex items-center justify-center gap-2
  rounded-lg px-4 py-2.5 text-sm font-normal
  transition-colors transition-shadow duration-200
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950
"
```

- Ne dodavati `font-bold` ili `font-semibold` na buttone.
- Radius, padding, transition i focus ring **moraju** uvijek biti isti.

---

##### 2. Primary action button (default call-to-action)

Koristi za glavnu akciju (submit, save, continue, etc.).

```tsx
/* Primary brand button – light & dark */
className="
  inline-flex items-center justify-center gap-2
  rounded-lg px-4 py-2.5 text-sm font-normal
  bg-linear-to-r from-blue-600 to-blue-500
  hover:from-blue-500 hover:to-blue-400
  text-white border-0 shadow-xs
  transition-colors transition-shadow duration-200
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950
"
```

**AI pravila:**

- Ako je button glavna akcija na ekranu → koristi upravo ovaj pattern.
- Ne dodavati bijeli obrub (`border-white`) u dark modu.

---

##### 3. Outline button (sekundarna akcija)

Za sekundarne akcije (Cancel, Back, Less important).

```tsx
/* Outline button – secondary action */
className="
  inline-flex items-center justify-center gap-2
  rounded-lg px-4 py-2.5 text-sm font-normal
  border border-gray-200 dark:border-gray-700
  bg-transparent dark:bg-transparent
  text-gray-900 dark:text-gray-100
  hover:bg-gray-100 dark:hover:bg-gray-800
  transition-colors transition-shadow duration-200
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950
"
```

**AI pravila:**

- U dark modu **nikad** ne koristiti `border-white` za outline buttone.
- Ako vidiš button sa npr. `border border-white` i crnom pozadinom → zamijeni ga ovim patternom.

---

##### 4. Glass button (subtle, na glass / gradient pozadinama)

Koristi gdje želimo “glassmorphism” dugme na karticama ili headerima.

```tsx
/* Glass button – subtle, on glass/gradient cards */
className="
  inline-flex items-center justify-center gap-2
  rounded-lg px-4 py-2.5 text-sm font-normal
  bg-white/70 dark:bg-gray-700/30
  border border-gray-200/70 dark:border-gray-700/60
  text-gray-900 dark:text-gray-100
  hover:bg-white/90 dark:hover:bg-gray-700/70
  hover:text-gray-900 dark:hover:text-gray-100
  backdrop-blur-xs shadow-xs hover:shadow-md
  transition-colors transition-shadow duration-200
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950
"
```

**Kontrast pravila (vrlo bitno):**

- **Nikad** ne kombinovati `hover:bg-white` sa `text-white` na istom buttonu.
- Za glass buttone u light modu tekst mora biti tamniji (`text-gray-900`), tako da i na skoro bijelom hoveru sve ostaje čitko.

---

##### 5. Ghost / subtle button (link-like actions)

Za vrlo sekundarne akcije (View all, See more, inline actions).

```tsx
/* Ghost button – minimal, link-like */
className="
  inline-flex items-center justify-center gap-2
  rounded-lg px-4 py-2.5 text-sm font-normal
  border border-transparent
  bg-transparent
  text-blue-600 dark:text-blue-400
  hover:bg-blue-50 dark:hover:bg-blue-950/40
  transition-colors transition-shadow duration-200
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2
  focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950
"
```

---

##### 6. Globalna pravila za AI kodera (refaktor postojećeg HTML-a)

Kada AI mijenja postojeći kod ili generiše novi:

1. **Ako vidi `<button>` ili clickable `<a>` bez ovih patterna**  
   → refaktoruj na jednu od gore definisanih varijanti (primary / outline / glass / ghost) na osnovu semantike.

2. **U dark modu:**
   - Ne koristiti `border-white` za buttone.
   - Umjesto toga koristi `dark:border-gray-700` ili `dark:border-gray-600`.
   - Ne koristiti kombinaciju `bg-white` + `text-white` za buttone.

3. **Nema custom improvizacija:**
   - Ne uvoditi nove boje ili gradiente za buttone.
   - Ako je potrebna nova button varijanta → prvo dopuniti ovaj dokument, pa tek onda koristiti.

4. **Kontrast uvijek mora biti očuvan:**
   - Ako je pozadina svijetla (bijela ili skoro bijela) → tekst mora biti taman (`text-gray-900`).
   - Ako je tekst bijel (`text-white`) → pozadina mora biti tamna ili gradijent (kao primary/destructive).

---

**Primary Button**

```tsx
className =
  "bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white border-0 shadow-xs font-normal transition-all duration-200";
```

**Outline Button**

```tsx
className =
  "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100 font-normal transition-colors duration-200";
```

**Glass Button**

```tsx
className =
  "bg-white/70 dark:bg-gray-700/30 backdrop-blur-xs border-gray-200 dark:border-gray-700 hover:bg-white hover:shadow-md hover:border-gray-300 dark:hover:bg-gray-600/50 font-normal transition-all duration-200";
```

**Destructive Button**

```tsx
className =
  "bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white border-0 shadow-xs font-normal transition-all duration-200";
```

### Badges

**Base Pattern**

```css
border-0 shadow-xs font-normal px-2.5 py-1 rounded-full text-xs
```

**Status Badge Examples**

```tsx
/* Success */
className =
  "bg-linear-to-r from-emerald-500 to-green-500 text-white border-0 shadow-xs font-normal px-2.5 py-1 rounded-full text-xs";

/* In Progress */
className =
  "bg-linear-to-r from-blue-600 to-blue-500 text-white border-0 shadow-xs font-normal px-2.5 py-1 rounded-full text-xs";

/* Error */
className =
  "bg-linear-to-r from-red-500 to-rose-500 text-white border-0 shadow-xs font-normal px-2.5 py-1 rounded-full text-xs";
```

### Cards

**Glass Card**

```tsx
className =
  "border border-gray-200/50 dark:border-gray-800/50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs hover:shadow-md transition-all duration-200 rounded-lg";
```

**Gradient Card Pattern**

```tsx
<Card className="overflow-hidden border-0 bg-linear-to-br from-[color] to-[color] text-white shadow-lg">
  <CardContent className="p-6">
    <div className="mb-6 flex items-center gap-4">
      <div className="rounded-xl bg-white/20 p-3 backdrop-blur-xs">
        <Icon className="h-6 w-6" />
      </div>
      <div className="space-y-0.5">
        <p className="text-sm font-light text-white/80">Label</p>
        <p className="text-xl font-light">Value</p>
      </div>
    </div>
  </CardContent>
</Card>
```

---

## Gradient Cards System

### When to Use Gradient Cards

Gradient cards should be used strategically for:

1. **Dashboard Statistics** - Key metrics and KPIs
2. **Profile Headers** - User identity and status cards
3. **Feature Highlights** - Important actions or sections
4. **Progress Indicators** - Application/task progress
5. **Call-to-Action Cards** - Clickable navigation cards

### Gradient Card Types

#### 1. **Clickable Stat Cards** (Dashboard)

Used for: Main dashboard statistics that link to detail pages

**Pattern:**

```tsx
<Link href="/target-page" className="group">
  <Card className="from-[color]-500 via-[color]-600 to-[color]-700 relative cursor-pointer overflow-hidden border-0 bg-linear-to-br text-white shadow-lg transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow-xl">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
      <CardTitle className="text-[color]-50 text-sm font-normal">
        Title
      </CardTitle>
      <Icon className="text-[color]-100 h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
    </CardHeader>
    <CardContent>
      <div className="text-3xl font-light">Value</div>
      <p className="text-[color]-100/80 mt-1 text-xs">Description</p>
    </CardContent>
  </Card>
</Link>
```

**Color Schemes:**

- **Blue** (`from-blue-500 via-blue-600 to-blue-700`): Students, Primary metrics
- **Emerald** (`from-emerald-500 via-emerald-600 to-emerald-700`): Applications, Success
- **Amber** (`from-amber-500 via-amber-600 to-amber-700`): Documents, Warnings
- **Purple** (`from-purple-500 via-purple-600 to-purple-700`): Admissions, Special status
- **Cyan/Teal** (`from-cyan-500 via-teal-500 to-blue-600`): Tasks, Actions
- **Indigo** (`from-indigo-500 via-indigo-600 to-indigo-700`): Files, Data

**Key Features:**

- `group` class on Link for coordinated hover effects
- `hover:scale-[1.02]` for subtle lift effect
- `transition-all duration-200 ease-out` for smooth animations
- Icon scales on hover: `group-hover:scale-110`
- Text uses lighter shades: `text-[color]-50`, `text-[color]-100`

#### 2. **Profile Header Cards**

Used for: Student/user profile identity cards

**Pattern:**

```tsx
<Card className="relative overflow-hidden border-0 bg-linear-to-br from-blue-600 via-purple-600 to-pink-600 shadow-2xl">
  <div className="absolute inset-0 bg-black/20 backdrop-blur-xs" />
  <CardContent className="relative p-8 text-center text-white">
    <Avatar className="mx-auto mb-4 h-24 w-24 shadow-xl ring-4 ring-white/30">
      <AvatarImage src={profileImage} />
      <AvatarFallback className="bg-linear-to-br from-blue-500 to-purple-500 text-sm text-white">
        {initials}
      </AvatarFallback>
    </Avatar>
    <h2 className="mb-1 text-2xl font-light">{name}</h2>
    <p className="mb-4 text-sm text-white/80">{email}</p>
    <Badge className="border-0 bg-white/20 text-white backdrop-blur-xs">
      {status}
    </Badge>
  </CardContent>
</Card>
```

**Key Features:**

- Multi-color gradient: `from-blue-600 via-purple-600 to-pink-600`
- Overlay layer: `bg-black/20 backdrop-blur-xs` for depth
- Ring on avatar: `ring-4 ring-white/30`
- Glass badge: `bg-white/20 backdrop-blur-xs`

#### 3. **Info Section Cards** (Student Detail)

Used for: Grouped information sections with distinct categories

**Pattern:**

```tsx
<Card className="from-[color]-600 to-[color]-700 overflow-hidden border-0 bg-linear-to-br text-white shadow-lg">
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-white/20 p-3 backdrop-blur-xs">
        <Icon className="h-6 w-6" />
      </div>
      <CardTitle className="text-lg font-normal">{title}</CardTitle>
    </div>
  </CardHeader>
  <CardContent className="space-y-3">
    {/* Content with white/80 text for labels */}
    <div className="flex justify-between">
      <span className="text-sm text-white/70">Label</span>
      <span className="text-sm font-light">Value</span>
    </div>
  </CardContent>
</Card>
```

**Color Schemes by Category:**

- **Personal Info** (`from-blue-600 to-indigo-700`): User data, contact
- **Academic Info** (`from-emerald-600 to-teal-700`): School, grades, GPA
- **Applications** (`from-purple-600 to-violet-700`): Application stats
- **Student Stats** (`from-amber-500 to-orange-600`): Metrics, counts
- **Tasks** (`from-cyan-500 to-blue-600`): Task progress

#### 4. **Progress Cards**

Used for: Application or task progress with visual indicators

**Pattern:**

```tsx
<Card className="overflow-hidden border-0 bg-linear-to-br from-amber-500 to-orange-600 text-white shadow-lg">
  <CardContent className="p-6">
    <div className="mb-6 flex items-center gap-4">
      <div className="rounded-xl bg-white/20 p-3 backdrop-blur-xs">
        <TrendingUp className="h-6 w-6" />
      </div>
      <div className="space-y-0.5">
        <p className="text-sm font-light text-white/80">Application Progress</p>
        <p className="text-3xl font-light">{progress}%</p>
      </div>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-white/70">Overall Progress</span>
        <span className="font-light">{progress}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
        <div
          className="h-full rounded-full bg-white/90 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  </CardContent>
</Card>
```

**Key Features:**

- White progress bar on gradient: `bg-white/20` container, `bg-white/90` fill
- Icon in glass container: `bg-white/20 backdrop-blur-xs`
- Consistent opacity levels: `/80` for labels, `/70` for secondary text

#### 5. **Notification/Alert Cards**

Used for: Important alerts or pending actions

**Pattern:**

```tsx
<Badge className="gap-1.5 border-0 bg-linear-to-br from-amber-500 to-orange-600 px-3 py-1.5 font-normal text-white">
  <AlertCircle className="h-3.5 w-3.5" />
  {count} pending reviews
</Badge>
```

### Gradient Card Placement Rules

#### Dashboard Pages

- **Top Row**: 3-6 clickable stat cards in grid
- **Grid Layout**: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`
- **All cards clickable**: Wrap in `<Link>` component
- **Consistent heights**: Use same padding and content structure

#### Profile Pages

- **Hero Card**: Large gradient card at top (profile header)
- **Info Cards**: 2-3 column grid below hero
- **Grid Layout**: `grid gap-6 lg:grid-cols-3`

#### Detail Pages

- **Progress Card**: Single full-width gradient card for main metric
- **Info Sections**: Grid of category cards (2-3 columns)

### Typography in Gradient Cards

```css
/* Titles */
text-sm font-normal text-[color]-50        /* Card titles */
text-lg font-normal                        /* Section titles */

/* Values */
text-3xl font-light                        /* Large numbers */
text-xl font-light                         /* Medium values */

/* Labels */
text-sm font-light text-white/80           /* Primary labels */
text-xs text-[color]-100/80                /* Secondary labels */
text-sm text-white/70                      /* Muted labels */
```

### Interactive States

```css
/* Hover (for clickable cards) */
hover:scale-[1.02]                         /* Subtle lift */
hover:shadow-xl                            /* Enhanced shadow */
group-hover:scale-110                      /* Icon scale */

/* Transitions */
transition-all duration-200 ease-out       /* Smooth animations */
transition-transform duration-200          /* Icon transforms */
```

### Accessibility Considerations

1. **Contrast**: Always use white text on gradient backgrounds
2. **Hover States**: Clear visual feedback for clickable cards
3. **Focus States**: Ensure keyboard navigation works
4. **Text Opacity**: Use `/80`, `/70` for hierarchy, never below `/60`

### Common Mistakes to Avoid

**Don't**: Use gradient cards for every card
**Do**: Reserve for key metrics and important sections

**Don't**: Mix too many gradient colors on one page
**Do**: Use 3-6 coordinated gradient schemes

**Don't**: Use `font-bold` or `font-semibold` in gradient cards
**Do**: Use `font-light` for values, `font-normal` for titles

**Don't**: Forget hover states on clickable cards
**Do**: Add `group`, `hover:scale`, and icon animations

**Don't**: Use dark text on gradient backgrounds
**Do**: Always use white text with appropriate opacity

### Form Elements

**Glass Input**

```tsx
className =
  "bg-white/70 dark:bg-gray-700/30 backdrop-blur-xs border-gray-200 dark:border-gray-700 hover:bg-white hover:shadow-md hover:border-gray-300 focus:shadow-md focus:border-blue-400 transition-all duration-200 rounded-xl";
```

**Glass Select Trigger**

```tsx
className =
  "rounded-xl border-gray-200 bg-white/70 backdrop-blur-xs hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-700/30 dark:hover:border-gray-600 dark:hover:bg-gray-600/50";
```

### Icons

**Icon Sizes**

```css
h-3 w-3     /* Badge icons */
h-4 w-4     /* Input icons */
h-5 w-5     /* Button icons */
h-6 w-6     /* Header/card icons */
h-8 w-8     /* Large icons */
```

**Icon Container (Header)**

```tsx
<div className="rounded-xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-2.5">
  <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
</div>
```

---

## Patterns

### Page Header

```tsx
<div className="space-y-6 px-4 py-2 sm:px-6 lg:px-8">
  <div className="flex items-center gap-3">
    <div className="rounded-xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-2.5">
      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
    </div>
    <div className="space-y-0.5">
      <h1 className="text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100">
        Page Title
      </h1>
      <p className="text-sm text-gray-600 dark:text-gray-400">Description</p>
    </div>
  </div>
</div>
```

### Loading State

```tsx
<div className="flex h-64 items-center justify-center">
  <div className="space-y-3 text-center">
    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500"></div>
    <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
  </div>
</div>
```

### Error State

```tsx
<div className="flex h-64 items-center justify-center">
  <div className="space-y-4 text-center">
    <div className="inline-flex h-16 w-16 items-center justify-center rounded-xl bg-linear-to-br from-red-500/20 to-pink-500/20">
      <AlertTriangle className="h-8 w-8 text-red-600" />
    </div>
    <h3 className="text-lg font-normal text-gray-900 dark:text-gray-100">
      Error Title
    </h3>
    <p className="mx-auto max-w-md text-sm text-gray-600 dark:text-gray-400">
      Error message
    </p>
    <Button>Try Again</Button>
  </div>
</div>
```

### Data Grid

```tsx
<div className="grid gap-6 md:grid-cols-2">
  <div className="space-y-1">
    <label className="text-sm text-gray-600 dark:text-gray-400">Label</label>
    <p className="font-medium text-gray-900 dark:text-gray-100">Value</p>
  </div>
</div>
```

### Progress Bar

```tsx
<div className="space-y-2">
  <div className="flex items-center justify-between">
    <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
      75%
    </span>
  </div>
  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
    <div
      className="h-full rounded-full bg-linear-to-r from-blue-600 to-blue-500 transition-all duration-300"
      style={{ width: "75%" }}
    />
  </div>
</div>
```

---

## Animations & Transitions

### Transition Classes

```css
transition-all duration-200        /* All properties */
transition-colors duration-200     /* Colors only */
transition-transform duration-200  /* Transform only */
```

### Hover Effects

```css
hover:shadow-md                    /* Card hover */
hover:scale-105                    /* Scale hover */
hover:from-blue-500 hover:to-blue-400  /* Gradient shift */
```

---

## Dark Mode

### Color Mappings

| Element        | Light                | Dark                      |
| -------------- | -------------------- | ------------------------- |
| Primary Text   | `text-gray-900`      | `dark:text-gray-100`      |
| Secondary Text | `text-gray-600`      | `dark:text-gray-400`      |
| Background     | `bg-white/60`        | `dark:bg-slate-900/60`    |
| Border         | `border-gray-200/50` | `dark:border-gray-800/50` |
| Hover BG       | `hover:bg-gray-100`  | `dark:hover:bg-gray-800`  |

---

## Implementation Checklist

When creating/refactoring components:

- [ ] Use `font-normal` for all text (except data values)
- [ ] Apply consistent spacing (`gap-3`, `space-y-0.5`)
- [ ] Include dark mode variants for all colors
- [ ] Add hover states with transitions
- [ ] Use glass morphism for cards
- [ ] Apply consistent icon sizes
- [ ] Include responsive breakpoints
- [ ] Use gradient badges for status
- [ ] Add loading/error states
- [ ] Test in light and dark modes

---

## Quick Reference

### Button Variants

- **Primary**: Blue gradient, white text
- **Outline**: Gray border, hover background
- **Glass**: Transparent with blur, shadow on hover
- **Destructive**: Red gradient
- **Ghost**: Minimal, hover only

### Badge Variants

- **Success**: Green gradient
- **In Progress**: Blue gradient
- **Warning**: Amber gradient
- **Error**: Red gradient
- **Default**: Gray gradient

### Card Variants

- **Glass**: Transparent with blur
- **Solid**: Opaque background
- **Gradient**: Colored gradient with white text

### Spacing Scale

- `gap-1`: 0.25rem
- `gap-2`: 0.5rem
- `gap-3`: 0.75rem (icon-text)
- `gap-4`: 1rem (cards)
- `gap-6`: 1.5rem (sections)

---

**Last Updated:** 2025  
**Version:** 1.0  
**Framework:** Next.js + Tailwind CSS + Radix UI + TypeScript

---

# ⚙️ Unified Technical Implementation System

# Unified Apple-Style Design DNA

## Typography

### Font Weights

```css
font-normal            /* Default for all text */
font-light            /* For gradient card content and values */
font-medium           /* Only for data values when necessary */
```

### Headings & Text

```css
/* Page Title */
text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100

/* Section Heading */
text-xl font-normal text-gray-900 dark:text-gray-100

/* Card Title */
text-lg font-normal text-gray-900 dark:text-gray-100

/* Body Text */
text-sm text-gray-600 dark:text-gray-400

/* Value Text */
text-2xl font-light text-gray-900 dark:text-gray-100

/* Small/Meta Text */
text-xs text-gray-500 dark:text-gray-400
```

## Spacing

### Container & Sections

```css
/* Container padding */
px-4 sm:px-6 lg:px-8 py-2

/* Space between sections */
space-y-6

/* Icon to text spacing */
gap-3

/* Card & element spacing */
gap-4

/* Header content spacing */
space-y-0.5
```

### Content Padding

```css
/* Card padding */
p-6

/* Compact card padding */
p-4

/* Icon container padding */
p-2.5    /* Headers */
p-3      /* Cards */
```

## Colors & Gradients

### Text Colors

```css
/* Primary Text */
text-gray-900 dark:text-gray-100

/* Secondary Text */
text-gray-600 dark:text-gray-400

/* Muted Text */
text-gray-500 dark:text-gray-500

/* White Text (on gradients) */
text-white
text-white/80    /* Secondary white */
text-white/70    /* Muted white */
```

### Primary Gradients

```css
/* Primary Button (Blue) */
from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400

/* Status Gradients */
from-emerald-500 to-green-500    /* Success */
from-blue-600 to-blue-500        /* In Progress/Submitted */
from-amber-500 to-yellow-500     /* Warning/Pending */
from-red-500 to-rose-500         /* Error/Rejected */
from-purple-500 to-violet-500    /* Review */
from-gray-500 to-slate-500       /* Default */
```

### Fancy Card Gradients

```css
from-blue-600 to-indigo-700      /* Applications/Primary */
from-emerald-600 to-teal-700     /* Success/Documents */
from-amber-500 to-orange-600     /* Progress/Warning */
from-purple-600 to-violet-700    /* Special/Communication */
from-cyan-500 to-blue-600        /* Tasks/Action */
from-rose-500 to-pink-600        /* Alert/Notification */
from-teal-600 to-cyan-700        /* Data/Files */
from-slate-600 to-gray-700       /* Neutral/Input */
```

### Background & Borders

```css
/* Glass Background */
bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs

/* Glass Border */
border-gray-200/50 dark:border-gray-800/50

/* Hover Background */
hover:bg-gray-100 dark:hover:bg-gray-800

/* Hover Border */
hover:border-gray-300 dark:hover:border-gray-600
```

## Cards & Containers

### Glass Card Pattern

```css
border border-gray-200/50 dark:border-gray-800/50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs hover:shadow-md transition-all duration-200
```

### Fancy Gradient Card

```css
border-0 shadow-lg bg-linear-to-br from-[color] to-[color] text-white overflow-hidden
```

### Card Content Pattern

```css
<CardContent className="p-6">
  <div className="flex items-center gap-4">
    <div className="rounded-xl bg-white/20 backdrop-blur-xs p-3">
      <Icon className="h-6 w-6" />
    </div>
    <div className="space-y-0.5">
      <p className="text-sm font-light text-white/80">Label</p>
      <p className="text-xl font-light">Value</p>
    </div>
  </div>
</CardContent>
```

### Icon Container

```css
/* Header Icon Container */
rounded-xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-2.5

/* Card Icon Container (on white) */
rounded-xl bg-linear-to-br from-[color]/20 to-[color]/20 p-3

/* Card Icon Container (on gradient) */
rounded-xl bg-white/20 backdrop-blur-xs p-3
```

## Buttons & Interactive Elements

### Button Variants

#### Primary Button

```css
bg-linear-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white border-0 shadow-xs font-normal transition-all duration-200
```

#### Outline Button

```css
border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100 hover:text-gray-900 dark:hover:text-gray-100 font-normal transition-colors duration-200
```

#### Glass Button

```css
bg-white/70 dark:bg-gray-700/30 backdrop-blur-xs border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 hover:bg-white hover:shadow-md hover:border-gray-300 hover:text-gray-900 dark:hover:bg-gray-600/50 dark:hover:border-gray-600 dark:hover:text-gray-100 font-normal transition-all duration-200
```

#### Destructive Button

```css
bg-linear-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white border-0 shadow-xs font-normal transition-all duration-200
```

### Badges

#### Base Badge Pattern

```css
border-0 shadow-xs font-normal px-2.5 py-1 rounded-full text-xs
```

#### Status Badge

```css
bg-linear-to-r from-emerald-500 to-green-500 text-white border-0 shadow-xs font-normal px-2.5 py-1 rounded-full text-xs
```

### Form Elements

#### Glass Input

```css
bg-white/70 dark:bg-gray-700/30 backdrop-blur-xs border-gray-200 dark:border-gray-700 hover:bg-white hover:shadow-md hover:border-gray-300 dark:hover:bg-gray-600/50 dark:hover:border-gray-600 focus:shadow-md focus:border-blue-400 transition-all duration-200
```

#### Select Trigger

```css
rounded-xl border-gray-200 bg-white/70 backdrop-blur-xs hover:border-gray-300 hover:bg-white hover:shadow-md dark:border-gray-700 dark:bg-gray-700/30 dark:hover:border-gray-600 dark:hover:bg-gray-600/50
```

## Layout Patterns

### Grid Layouts

```css
/* Stats Grid (4 columns) */
grid gap-4 sm:grid-cols-2 lg:grid-cols-4

/* Cards Grid (3 columns) */
grid gap-4 sm:grid-cols-2 lg:grid-cols-3

/* Two Column Grid */
grid gap-4 sm:grid-cols-2
```

### Page Header Pattern

```tsx
<div className="flex items-center gap-3">
  <div className="rounded-xl bg-linear-to-br from-blue-500/10 to-cyan-500/10 p-2.5">
    <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
  </div>
  <div className="space-y-0.5">
    <h1 className="text-3xl font-normal tracking-tight text-gray-900 dark:text-gray-100">
      Title
    </h1>
    <p className="text-sm text-gray-600 dark:text-gray-400">Description</p>
  </div>
</div>
```

### Card Header Pattern

```tsx
<CardHeader className="pb-2">
  <CardTitle className="flex items-center gap-3 text-gray-900 dark:text-gray-100">
    <div className="rounded-xl bg-linear-to-br from-[color]/20 to-[color2]/20 p-2">
      <Icon className="h-5 w-5 text-[color]" />
    </div>
    Title
  </CardTitle>
  <CardDescription className="text-gray-600 dark:text-gray-400">
    Subtitle
  </CardDescription>
</CardHeader>
```

## Progress Bars & Data Visualization

### Standard Progress Bar

```tsx
<div className="mb-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
  <div
    className="h-full rounded-full bg-linear-to-r from-blue-600 to-blue-500 transition-all duration-300"
    style={{ width: `${percent}%` }}
  />
</div>
```

### Gradient Card Progress Bar

```tsx
<div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
  <div
    className="h-full rounded-full bg-white"
    style={{ width: `${percent}%` }}
  />
</div>
```

### Data Grid

```tsx
<div className="grid gap-6 md:grid-cols-2">
  <div className="space-y-1">
    <label className="text-sm text-gray-600 dark:text-gray-400">Label</label>
    <p className="font-medium text-gray-900 dark:text-gray-100">Value</p>
  </div>
</div>
```

## Iconography

### Icon Sizes

```css
h-3 w-3       /* Badge & micro icons */
h-4 w-4       /* Button & input icons */
h-5 w-5       /* Medium icons */
h-6 w-6       /* Header & card icons */
h-8 w-8       /* Large icons (empty state) */
```

## Animation & Transitions

### Transition Classes

```css
transition-all duration-200       /* For all properties */
transition-colors duration-200    /* For color changes only */
transition-transform duration-200 /* For transform only */
```

### Hover Effects

```css
hover:shadow-md                   /* Card hover */
hover:scale-105                   /* Scale hover */
hover:from-blue-500 hover:to-blue-400  /* Gradient shift */
```

## Patterns & Components

### Loading State

```tsx
<div className="flex h-64 items-center justify-center">
  <div className="space-y-3 text-center">
    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-500/20 border-t-blue-500"></div>
    <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
  </div>
</div>
```

### Empty State

```tsx
<div className="py-8 text-center">
  <div className="from-[color]-500/10 to-[color2]-500/10 mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-linear-to-br">
    <Icon className="text-[color]-600 h-8 w-8" />
  </div>
  <p className="font-normal text-gray-900 dark:text-gray-100">Title</p>
  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Subtitle</p>
</div>
```

### Tabs

```tsx
<TabsList className="grid h-auto w-full grid-cols-2 rounded-xl bg-gray-100/50 p-1 backdrop-blur-xs dark:bg-gray-800/50">
  <TabsTrigger
    value="tab1"
    className="rounded-lg py-3 transition-all duration-200 data-[state=active]:bg-linear-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white"
  >
    Tab 1
  </TabsTrigger>
</TabsList>
```

## Summary of Analysis

### Statistics

- **Files Analyzed**: ~100 files (React components, utility files, configuration)
- **Unique Style Patterns**: 72 primary patterns identified
- **Components Examined**: 22 core UI components

### Top Inconsistencies

1. **Button Gradients**: Mix of `from-blue-600 to-blue-500` and legacy `from-blue-600 to-cyan-600`
2. **Font Weights**: Inconsistent use of `font-medium` where `font-normal` is required by design system
3. **Badge Styling**: Some badges use `border` property when design system requires `border-0`
4. **Card Padding**: Mix of `p-6` and `p-4` without clear distinction
5. **Input Styling**: Inconsistent hover and focus states across forms
6. **Icon Sizing**: Multiple icon size patterns for similar contexts
7. **Transition Classes**: Some components missing transition properties
8. **Glass Effect Implementation**: Inconsistent backdrop-blur-sm values
9. **Card Border Radius**: Mix of default borderRadius and explicit `rounded-xl`
10. **Progress Bar Styling**: Multiple height values for similar progress bars

This unified style guide aims to standardize the visual system across the project, focusing on Apple-style minimalism, consistent typography, balanced spacing, and proper dark mode support throughout the application.

---

# 🧠 Purpose & Usage

- This combined file acts as the **single source of truth** for Apple-Style UI design across your project.
- Use it in Windsurf as your `memoryFile` to maintain design consistency.
- It merges philosophy (why) and implementation (how).
- All gradient definitions, card color systems, typography scales, and spacing tokens are preserved.
