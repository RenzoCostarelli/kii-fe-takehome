# Design Overview

## Description

For this challenge, I chose a dark visual style with a Kii-inspired gradient to add color and highlight key interface elements.

I used Excalidraw to create a quick wireframe and validate the layout before implementation.

Prototype:
https://excalidraw.com/#json=9fWHrAUhO7NstC_93kZY5,vI4ebIQrORlJ2_ST7GcJUA

## UX

The primary focus of this project is usability and efficiency.

### Usability Features

- Custom token selector with a text-based search filter to quickly locate tokens.
- When a token is selected on the Sell page, focus is automatically moved to the amount input to reduce unnecessary interactions.
- Token suggestions:
  - If the user has no sell history, suggestions are based on the highest-priced tokens.
  - If the user has existing history, the three most frequently traded tokens are displayed first.

- All interactive elements include hover and focus states to provide clear visual feedback.
- Added filtering and sorting options on the Tokens page to improve discoverability and navigation.
- The USD equivalent updates in real time as the user types or when exchange rates are refreshed.
- Success sell overlay message

## Possible improvements

What would i do with more time or for a production ready application

- Create more reusable components.
- Add filters and sort to history page.
- Add a splash screen
- Add a logo
