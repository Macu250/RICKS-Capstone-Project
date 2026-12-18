Chronic Pain Management - RICKS

This application is a simple web app that helps people dealing with chronic pain have resources for managing it. This project 
puts pain management videos and simple tools in one easy to find space. Our app is not medical care, and is just meant to be used as a resource they can use if they find it helpful.

Live site: https://macu250.github.io/RICKS-Capstone-Project/
Code documentation: https://macu250.github.io/RICKS-Capstone-Project/docs/

How to use the app:

Open the live site link on a phone or computer. Nothing has to be installed in order to run the site.  

Pages:
Home - Shows a card for each page. Click one to open that page.
Help - Videos for quick relief during a pain flare up.
Education - Videos about chronic pain so users can learn more about their issues
Meditation - Guided meditation videos
Flexibility - playlist of stretching videos, once the video reaches the end it automatically starts the next one.
Goals - Add a goal in the text box, and click a day in order to mark it as completed or not completed. These are saved in your browser. 
Timer - Pick a timer length, press start, and it will play the music until the timer ends.
☰ menu - About, Privacy, and Feedback pages. 

The videos ine ach of these pages are found in their own YAML files, which can be changes without editing the code. 

Running the app locally:

In order to run this app you need to install node.js
Run these commands to do so:
npm install
npm run dev

Run the link output into the terminal.

Other useful commands:

npm test - runs the automated tests
npm run build - builds the site into the dist folder 
npm run docs - genereates the JSDoc documentation. This goes into dist/docs

Each time a push happens to main, it automatically publishes the changes to Github pages. 

Branches:
Only the main branch is used for this project, it has all the final code.  

RELEASE NOTES:

Code Milestone 1 (October 26):
The React and Vite Project was set up, and we swiched from Typescript to Javascript.  The app was created with a navagation bar, and tabs for each of the pages. We chose a dark green theme, and started the user at the home page with different cards for each of the pages. 

Code Milestone 2 (November 10):
The Help page read its videos from a YAML file and displayed them as embedded videos.  The timer page added music functionality, and we added the first automated test.

Code Milestone 3 (November 25):
The Flexiblity and Mediation pages were finished and we created a shared YAML file loader so we would need have to hardcode this into each page.  The Goals page was set up with the goals saved into the browser.  We also added the About, Privacy, and Feedback pages.   

Code Milestone 4 (December 5):
Published the app onto github pages and tested phone functionality.  The goals page updated so that it showed a rolling seven day calender with the current day as the far right node.  Updated the education page to show six videos.

Code Milestone 5 (December 18):
Final fixes, JSDoc comments, and the generated documentation was published with the site.