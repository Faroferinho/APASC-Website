# **General Stuff**

- [x]  Fix Indentation;
- [x]  Create a single CSS file to be referenced in the project;
- [x]  Create a single JavaScript file to be referenced in the project;
- [ ]  Check if there is any real need to have 17 index.html;
- [ ]  Rename if appropriate;
- [ ]  Check the PHP file for the APIs being called:
    - [ ]  WordPress;
    - [ ]  Movable Type;
    - [ ]  MetalWeblog;
    - [ ]  Blogger;

# **Refactoring**

## **Index.html:**

- [x]  Check if there is no way to collapse all the link files to remove a few lines of code;
- [x]  Confirm the need to keep the wp css classes;
- [x]  Fix bad line breaks;
- [x]  Group all <meta/> tags together;
- [x]  Remove the empty pair of parenthesis following the parenthesis holding the function in the first script tag inside the body;
- [x]  Fix the problem with the rolling text not being aligned with the full page length;
- [ ]  Check if there's any way to optimize the news segment (the part of the website that pulls info from the Instagram page);
- [ ]  index(4 hex).html:
    - [ ]  They all redirect to the correct page;

## **Atuacao:**

- [x]  Check if there is no way to collapse all the link files to remove a few lines of code;
- [x]  Confirm the need to keep the wp css classes;
- [x]  Fix bad line breaks;
- [x]  Group all <meta/> tags together;
- [ ]  Same problem with the banner in the first page, where the "Quer somar forças com a APASC?" is not on the full page width;

## **Comments\Feed:**

- [ ]  Make this forum work could be a fun little idea;

## **Contato:**

- [x]  Check if there is no way to collapse all the link files to remove a few lines of code;
    - [x]  index;
    - [x]  com;
    - [x]  net;
    - [x]  optusnet;
- [x]  Confirm the need to keep the wp css classes;
    - [x]  index;
    - [x]  com;
    - [x]  net;
    - [x]  optusnet;
- [x]  Fix bad line breaks;
    - [x]  index;
    - [x]  com;
    - [x]  net;
    - [x]  optusnet;
- [x]  Group all <meta/> tags together;
    - [x]  index;
    - [x]  com;
    - [x]  net;
    - [x]  optusnet;
- [ ]  Mouse Pointer just disappears in the contact us form lol (the gray background mixes with the grey "insert text" pointer);
- [ ]  Add a "* = necessary question" to the contact us form;
- [ ]  com:
    - [ ]  Like the forum page, this could be fun to do;

## **Docs & Transparencia:**

- [x]  Check if there is no way to collapse all the link files to remove a few lines of code;
- [x]  Confirm the need to keep the wp css classes;
- [x]  Group all <meta/> tags together;
- [x]  Fix bad line breaks;

## **Feed:**

- [ ]  idk but turning it into a blog (even if just copping the posts from Instagram) could be fun;

## **História:**

- [x]  Check if there is no way to colapse all the link files to remove a few lines of code;
- [x]  Confirm the need to keep the wp css classes;
- [x]  Group all <meta/> tags together;
- [x]  Fix bad line breaks;
- [ ]  Make the timelime of ranges to be two points (ex: '95 ~ '99 -> point + dashed line + point)
- [ ]  Make a card, and when you click on it, a new block apears with the text with more deep information;

## **Quem somos:**

- [x]  Check if there is no way to colapse all the link files to remove a few lines of code;
- [x]  Confirm the need to keep the wp css classes;
- [x]  Group all <meta/> tags together;
- [x]  Fix bad line breaks;

# **Implement a framework**

- [ ]  Create a layout to put the header menu and the footer in every page without having to have multiple copies of the exact same block of code;
- [ ]  Generate a component for the carrousel that shall be added with the component slides, also add pointers to left and right for better movability;
- [ ]  Create a component "Card" to display information from a .xml/.json;
- [ ]  Make a component for the 'frentes' sliding Horizontal information;
- [ ]  turn the search engine page to a component/widget;
- [ ]  Use a widget to create automatically the pictures from the 'Docs & Transparencia' page;
- [ ]  Make a component for the document cards;
- [ ]  Make a component with the image + title + description;