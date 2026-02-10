# Epic Watch - End-to-End Testing Plan with Playwright

## 📋 Overview
This document outlines a comprehensive E2E testing plan for the Epic Watch Netflix Clone application. The tests cover authentication, navigation, user interactions, video playback, and responsive design scenarios.

---

## 🏗️ Application Architecture

### Pages
- **Index Page** (`index.html`): Login/Authentication page
- **Home Page** (`home.html`): Movie catalog with carousel
- **Player Page** (`player.html`): Video player interface

### API Endpoints (localhost:3000)
- `GET /api/movies` - Retrieve all available movies
- `GET /api/movies/{id}` - Retrieve specific movie by ID
- `GET /api/movies/search?q=query` - Search movies by query

### Test Environment
- **Base URL**: `http://localhost:8000`
- **API URL**: `http://localhost:3000/api`
- **Browser**: All modern browsers (Chrome, Firefox, Safari, Edge)

---

## 🎯 Test Scenarios

### 1. LOGIN PAGE TESTS

#### 1.1 Authentication Tests
- [ ] **Valid Login with Credentials (user@test.com)**
  - Enter email: user@test.com
  - Enter password: Password123
  - Click Sign In
  - Verify redirect to home.html
  - Verify localStorage contains isLoggedIn: "true"
  - Verify localStorage contains loggedUser: "user@test.com"

- [ ] **Valid Login with Alternative Credentials (nenoneshe@gmail.com)**
  - Enter email: nenoneshe@gmail.com
  - Enter password: Password1
  - Click Sign In
  - Verify redirect to home.html
  - Verify localStorage is updated correctly

- [ ] **Invalid Email and Password Combination**
  - Enter invalid email: invalid@test.com
  - Enter invalid password: WrongPassword
  - Click Sign In
  - Verify error message displays: "Invalid email or password"
  - Verify no redirect occurs
  - Verify localStorage not updated

- [ ] **Invalid Password with Valid Email**
  - Enter email: user@test.com
  - Enter password: WrongPassword
  - Click Sign In
  - Verify error message displays
  - Verify no navigation to home page

- [ ] **Invalid Email with Valid Password**
  - Enter email: wrong@test.com
  - Enter password: Password123
  - Click Sign In
  - Verify error message displays

- [ ] **Empty Email Field**
  - Leave email empty
  - Enter password: Password123
  - Attempt to submit
  - Verify form validation error or required field indication

- [ ] **Empty Password Field**
  - Enter email: user@test.com
  - Leave password empty
  - Attempt to submit
  - Verify form validation error or required field indication

- [ ] **Empty Both Fields**
  - Leave email and password empty
  - Attempt to submit
  - Verify form validation errors

#### 1.2 UI/UX Tests
- [ ] **Login Page Layout**
  - Verify "Epic Watch" heading is displayed
  - Verify email input field is visible and focusable
  - Verify password input field is visible and focusable
  - Verify Sign In button is visible and clickable
  - Verify demo credentials are displayed at bottom

- [ ] **Input Field Properties**
  - Verify email field has type="email"
  - Verify password field has type="password" (text is masked)
  - Verify email field has placeholder text
  - Verify password field has placeholder text
  - Verify autocomplete attributes are set correctly

- [ ] **Error Message Display**
  - Verify error message appears in correct location
  - Verify error message is red/highlighted
  - Verify error message clears when user starts typing

#### 1.3 Form Validation Tests
- [ ] **Email Format Validation**
  - Test with invalid email format: "notanemail"
  - Test with valid email format: "user@domain.com"
  - Test with plus addressing: "user+test@domain.com"

- [ ] **Case Sensitivity**
  - Test if email matching is case-insensitive
  - Verify User@test.com works if user@test.com is valid

- [ ] **Whitespace Handling**
  - Test with leading spaces: " user@test.com"
  - Test with trailing spaces: "user@test.com "
  - Test with spaces in password
  - Verify .trim() is applied correctly

#### 1.4 Security Tests
- [ ] **Password Masking**
  - Type a password
  - Verify characters are masked (not visible as plain text)

- [ ] **Session Storage**
  - Verify sensitive data is stored securely in localStorage
  - Verify password is NOT stored in localStorage

---

### 2. HOME PAGE TESTS

#### 2.1 Authentication & Access Tests
- [ ] **Protected Page Access**
  - Navigate directly to home.html without login
  - Verify redirect to index.html
  - Verify user cannot access home page without valid session

- [ ] **Session Persistence**
  - Login successfully
  - Refresh the page (F5)
  - Verify user remains on home page
  - Verify session is maintained

- [ ] **Direct URL Navigation**
  - Login and manually navigate to /home.html
  - Verify page loads correctly
  - Verify all elements are visible

#### 2.2 Movie Catalog Tests
- [ ] **Movie Carousel Display**
  - Verify movie carousel container is visible
  - Verify at least 3 movies are displayed
  - Verify each movie has: title, release year, rating, description

- [ ] **Movie Card Elements**
  - For each movie card, verify:
    - Movie image is loaded and visible
    - Title is displayed correctly
    - Release year is shown
    - Star rating ⭐ is displayed (should match rating count)
    - Description text is visible

- [ ] **Movie List Completeness**
  - Verify all 5 movies from API are displayed:
    1. Big Buck Bunny (2008, ⭐⭐⭐⭐⭐)
    2. Elephant's Dream (2006, ⭐⭐⭐⭐)
    3. Sintel (2010, ⭐⭐⭐⭐⭐)
    4. For Bigger Blazes (2011, ⭐⭐⭐)
    5. Tears of Steel (2012, ⭐⭐⭐⭐)

- [ ] **Movie Information Accuracy**
  - Verify movie titles match API data
  - Verify release years are correct
  - Verify ratings are correctly displayed
  - Verify descriptions match API data

#### 2.3 Movie Interaction Tests
- [ ] **Movie Card Click Navigation**
  - Click on first movie card (Big Buck Bunny)
  - Verify navigation to player.html
  - Verify selected video URL is stored in localStorage
  - Verify video URL is correct

- [ ] **All Movies Clickable**
  - Test clicking each of the 5 movies
  - Verify each navigation works correctly
  - Verify correct video URL is stored for each movie

- [ ] **Movie Card Hover Effects**
  - Hover over a movie card
  - Verify visual feedback (cursor changes to pointer, card highlights, etc.)

#### 2.4 Navigation Tests
- [ ] **Page Header**
  - Verify "Recommended for You" heading is displayed

- [ ] **Logout Button**
  - Verify logout button is visible in footer
  - Click logout button
  - Verify redirect to index.html
  - Verify localStorage is cleared
  - Verify user cannot access home page after logout

#### 2.5 API Tests
- [ ] **Fetch All Movies API Call**
  - Monitor network requests
  - Verify GET /api/movies call is made on page load
  - Verify response status is 200
  - Verify response contains movie data array

- [ ] **Fallback Data (API Unavailable)**
  - Simulate API failure/timeout
  - Verify demo movies are displayed as fallback
  - Verify user experience is not broken

#### 2.6 Layout & Responsiveness Tests
- [ ] **Desktop View (1920x1080)**
  - Verify movies display in horizontal carousel
  - Verify all elements are properly aligned
  - Verify no horizontal scrolling needed

- [ ] **Tablet View (768x1024)**
  - Verify responsive layout adjusts correctly
  - Verify movies stack appropriately
  - Verify touch targets are adequate

- [ ] **Mobile View (375x667)**
  - Verify vertical carousel layout
  - Verify movies are clickable on mobile
  - Verify no overlap of elements
  - Verify logout button is accessible

---

### 3. PLAYER PAGE TESTS

#### 3.1 Authentication & Access Tests
- [ ] **Protected Page Access**
  - Navigate directly to player.html without login
  - Verify redirect to index.html

- [ ] **Player Access After Login**
  - Login successfully
  - Click on a movie from home page
  - Verify player.html loads correctly

#### 3.2 Video Player Tests
- [ ] **Video Player Initialization**
  - After clicking a movie, verify video player element exists
  - Verify video player has controls attribute

- [ ] **Video Loading**
  - Verify selectedVideo is retrieved from localStorage
  - Verify correct video URL is loaded into player
  - Verify video starts loading automatically (autoplay attribute)

- [ ] **Video Playback Controls**
  - Verify play button works
  - Verify pause button works
  - Verify video progress bar is visible and draggable
  - Verify volume control is available
  - Verify fullscreen button is available

- [ ] **Video Metadata**
  - Verify video duration is displayed
  - Verify current playback time updates
  - Verify progress bar updates during playback

- [ ] **Multiple Video Tests**
  - Play Big Buck Bunny video
  - Verify correct video loads
  - Go back to home
  - Play Elephant's Dream video
  - Verify correct video loads (different from first)
  - Verify no mixing of video content

#### 3.3 Navigation Tests
- [ ] **Back Button Functionality**
  - Click back button from player page
  - Verify navigation to home.html
  - Verify player page closes/stops
  - Verify home page displays with movie list

- [ ] **Back Button Multiple Times**
  - Play video
  - Click back
  - Click on another movie
  - Click back again
  - Verify correct navigation each time

- [ ] **Browser Back Button**
  - Play a video
  - Click browser back button
  - Verify navigation to previous page (home)

#### 3.4 Layout & UI Tests
- [ ] **Player Page Layout**
  - Verify back button is displayed prominently
  - Verify video player container is centered
  - Verify no unnecessary elements distract from video

- [ ] **Header/Navigation Bar**
  - Verify header with back button is visible
  - Verify back button is clickable and properly styled

#### 3.5 Responsive Design Tests
- [ ] **Desktop Video Player (1920x1080)**
  - Verify video player fills appropriate space
  - Verify player is not stretched
  - Verify controls are accessible

- [ ] **Tablet Video Player (768x1024)**
  - Verify video player adjusts to tablet size
  - Verify landscape mode displays full video
  - Verify portrait mode is responsive

- [ ] **Mobile Video Player (375x667)**
  - Verify video player is mobile-friendly
  - Verify fullscreen option works
  - Verify touch controls work
  - Verify back button is easily clickable

#### 3.6 Performance Tests
- [ ] **Video Loading Time**
  - Measure time to load video from click to first frame
  - Verify reasonable loading time (should load within 5 seconds)

- [ ] **Smooth Playback**
  - Verify video plays without stuttering
  - Verify no buffering issues (for pre-loaded videos)

---

### 4. END-TO-END USER FLOW TESTS

#### 4.1 Complete User Journey
- [ ] **Full Registration to Logout Flow**
  1. Start at login page
  2. Enter valid credentials
  3. Verify redirect to home page
  4. Verify movie list displays
  5. Click on a movie
  6. Verify video player loads
  7. Verify video plays
  8. Click back button
  9. Verify return to home page
  10. Click logout
  11. Verify redirect to login page

#### 4.2 Multiple Movie Viewing
- [ ] **Watch Multiple Movies in Sequence**
  1. Login
  2. Click first movie
  3. Watch for 5 seconds
  4. Go back
  5. Click second movie
  6. Verify correct video loaded
  7. Go back
  8. Repeat for 3-4 different movies

- [ ] **Alternate Between Movies**
  1. Login
  2. Play movie 1
  3. Go back
  4. Play movie 2
  5. Go back
  6. Play movie 1 again
  7. Verify same movie plays correctly each time

#### 4.3 Session Management
- [ ] **Session Timeout (if applicable)**
  - Verify session persists during normal use
  - Verify session can be manually cleared with logout

- [ ] **Multiple Tab/Window Handling**
  - Open home page in tab 1
  - Open home page in tab 2
  - Logout from tab 1
  - Verify tab 2 session is affected accordingly
  - Attempt to navigate in tab 2

#### 4.4 Error Recovery
- [ ] **Network Error Handling**
  - Simulate network disconnection on home page
  - Verify fallback data is displayed
  - Verify user can still interact with app

- [ ] **Video Load Failure**
  - Attempt to play a video with invalid URL
  - Verify graceful error handling
  - Verify user can navigate back

---

### 5. DATA VALIDATION TESTS

#### 5.1 Movie Data Validation
- [ ] **Data Type Validation**
  - Verify movie titles are strings
  - Verify years are numbers
  - Verify ratings are numbers (1-5)
  - Verify image URLs are valid
  - Verify video URLs are valid strings

- [ ] **Data Completeness**
  - Verify each movie has all required fields
  - Verify no missing or undefined data displayed

#### 5.2 localStorage Tests
- [ ] **localStorage Content After Login**
  - Verify isLoggedIn = "true"
  - Verify loggedUser = [email address]

- [ ] **localStorage Content After Logout**
  - Verify both keys are removed
  - Verify localStorage is clean

- [ ] **localStorage Video Selection**
  - Click a movie
  - Verify selectedVideo contains correct video URL
  - Click different movie
  - Verify selectedVideo is updated

---

### 6. CROSS-BROWSER TESTS

#### 6.1 Browser Compatibility
- [ ] **Chrome**
  - Complete user flow test
  - Verify all features work

- [ ] **Firefox**
  - Complete user flow test
  - Verify all features work

- [ ] **Safari**
  - Complete user flow test
  - Verify video playback works
  - Verify all buttons are clickable

- [ ] **Edge**
  - Complete user flow test
  - Verify all features work

---

### 7. ACCESSIBILITY TESTS

#### 7.1 Keyboard Navigation
- [ ] **Tab Navigation on Login Page**
  - Verify tab order: Email → Password → Sign In button
  - Verify button can be activated with Enter key

- [ ] **Tab Navigation on Home Page**
  - Verify movie cards are focusable
  - Verify movie cards can be activated with Enter
  - Verify logout button is reachable via Tab

- [ ] **Escape Key**
  - Verify Escape key functionality if applicable

#### 7.2 Screen Reader Compatibility
- [ ] **ARIA Labels**
  - Verify all buttons have descriptive labels
  - Verify form inputs have associated labels
  - Verify movie cards have meaningful descriptions

#### 7.3 Color Contrast
- [ ] **Text Contrast**
  - Verify sufficient contrast between text and background
  - Verify error messages are visible

#### 7.4 Focus Indicators
- [ ] **Visual Focus States**
  - Verify all interactive elements show focus state
  - Verify focus indicators are visible

---

### 8. PERFORMANCE TESTS

#### 8.1 Page Load Performance
- [ ] **Home Page Load Time**
  - Measure load time (should be < 3 seconds)
  - Verify all content is loaded

- [ ] **Player Page Load Time**
  - Measure load time (should be < 2 seconds)
  - Verify video can start playing immediately

#### 8.2 API Response Time
- [ ] **Movies API Response**
  - Verify response time < 1 second
  - Verify no timeout errors

- [ ] **Search API Response (if tested)**
  - Verify search response time < 2 seconds

#### 8.3 Memory Usage
- [ ] **Memory Leaks**
  - Monitor memory usage during user interactions
  - Verify memory is released after logout

---

### 9. NEGATIVE/EDGE CASE TESTS

#### 9.1 Invalid Input Handling
- [ ] **Special Characters in Email**
  - Test with: test@test.com!
  - Test with: test@test.com<script>

- [ ] **Very Long Input**
  - Test with extremely long email (1000+ characters)
  - Test with extremely long password

- [ ] **SQL Injection Attempts (if applicable)**
  - Test with: ' OR '1'='1
  - Verify input is properly escaped/sanitized

#### 9.2 Boundary Testing
- [ ] **Movie Rating Edge Cases**
  - Verify rating 0 displays correctly
  - Verify rating 5 displays correctly
  - Verify invalid ratings are handled

#### 9.3 Concurrent Operations
- [ ] **Rapid Clicking**
  - Rapidly click multiple movie cards
  - Verify no errors or unexpected behavior
  - Verify navigation works correctly

- [ ] **Rapid Logout/Login**
  - Click logout then immediately navigate back
  - Verify proper authentication checks

---

### 10. VISUAL REGRESSION TESTS

#### 10.1 Baseline Comparisons
- [ ] **Login Page Visual Consistency**
  - Compare screenshot across browsers
  - Compare against baseline images

- [ ] **Home Page Visual Consistency**
  - Compare movie layout across browsers
  - Compare spacing and alignment

- [ ] **Player Page Visual Consistency**
  - Compare player layout
  - Compare control positioning

---

## 📊 Test Execution Strategy

### Phase 1: Smoke Tests (High Priority)
1. Login with valid credentials
2. View home page movies
3. Play a video
4. Logout

### Phase 2: Functional Tests (High Priority)
- All authentication scenarios
- Movie listing and interaction
- Video player functionality
- Navigation between pages

### Phase 3: UI/UX Tests (Medium Priority)
- Responsive design across devices
- Visual consistency
- Accessibility compliance
- Form validation

### Phase 4: Advanced Tests (Medium Priority)
- Error handling
- Performance metrics
- Cross-browser compatibility
- Edge cases

---

## 🛠️ Test Configuration

### Browsers to Test
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Devices/Resolutions
- Desktop: 1920x1080, 1366x768
- Tablet: 768x1024, 834x1112
- Mobile: 375x667, 390x844

### Timeouts
- Page load: 30 seconds
- API call: 10 seconds
- Element wait: 5 seconds

---

## 📝 Test Data

### Valid Test Credentials
- Email: user@test.com, Password: Password123
- Email: nenoneshe@gmail.com, Password: Password1

### Test Movies
1. Big Buck Bunny (Rating: 5/5)
2. Elephant's Dream (Rating: 4/5)
3. Sintel (Rating: 5/5)
4. For Bigger Blazes (Rating: 3/5)
5. Tears of Steel (Rating: 4/5)

---

## ✅ Success Criteria

- All smoke tests pass (100%)
- All functional tests pass (95%+)
- No critical bugs in UI/UX
- Page load time < 3 seconds
- Video playback smooth with no stuttering
- Responsive design works on all tested devices
- Cross-browser compatibility verified
- Accessibility standards met (WCAG 2.1 AA)

---

## 📋 Test Execution Notes

- Tests should be run in a clean browser state
- localStorage should be cleared between test runs
- API server (localhost:3000) must be running
- Web server (localhost:8000) must be running
- Network throttling should be tested (3G/4G speeds)
- All console errors should be investigated
- Screenshots should be captured for failed tests
- Network requests should be monitored

---

## 🔄 Continuous Integration

- Automated tests should run on every commit
- Results should be reported in CI/CD pipeline
- Failed tests should block deployment
- Performance metrics should be tracked over time
- Visual regression tests should alert on changes

---

**Version**: 1.0  
**Last Updated**: February 6, 2026  
**Test Coverage**: 150+ test scenarios
