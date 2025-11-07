### **Level 1: Flexbox Navigation**

We'll begin by converting the static list of navigation links into a clean, horizontal navigation bar using Flexbox.

**ToDo**

1. Target the navigation's `<ul>` element and apply `display: flex`.  
2. Use the `justify-content` property to control the spacing of the navigation links.

### **Level 2: Grid Page Structure**

Next, we'll use CSS Grid to define the main layout regions of the page, creating a robust structure for our content.

**ToDo**

1. Apply `display: grid` to the `<body>` element.  
2. Define grid template areas for the header, main content, and footer.  
3. Assign each of the corresponding HTML elements to its grid area.

### **Level 3: Combining Flexbox and Grid**

This step ensures that our Flexbox-based navigation component works seamlessly inside the "header" area of our new CSS Grid layout.

**ToDo**

1. Verify that the Flexbox navigation from Level 1 is correctly nested within the Grid header area.  
2. Ensure the styles for both layout methods are co-existing without conflicts.

### **Level 4: Basic Responsiveness**

It's time to make the site adaptive. We'll write our first media query to make the navigation bar "stack" into a column on smaller screens.

**ToDo**

1. Write a media query that applies styles only when the screen width is below `768px`.  
2. Inside the media query, change the navigation's flex direction to `column`.

### **Level 5: Mobile-First Responsive Layout**

We will now refactor our CSS to adopt a professional "mobile-first" approach. The default styles will be for mobile devices, and we'll use media queries to add complexity for larger screens.

**ToDo**

1. Restructure the navigation CSS so the stacked, vertical layout is the default.  
2. Move the horizontal, Flexbox-based navigation styles into a `min-width` media query.  
3. Commit all changes from this lab with a descriptive message.
