/* 
 * PRACTICE EXERCISES
 * This file contains exercises to help you learn UI/frontend development
 * Try to implement these without looking at the completed code first!
 */

/* ======================================
   EXERCISE 1: Style a Button
   ====================================== */

/*
HTML:
<button class="btn-exercise-1">Click Me</button>

TODO:
1. Set padding to 12px 24px
2. Set font-size to 16px
3. Set background color to #667eea
4. Set text color to white
5. Set border to none
6. Set border-radius to 6px
7. Add a cursor: pointer
8. Add transition: all 0.3s ease
9. On hover, change background to #5568d3
10. On hover, add transform: translateY(-2px)

BONUS: Add an active state that scales down to 0.95
*/


/* ======================================
   EXERCISE 2: Create a Card Component
   ====================================== */

/*
HTML:
<div class="card-exercise-2">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
  <button>Learn More</button>
</div>

TODO:
1. Create a white background
2. Add a border: 1px solid #e2e8f0
3. Add border-radius: 8px
4. Add padding: 20px
5. Add box-shadow: 0 1px 3px rgba(0,0,0,0.1)
6. On hover, change box-shadow to 0 10px 25px rgba(0,0,0,0.1)
7. Make the shadow transition smooth

BONUS: Add a top border with a different color (e.g., #667eea)
*/


/* ======================================
   EXERCISE 3: Create a Badge Component
   ====================================== */

/*
HTML:
<span class="badge-exercise-3">NEW</span>
<span class="badge-exercise-3 badge-success">ACTIVE</span>
<span class="badge-exercise-3 badge-warning">PENDING</span>

TODO:
1. Create base styles:
   - padding: 4px 12px
   - border-radius: 4px
   - font-size: 0.85rem
   - font-weight: 600
   - display: inline-block

2. Create modifier class "badge-success":
   - background: #f0fff4
   - color: #22543d

3. Create modifier class "badge-warning":
   - background: #fffaf0
   - color: #7c2d12

BONUS: Add a "badge-pill" class that has border-radius: 20px and padding: 6px 16px
*/


/* ======================================
   EXERCISE 4: Create Form Styles
   ====================================== */

/*
HTML:
<form class="form-exercise-4">
  <div class="form-group-ex4">
    <label for="input-1">Name</label>
    <input type="text" id="input-1" class="input-exercise-4">
  </div>
  <button type="submit" class="btn-exercise-1">Submit</button>
</form>

TODO for .form-group-ex4:
1. margin-bottom: 20px

TODO for .input-exercise-4:
1. width: 100%
2. padding: 10px 12px
3. border: 1px solid #e2e8f0
4. border-radius: 6px
5. font-size: 1rem
6. On focus:
   - outline: none
   - border-color: #667eea
   - box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1)

TODO for label:
1. display: block
2. margin-bottom: 8px
3. font-weight: 600
4. color: #2d3748
*/


/* ======================================
   EXERCISE 5: Create an Alert Component
   ====================================== */

/*
HTML:
<div class="alert-exercise-5 alert-success-ex5">
  ✅ Success! Your changes have been saved.
</div>
<div class="alert-exercise-5 alert-danger-ex5">
  ❌ Error! Something went wrong.
</div>

TODO for .alert-exercise-5:
1. padding: 15px 20px
2. border-radius: 6px
3. margin-bottom: 15px
4. border-left: 4px solid

TODO for .alert-success-ex5:
1. background: #f0fff4
2. color: #22543d
3. border-left-color: #48bb78

TODO for .alert-danger-ex5:
1. background: #fff5f5
2. color: #742a2a
3. border-left-color: #f56565

BONUS: Make the text "Success!" or "Error!" bold using <strong> tags
*/


/* ======================================
   EXERCISE 6: Create a Grid Layout
   ====================================== */

/*
HTML:
<div class="grid-container-ex6">
  <div class="grid-item">Item 1</div>
  <div class="grid-item">Item 2</div>
  <div class="grid-item">Item 3</div>
  <div class="grid-item">Item 4</div>
</div>

.grid-item styles already exist, create .grid-container-ex6:

TODO:
1. display: grid
2. grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))
3. gap: 20px
4. Each grid-item should have:
   - padding: 20px
   - background: white
   - border: 1px solid #e2e8f0
   - border-radius: 8px
   - text-align: center

BONUS: Make it responsive so on mobile (max-width: 768px) it shows 1 column
*/


/* ======================================
   JAVASCRIPT EXERCISES
   ====================================== */

/*
EXERCISE 1: Toggle Button State
Create a button that toggles a class on click:

HTML:
<button id="toggle-btn" class="btn-primary">Toggle Me</button>
<div id="toggle-box" class="toggle-active"></div>

JavaScript TODO:
1. Select the button element
2. Add a click event listener
3. Toggle the "active" class on the div
4. Change button text based on state

EXERCISE 2: Form Validation
Validate form inputs before submission:

JavaScript TODO:
1. Select the form
2. Add submit event listener
3. Get all input values
4. Check if empty
5. Show error message if empty
6. Prevent form submission if invalid

EXERCISE 3: Counter
Create a simple counter with increment/decrement buttons:

HTML:
<button id="decrement">-</button>
<span id="counter">0</span>
<button id="increment">+</button>

JavaScript TODO:
1. Initialize a counter variable to 0
2. Select the counter display element
3. Add click listeners to increment/decrement buttons
4. Update the display on click
5. Don't allow it to go below 0

EXERCISE 4: Dynamic Element Creation
Create new elements dynamically:

JavaScript TODO:
1. Create a button that adds new list items
2. Get the input value
3. Create a new <li> element
4. Set the text content
5. Append to a <ul>
6. Clear the input
7. Add delete button to each item
*/


/* ======================================
   REFERENCE: CSS SELECTORS
   ====================================== */

/*
.class-name       - Select by class
#id-name          - Select by ID
element           - Select by element (div, p, button, etc.)
element.class     - Element with specific class
element#id        - Element with specific ID
.class1 .class2   - Descendant selector
.class1 > .class2 - Child selector (direct children only)
.class1 + .class2 - Adjacent sibling
:hover            - Hover state
:focus            - Focus state
:active           - Active/pressed state
:disabled         - Disabled state
::before          - Before pseudo-element
::after           - After pseudo-element
*/


/* ======================================
   REFERENCE: USEFUL CSS PROPERTIES
   ====================================== */

/*
LAYOUT:
- display: flex | grid | block | inline | none
- flex-direction: row | column
- justify-content: center | space-between | flex-start | flex-end
- align-items: center | flex-start | flex-end
- gap: 10px (space between items)

SIZING:
- width: 100% | 300px | auto
- height: 100px | auto
- padding: 20px (all sides) | 10px 20px (top/bottom, left/right)
- margin: 20px

COLORS:
- background-color: #667eea | rgb(102, 126, 234) | white
- color: #2d3748 (text color)
- border: 1px solid #e2e8f0

BORDERS & SHADOWS:
- border-radius: 6px (rounded corners)
- box-shadow: 0 1px 3px rgba(0,0,0,0.1)
- border: 2px solid #667eea

TYPOGRAPHY:
- font-size: 16px | 1rem | 1.2em
- font-weight: 400 | 600 | 700 | bold
- font-family: Arial, sans-serif
- line-height: 1.6

EFFECTS:
- transition: all 0.3s ease (smooth animation)
- transform: translateY(-2px) | scale(0.95) | rotate(45deg)
- opacity: 0.5 (transparency)
- cursor: pointer | default | not-allowed
*/
