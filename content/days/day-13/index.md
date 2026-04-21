# Day 13 — Selenium Advanced

**Status:** Planned

**Focus:** Master Selenium's synchronization mechanisms, the Page Object Model design pattern, and handling complex web elements like alerts, frames, and browser windows.

## Topics

1. [Waits](waits) — Implicit wait, Explicit wait (WebDriverWait + ExpectedConditions), Fluent wait, why Thread.sleep is bad, common wait conditions, and practical examples.
2. [Page Object Model](page-object-model) — POM pattern explained, why it exists, creating page classes, @FindBy annotation, PageFactory, and a complete example with LoginPage + test.
3. [Handling Complex Elements](handling-complex-elements) — Alerts (accept/dismiss/getText/sendKeys), Frames (switchTo), Windows/Tabs (window handles), Actions class (hover, drag-drop, right-click), Screenshots, and JavaScript executor.

## Learning Goals

By the end of Day 13, you should be able to:

- Explain the difference between Implicit, Explicit, and Fluent waits
- Use WebDriverWait with ExpectedConditions for reliable test synchronization
- Design and implement the Page Object Model pattern
- Use PageFactory with @FindBy annotations
- Handle JavaScript alerts, iframes, and multiple browser windows
- Perform advanced user interactions with the Actions class
- Take screenshots programmatically for debugging and reporting
- Execute JavaScript in the browser when needed
- Answer advanced Selenium interview questions
