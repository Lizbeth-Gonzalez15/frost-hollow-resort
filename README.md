# Frost Hollow Family Resort - Signature Assignment, Final Deliverable

**Before you upload:** search all 4 `.html` files for `Your Name` and replace it with your name.

## Complete site map
```
index.html     Home
rooms.html     Rooms, Rates & Activities (all pricing)
services.html  Guest Services & Hours
contact.html   Contact & Reservations (JavaScript-validated form)
css/styles.css External style sheet (responsive)
js/contact-validation.js
images/        Original illustrations (no copyright restrictions)
```

## JavaScript form validation (`js/contact-validation.js`)
The form has `novalidate`, so **all checking is done by JavaScript**:
- **Uppercase first letters:** First Name, Last Name and City are converted when the visitor leaves the field and again on submit (`mary ann` becomes `Mary Ann`, `smith-jones` becomes `Smith-Jones`, `fort collins` becomes `Fort Collins`). This is done by the `capitalizeFirstLetters()` function.
- **ZIP code validation:** `/^\d{5}(-\d{4})?$/` accepts 80424 or 80424-1234
- **Email validation:** `/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9\-]+(\.[A-Za-z0-9\-]+)*\.[A-Za-z]{2,}$/`
- Also checked: required fields, optional 10-digit phone, state, arrival not in the past and within the season, departure at least 2 nights after arrival, guest counts (max 8), room type, reason, and message length
- Each field gets an inline error message. A summary box at the top lists every problem with a link to the field. A valid form shows a personalized thank-you.

## Every page has
- A themed banner image and a descriptive browser-tab `<title>`
- The same nav menu, linking to all 4 pages, with the current page highlighted
- A `<link rel="stylesheet" href="css/styles.css">` in `<head>`
- Responsive layout (breakpoints at 600px and 900px; pricing tables stack on phones)

## Upload to GitHub Pages
Click **Add file > Upload files**, upload every file and folder (including the new `js` folder), and commit. Your site URL stays the same.
