# Ah Cong's Mahjong Session

A single-page website with the house rules for Ah Cong's mahjong sessions, so players can check payouts and rules on their phones during a game.

## What's on the page

- **Payout Details**: how much the shooter pays, and how much each player pays for 自摸, from 1 to 5 tai
- **Special Hands**: the special hands in effect and their tai
- **Rules**: the game rules in effect
- **Side Payments**: payments for 杠, flowers and animals
- **Misc Rules**: general house rules

Everything except Payout Details opens in a modal, which can only be closed with its **X** button.

## Running it

There is nothing to install or build. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/calvinsim2/AhCongMJSessionDetails.git
```

## Project structure

| File | Purpose |
|---|---|
| `index.html` | All the page content, including the payouts and rules |
| `style.css` | Styling, with the colours defined as variables at the top |
| `app.js` | Opens and closes the modals, and sets the footer year |
| `images/` | The dragon tiles and the site icon |

Built with plain HTML, CSS and JavaScript.

## Making changes

### Update a payout or rule

Edit the table row or list item in `index.html`.

### Add a new modal

Add a section inside `<div class="modal-sections">` in `index.html`:

```html
<div class="modal-section">
    <button type="button" class="modal-open" data-modal-id="example-modal">View Example</button>

    <dialog id="example-modal" class="modal" closedby="none" aria-labelledby="example-title">
        <div class="modal-header">
            <h2 id="example-title">Example</h2>
            <button type="button" class="modal-close" aria-label="Close">&times;</button>
        </div>
        <ul>
            <li>First item</li>
            <li class="modal-note">** An optional highlighted note</li>
        </ul>
    </dialog>
</div>
```

`data-modal-id` must match the `id` of the `<dialog>`. No changes to `app.js` or `style.css` are needed.

## Browser support

Use an up-to-date version of Chrome, Edge, Firefox or Safari. The page relies on newer features such as `<dialog>` and the CSS `:has()` selector.
