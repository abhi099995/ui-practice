# HTML & CSS Quick Reference

## Common HTML Elements for UI

### Buttons & Links
```html
<button>Click Me</button>                    <!-- Interactive button -->
<a href="https://example.com">Link</a>      <!-- Hyperlink -->
<input type="button" value="Submit">        <!-- Input button -->
```

### Forms
```html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" placeholder="Enter your name">
  
  <label for="email">Email:</label>
  <input type="email" id="email">
  
  <label for="message">Message:</label>
  <textarea id="message" rows="4"></textarea>
  
  <input type="checkbox" id="agree"> I agree
  <input type="radio" name="option"> Option 1
  
  <select>
    <option>Choose one</option>
    <option>Option A</option>
  </select>
  
  <button type="submit">Submit</button>
</form>
```

### Layout Containers
```html
<div class="container">              <!-- Generic container -->
<section class="features">           <!-- Thematic section -->
<article>                            <!-- Self-contained content -->
<header>                             <!-- Page or section header -->
<footer>                             <!-- Page or section footer -->
<nav>                                <!-- Navigation menu -->
<main>                               <!-- Main content -->
<aside>                              <!-- Sidebar content -->
```

### Lists
```html
<ul>                                 <!-- Unordered list -->
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<ol>                                 <!-- Ordered list -->
  <li>First</li>
  <li>Second</li>
</ol>
```

### Text & Content
```html
<h1>Heading 1</h1>                  <!-- Main heading -->
<h2>Heading 2</h2>                  <!-- Subheading -->
<p>Paragraph text</p>               <!-- Paragraph -->
<strong>Bold text</strong>          <!-- Important text (bold) -->
<em>Italic text</em>                <!-- Emphasized text (italic) -->
<span>Inline text</span>            <!-- Inline container -->
<code>console.log()</code>           <!-- Code snippet -->
<small>Small text</small>           <!-- Smaller text -->
```

### Media
```html
<img src="image.jpg" alt="Description">
<img src="image.png" alt="Logo" width="100" height="100">

<video width="300" height="200" controls>
  <source src="video.mp4" type="video/mp4">
</video>

<svg width="100" height="100">
  <circle cx="50" cy="50" r="40" fill="blue">
</svg>
```

---

## Common CSS Patterns

### Centering
```css
/* Flex centering (modern, recommended) */
.container {
    display: flex;
    justify-content: center;      /* Horizontal */
    align-items: center;          /* Vertical */
    height: 200px;
}

/* Grid centering */
.container {
    display: grid;
    place-items: center;          /* Both horizontal & vertical */
    height: 200px;
}

/* Text centering */
.container {
    text-align: center;
}
```

### Layouts

**Flexbox (for 1D layouts - rows or columns)**
```css
.container {
    display: flex;
    flex-direction: row;           /* row (default) | column */
    justify-content: space-between; /* Horizontal alignment */
    align-items: center;           /* Vertical alignment */
    gap: 20px;                     /* Space between items */
}
```

**Grid (for 2D layouts - rows AND columns)**
```css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); /* Responsive */
    gap: 20px;                              /* Space between items */
}
```

### Responsive Design
```css
/* Mobile first approach */
.container {
    display: grid;
    grid-template-columns: 1fr;    /* 1 column on mobile */
}

@media (min-width: 768px) {
    .container {
        grid-template-columns: 2fr 1fr;  /* 2 columns on tablet */
    }
}

@media (min-width: 1024px) {
    .container {
        grid-template-columns: 3fr 1fr;  /* 3 columns on desktop */
    }
}
```

### Spacing Shorthand
```css
margin: 20px;                    /* All sides: 20px */
margin: 20px 10px;               /* Top/bottom: 20px, Left/right: 10px */
margin: 20px 10px 15px 5px;      /* Top, Right, Bottom, Left */

padding: 20px;                   /* Same as margin */
```

### Colors
```css
/* Color formats */
color: #667eea;                  /* Hex */
color: rgb(102, 126, 234);       /* RGB */
color: rgba(102, 126, 234, 0.5); /* RGBA (with transparency) */
color: white;                    /* Named color */

/* Transparency */
opacity: 0.5;                    /* Whole element is 50% transparent */
background: rgba(0, 0, 0, 0.3);  /* Black with 30% opacity */
```

### Shadows
```css
/* Box shadow */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);     /* Subtle */
box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);   /* Prominent */
box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); /* Colored ring */

/* Text shadow */
text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
```

### Animations & Transitions
```css
/* Smooth transitions */
transition: all 0.3s ease;
transition: background-color 0.3s ease, transform 0.3s ease;

/* Transforms */
transform: translateX(10px);                    /* Move right */
transform: translateY(-5px);                    /* Move up */
transform: scale(0.95);                         /* Shrink to 95% */
transform: rotate(45deg);                       /* Rotate */

/* Animations */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.element {
    animation: fadeIn 0.3s ease;
}
```

### Border Styles
```css
border: 1px solid #e2e8f0;          /* Solid border */
border: 2px dashed #667eea;         /* Dashed border */
border-radius: 6px;                 /* Rounded corners */
border-radius: 50%;                 /* Perfect circle */
border-left: 4px solid #667eea;     /* Left border only */
```

### Typography
```css
font-family: Arial, sans-serif;                           /* Font */
font-size: 16px;                                          /* Size */
font-weight: 600;                   /* 400=normal, 700=bold */
line-height: 1.6;                                         /* Line spacing */
letter-spacing: 0.5px;                                    /* Letter spacing */
text-transform: uppercase;           /* uppercase | lowercase | capitalize */
text-decoration: underline;          /* underline | line-through */
text-align: center;                  /* left | center | right | justify */
```

### Cursor Styles
```css
cursor: pointer;         /* Hand (clickable) */
cursor: default;         /* Default arrow */
cursor: not-allowed;     /* Forbidden icon */
cursor: wait;            /* Loading/wait icon */
cursor: text;            /* Text selection cursor */
cursor: grab;            /* Grab hand */
```

### Display Properties
```css
display: block;          /* Full width, starts new line */
display: inline;         /* Flows with text */
display: inline-block;   /* Inline but accepts width/height */
display: flex;           /* Flexible box layout */
display: grid;           /* Grid layout */
display: none;           /* Hidden, removed from layout */
visibility: hidden;      /* Hidden, takes up space */
```

### Z-index (Layering)
```css
z-index: 1;              /* Higher number = on top */
z-index: 100;
z-index: -1;             /* Negative = behind */

/* Only works with positioned elements */
position: relative;      /* or absolute, fixed, sticky */
z-index: 10;
```

---

## Common Class Naming Patterns (BEM)

Block-Element-Modifier naming convention:

```html
<!-- Block: main component -->
<div class="card">
  <!-- Element: part of the block -->
  <div class="card__header">
    <h2 class="card__title">Title</h2>
  </div>
  <div class="card__body">
    <p class="card__description">Description</p>
  </div>
  
  <!-- Modifier: variation of block/element -->
  <button class="card__button card__button--primary">Action</button>
  <button class="card__button card__button--secondary">Cancel</button>
</div>
```

CSS:
```css
.card { }
.card__header { }
.card__title { }
.card__body { }
.card__description { }
.card__button { }
.card__button--primary { }
.card__button--secondary { }
```

---

## Developer Tools Tips

1. **Right-click → Inspect**: Select any element to see its HTML & CSS
2. **Edit in DevTools**: Click on CSS in Inspector to edit and see changes live
3. **Console tab**: Type JavaScript commands (e.g., `document.querySelector('.btn')`)
4. **Network tab**: See all files being loaded
5. **Elements tab**: Change HTML temporarily to test changes
6. **Styles tab**: See all CSS applied to an element

---

## Common Mistakes to Avoid

❌ **Wrong:** `margin: 20px 10px 15px 5px 8px;` (5 values won't work)
✅ **Right:** `margin: 20px 10px 15px 5px;` (4 values: top, right, bottom, left)

❌ **Wrong:** `color: red, blue;` (can't have multiple colors like this)
✅ **Right:** `color: red;` or use `background: linear-gradient(to right, red, blue);`

❌ **Wrong:** `position: relative; z-index: 10;` without children
✅ **Right:** Use z-index with positioned elements that need layering

❌ **Wrong:** `.btn { width: 100% }` without checking parent container
✅ **Right:** Check parent width, use max-width, or use flex/grid

---

## Quick Debugging Checklist

- [ ] Is the element displaying? (`display: block/flex`)
- [ ] Is the element visible? (`opacity`, `visibility`, `display: none`)
- [ ] Is the element off-screen? (Check `position`, `top`, `left`, `margin`)
- [ ] Is the text visible? Check `color`, `background-color` contrast
- [ ] Are styles being overridden? Check specificity or use `!important` (sparingly)
- [ ] Is the font applied? Check `font-family`, file loading in Network tab
- [ ] Is the layout broken? Check `flex-direction`, `grid-template-columns`, `width`
