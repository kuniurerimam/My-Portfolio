# My Portfolio Website
#### Video Demo:
Watch on [Youtube](https://youtu.be/Xv8PQxPhJ98)
#### Description:
**My Portfolio Website** is a responsive personal web application built to showcase my technical skills, completed and ongoing software projects, brief contact and personal information in a clean, cohesive and responsive interface. Constructed with semantic HTML, a unified CSS stylesheet, and jQuery-powered interactivity, the site provides visitors, recruiters, and collaborators with an organized overview of my capabilities and the current development stages of the projects I am actively building.

The project consists of five core components: four source files (`index.html`, `projects.html`, `style.css`, and `script.js`) and one asset directory (`image/`). Separating content, styling, client-side behavior, and media into dedicated files keeps the codebase modular, readable, and easy to update as new projects are finished.

## Project Structure

```text
project/
├── index.html
├── projects.html
├── css/
|    └──style.css
├── js/
|    └──script.js
└── image/
```
**My Portfolio website** is basically a site that showcases my skills and projects. It contains five(5); the **index.html** which as the name implies is the home page for the project which contains my name, skills and contact info. The **projects.html** which contains information about the projects i am presently working on or have finished working on. The **style.css** page that contains the styles and layout of the two html files and the **script.js** that contains the javascript code for the responsive actions of the pages.  Each of these files will be further explained below.


**index.html** contains the basic html for the home page of the site that gives basic knowledge about myself, my technical skills and uses structural html tags like the `<div>`, `<nav>`,`<a>`,`<img>`,`<h1>-<h3>` and several others to properly build the structure of the site. It is divided into four(4) sections; *the navbar section* which contains buttons that can be used to navigate to different sections of the given page,*the hero section* which contains my name and a little information about myself,*the skills section* which contains my technical skills and my abilities and *the contacts section* which conatins means by which i can be contacted and reached. Each of these sections  have been divided to fit the design and structural layouts that were applied using css.


**projects.html** contains the basic html for the projects page that shows a few projects i am working on presently and the stage the project is presently at. It is divided into four(4) sections; *the navbar section* which contains buttons that can be used to navigate to different sections of the given page and back to the home page,*the hero section* which contains a simple title for the page `Personal projects`,*the projects section* which contains my personal projects, the technical skills i am using to implement them the present phase the prpject is at and *the contacts section* which conatins means by which i can be contacted and reached.This page also uses html tags to structure the site adequately to support the layout given by the css.


**style.css** contains css for the two html file that aids give the site the appropriate layout and design. it uses the different selectors and their combinations to target the appropriate tag to be styled and it uses several properties to provide the disired styling and layout to each of these tags. A single css file was used to implement the style and layout for all the html files instead of one for each of the pages because i realized that for the two pages the *navbar*,*first section* and the *contact sections* for the two pages were thesame and could be targeted by a single css file. I coulds have also used the *flask* and *jinja* layout templates for this as like i said the *nav*,*first section* and the *contact sections* for the two pages were thesame but i realized that there was not really any backend infomation that needed to be passed that coulded just be handle in the frontend alone so i just settled to making this a simple front end site pending further updates to the site.


**script.js** contains javascript frontend code the add responsiveness to the site. Jquery was used as opposed to normal javascript DOM so as to reduce the lines of code a bit. The code in this file simple justs adds responsiveness to the first section of the page by including a fadein effect on the load eventlistener for the texts in that section. For the second section it includes a fadein effect on the scroll eventlistener for the *skills cards* in that section in the home page and the *projects card* in the projects page. for the navbar it adds a mouse in and mouse out effect for the navigation buttons.


**image** is the directory that contains all the images in the site from the home page to the projects page.
