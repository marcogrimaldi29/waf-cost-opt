# Accessibility

I want every architect using these notes to be able to read them and get around the site, including people who use a keyboard instead of a mouse, a screen reader, screen magnification, high zoom or any other assistive technology. This statement covers what the site does today, how it was last checked, where it still falls short, and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** This is the goal that guides the work, not a claim of conformance. The site has been checked against it by me, as described under [Latest Check](#-latest-check), not audited by a third party.

---

## ✅ What's in Place

- **Keyboard:** every link and control works from the keyboard and shows a visible focus outline. A **Skip to main content** link comes first on every page. **Previous** and **Next** buttons lead to the neighbouring pages, and a **Back to top** button comes near the end of every page. On narrow screens, the menu button opens and closes the navigation and tells assistive technology whether it's open. Wide tables that scroll sideways can take keyboard focus, so you can scroll them with the arrow keys.
- **Search:** type in the search box, move through the results with the up and down arrow keys, press **Enter** to open one, and press **Esc** to clear the search. A screen reader announces the number of results and the result you've moved to.
- **Screen readers:** each page declares its language and uses landmarks for the header, the main and secondary navigation, search, the main content and the footer. The sidebar marks the page you're on, the menu button has a text label, and headings follow in order without skipping levels.
- **Diagrams:** every diagram has a name and a short description that a screen reader announces, and the text around it explains what it shows.
- **Colour and contrast:** all text, including the labels inside diagrams and the titles of note and warning callouts, meets the WCAG AA contrast ratio of 4.5:1. Links in running text are underlined, and callouts start with an emoji and a title as well as a colour, so colour is never the only signal.
- **Zoom and small screens:** the layout reflows down to 320 pixels wide (the equivalent of 400% zoom) without the page scrolling sideways. The sidebar folds into a menu.
- **Print:** printing drops the sidebar and the header and prints the notes on their own.

## 🔍 Latest Check

**December 10, 2026.** I checked all seven pages, the home page and pages 00 to 05, with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules. I scanned each page at desktop width (1,280 pixels) and at 320 pixels, loading it fresh each time and waiting until every diagram had rendered. The site has one theme, a dark one, so there's no second theme to check. I also ran axe with the navigation menu open and with search results showing, at both widths, and with a search that finds nothing.

Axe can't measure text inside diagrams or text added by CSS, so I measured it separately: every diagram's node and edge labels, the callout titles, the search results in their normal and selected states, and buttons while they have focus. By hand, I also checked the order of keyboard focus, tabbing backwards from the top of a page, that nothing hidden can take focus, the focus outline on the search box and the buttons, reflow at 320 pixels, scrolling wide tables with the keyboard, search with the arrow keys, **Enter** and **Esc**, the names of diagrams, table markup, alt text and heading levels.

The first pass, on the live site, found these WCAG failures:

- **Contrast (1.4.3):** white text on light green and red diagram boxes (2.1:1 to 3.8:1), diagram edge labels (4.4:1), the **📝 Note** and **⚠️ Important** callout titles (about 1.2:1 and 2.9:1), the **Get Started** and **Next** buttons (2.9:1), the footer credit line (2.2:1), the theme credit on narrow screens (4.1:1), and the page path and section titles in search results (1.9:1 and 3.7:1)
- **Focus visible (2.4.7):** the **Get Started** and **Next** buttons showed almost no change when they took keyboard focus
- **Keyboard (2.1.1):** wide tables that scroll sideways on narrow screens couldn't take keyboard focus
- **Name, role and value (4.1.2):** the arrow keys moved through search results without telling a screen reader which result was selected
- **Status messages (4.1.3):** nothing announced how many search results there were

It also found best-practice issues: a second footer landmark in the sidebar, diagrams without a name, and faint underlines on links in running text.

All of them were fixed. A re-check of the same pages, widths and states found no violations, every measured text now reaches at least 4.5:1, and the keyboard checks passed.

Automated tools catch only part of what matters, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or another assistive technology, treat it as a bug and report it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above are automated or done by keyboard. Nobody has yet worked through the notes with NVDA, JAWS or VoiceOver.
- **No automated check runs when the site is built,** so a later change could introduce a problem that stays until the next manual check.
- **Diagrams are drawn as images.** A screen reader gets each diagram's name and a one-line description, plus the explanation in the text around it, but it may not be able to follow the diagram box by box.
- **Wide tables scroll sideways** on narrow screens rather than shrinking the text. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **Dark theme only.** There's no light theme to switch to.
- **English only.** The notes follow Microsoft's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/waf-cost-opt/issues/new?template=ISSUE_TEMPLATE.md), tick **Bug** (or **Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what got in the way
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: WAF Cost Optimization"**.

## 🔄 What Happens Next

Barriers that stop you reading or moving around the notes come first, ahead of other site bugs and content suggestions. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/waf-cost-opt/blob/main/.github/CONTRIBUTING.md) explains. If a fix will take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 10, 2026.*
