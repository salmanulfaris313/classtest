SALMANUL FARIS - PORTFOLIO WEBSITE
===================================

HOW TO PREVIEW
Extract the ZIP and double-click index.html. No build step or server needed.
(Fonts and Bootstrap load from a CDN, so you need an internet connection.)

HOW TO DEPLOY ON GITHUB PAGES
1. Create a repository and upload everything in this folder (index.html must stay in the root).
2. Go to Settings > Pages, choose the main branch and the / (root) folder, then save.

REPLACING IMAGES
Every image is a PNG. Keep the exact filename and overwrite the file in the
"images" folder. No code changes are needed.

  File               Used for                  Recommended size (px)
  ---------------------------------------------------------------
  image1.png         Hero portrait             900 x 1100 (portrait, about 9:11)
  image2.png         About section photo       900 x 900 (square)
  image3.png         Spare image (not used     1600 x 700
                     on the page yet)
  project1.png       Project 1 preview         1200 x 800 (3:2)
  project2.png       Project 2 preview         1200 x 800 (3:2)
  project3.png       Project 3 preview         1200 x 800 (3:2)
  certificate1.png   Certificate 1             1200 x 850 (landscape)
  certificate2.png   Certificate 2             1200 x 850 (landscape)
  certificate3.png   Certificate 3             1200 x 850 (landscape)
  logo.png           Header logo               400 x 120 (transparent background)
  favicon.png        Browser tab icon          256 x 256 (square)

Images are cropped to fit their frames (never stretched), so other sizes with a
similar shape will also work.

RESUME
Replace resume.pdf in the root folder with your own PDF (keep the filename).

EDITING CONTENT
- Colours and fonts: the variables at the top of css/style.css (:root).
- Text, links, phone and social URLs: index.html.
  * Phone number is the placeholder 123456789 (search for it in index.html).
  * LinkedIn, GitHub, Instagram and WhatsApp buttons use href="#". Paste your URLs there.
  * Project links use href="#". Paste your live project URLs and update titles and descriptions.
- Contact form: GitHub Pages has no backend, so the form opens the visitor's
  email app addressed to salmanfarizpr@gmail.com. The address is set in js/script.js (TO_EMAIL)
  and in index.html.
- Education and Work experience: left out because no details were provided.
  A comment in index.html (above the Projects section) explains how to add them.
- Certifications: delete the three certificate cards if you have none.
