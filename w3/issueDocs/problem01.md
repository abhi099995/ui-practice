## 🐛 Bug Report: Dropdown Scroll Position Retained on Re-Hover

### **Problem Description**
When a user scrolls down inside a fixed-height dropdown menu (`max-height` + `overflow-y: auto`) and closes it, re-opening the menu retains the previous scroll position instead of resetting to the top.

### **Root Cause**
1. CSS toggles the menu visibility using `display: none` / `display: block`.
2. Setting `scrollTop = 0` on `mouseleave` fails because the browser cannot set layout properties on elements that are already `display: none`.
3. Setting `scrollTop = 0` immediately on `mouseenter` fails synchronously because the browser hasn't finished painting the element as `display: block` in the same frame.

### **Solution**
Wrap the `scrollTop = 0` reset inside a `requestAnimationFrame()` callback on the `mouseenter` event listener. This ensures the scroll reset happens right after the browser paints the container visible.

```javascript
const dropdown = document.querySelector('.dropdown');
const dropdownContent = document.querySelector('.dropdown-content');

if (dropdown && dropdownContent) {
  dropdown.addEventListener('mouseenter', () => {
    requestAnimationFrame(() => {
      dropdownContent.scrollTop = 0;
    });
  });
}