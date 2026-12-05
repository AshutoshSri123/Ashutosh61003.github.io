import { test, expect } from "@playwright/test";
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [320, 568],
  [844, 390],
]) {
  test(`minimal homepage fits ${width}×${height} without scrolling`, async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Ashutosh Srivastava" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ashutosh Srivastava", exact: true })).toBeVisible();
    await page.mouse.wheel(0, 900);
    expect(
      await page.evaluate(() => ({
        height: document.documentElement.scrollHeight,
        width: document.documentElement.scrollWidth,
        scroll: scrollY,
        body: document.body.scrollTop,
      })),
    ).toEqual({ height, width, scroll: 0, body: 0 });
    await expect(page.locator(".landing-portrait")).toHaveCSS(
      "border-radius",
      "50%",
    );
    expect(errors).toEqual([]);
  });
}
test("theme switches immediately and both portraits remain preloaded", async ({
  page,
}) => {
  await page.goto("/");
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".landing-portrait img")].every(
      (i) => i.complete && i.naturalWidth,
    ),
  );
  await expect(page.locator(".landing-portrait-light")).toHaveAttribute("src", "/images/ashutosh-diptych-light.webp");
  expect(await page.locator("body").evaluate(el => getComputedStyle(el).transitionDuration)).toBe("0s");
  expect(await page.locator(".landing-portrait-dark").evaluate(el => getComputedStyle(el).transitionDuration)).toBe("0s");
  const images = [];
  page.on("request", (r) => {
    if (r.resourceType() === "image") images.push(r.url());
  });
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(4, 4, 4)",
  );
  await expect(page.locator(".landing-portrait-dark")).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(page.locator(".landing-portrait-dark")).toHaveAttribute(
    "src",
    "/images/ashutosh-diptych-dark.webp",
  );
  expect(images).toEqual([]);
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to light mode" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(252, 252, 252)",
  );
});
for (const [theme, background] of [["light", "rgb(252, 252, 252)"], ["dark", "rgb(4, 4, 4)"]]) {
  test(`the ${theme} background is ready before the app runs on direct entries and reloads`, async ({ page }) => {
    await page.addInitScript(value => localStorage.setItem("personal-theme", value), theme);
    await page.route("**/main.jsx", route => route.abort());

    for (const path of ["/", "/work/", "/projects/", "/timeline/", "/contact/"]) {
      await page.goto(path);
      await expect(page.locator("#root")).toBeEmpty();
      for (const selector of ["html", "body"]) {
        await expect(page.locator(selector)).toHaveCSS("background-color", background);
        await expect(page.locator(selector)).toHaveCSS("background-image", "none");
      }
      await page.reload();
      await expect(page.locator("body")).toHaveCSS("background-color", background);
    }
  });
}

test("the desktop navbar opens the five portfolio pages under the main domain", async ({ page }) => {
  const authRequests = [];
  page.on("request", request => {
    if (/firebase|firestore|identitytoolkit|securetoken/i.test(request.url())) authRequests.push(request.url());
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const dock = page.getByRole("navigation", { name: "Desktop navigation" });
  await expect(dock.getByRole("link")).toHaveText(["Home", "Work", "Projects", "Timeline", "Contact"]);
  for (const [label, path, title] of [
    ["Work", "/work", "Experience"], ["Projects", "/projects", "Projects"],
    ["Timeline", "/timeline", "A life, so far."], ["Contact", "/contact", "Contact"],
    ["Home", "/", "Ashutosh Srivastava"],
  ]) {
    const link = dock.getByRole("link", { name: label, exact: true });
    await link.click();
    await expect(page).toHaveURL("http://127.0.0.1:5177" + path);
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(4, 4, 4)");
    await expect(page.locator("body")).toHaveCSS("background-image", "none");
  }
  expect(authRequests).toEqual([]);
});

test("projects and certifications are available directly on a narrow mobile screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/projects/");
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await expect(page.locator(".portfolio-detail")).toHaveCount(23);
  const project = page.locator(".portfolio-detail").filter({ hasText: "Parkinson’s Detection" });
  await project.locator("summary").click();
  await expect(project.getByRole("link", { name: "Project report" })).toHaveAttribute("href", "/files/parkinsons-disease-report.pdf");

  await page.goto("/work#certifications");
  await expect(page.getByRole("heading", { name: "Certifications" })).toBeInViewport();
  await expect(page.locator(".portfolio-credentials a")).toHaveCount(9);
  await expect(page.getByRole("link", { name: "Azure AI Fundamentals (AI-900)" })).toHaveAttribute("href", /^https:\/\/drive\.google\.com/);
  await page.goto("/work#hugsy-work");
  await expect(page.getByRole("heading", { name: "Hugsy" })).toBeInViewport();
});

test("the public contact form submits without an account", async ({ page }) => {
  await page.route("https://formsubmit.co/ajax/*", route => route.fulfill({ json: { success: "true" } }));
  await page.goto("/contact/");
  await expect(page.getByRole("link", { name: "ashu.61003@gmail.com" })).toHaveAttribute("href", "mailto:ashu.61003@gmail.com");
  await page.getByText("Send a message", { exact: true }).click();
  await page.getByLabel("Your name").fill("Portfolio Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("Message", { exact: true }).fill("I’d like to talk about a project.");
  const request = page.waitForRequest("https://formsubmit.co/ajax/*");
  await page.getByRole("button", { name: "Send message" }).click();
  expect((await request).postDataJSON()).toMatchObject({ name: "Portfolio Visitor", email: "visitor@example.com" });
  await expect(page.getByRole("status")).toHaveText("Message sent.");
});

test("retired portfolio bookmarks land at their top-level destinations", async ({ page }) => {
  for (const [before, after] of [
    ["/portfolio", "/"], ["/portfolio/work#hugsy-work", "/work#hugsy-work"],
    ["/portfolio/project", "/projects"], ["/portfolio/projects/", "/projects"],
    ["/portfolio/certifications/", "/work#certifications"], ["/portfolio/contact", "/contact"],
  ]) {
    await page.goto(before);
    await expect(page).toHaveURL("http://127.0.0.1:5177" + after);
  }
});

test("retired personal pages return to the minimal homepage", async ({
  page,
}) => {
  for (const route of [
    "/identity", "/thoughts", "/blogs", "/dreams", "/login", "/privacy",
    "/about",
    "/opinions",
    "/beliefs",
    "/story",
    "/connect",
    "/messages",
    "/spaces",
    "/admin",
    "/opinions/old-entry",
  ]) {
    await page.goto(route);
    await expect(page).toHaveURL("http://127.0.0.1:5177/");
    await expect(page.getByRole("heading", { name: "Ashutosh Srivastava", exact: true })).toBeVisible();
  }
});

test("mobile intro and page menu fit and support closing and navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".landing-intro")).toBeVisible();
  const portrait = await page.locator(".landing-portrait").boundingBox();
  const intro = await page.locator(".landing-intro").boundingBox();
  const dock = await page.locator(".mobile-dock").boundingBox();
  expect(portrait.y).toBeLessThan(160);
  expect(intro.y + intro.height).toBeLessThan(dock.y);
  await page.getByRole("button", { name: "Open page menu" }).click();
  await expect(page.getByRole("navigation", { name: "All pages" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close page menu", exact: true }).last()).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open page menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open page menu" }).click();
  await page.getByRole("navigation", { name: "All pages" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("mobile header clock ticks and the full-width menu wraps the toggle", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  const clock = page.locator(".landing-clock");
  await expect(clock).toHaveText(/\d{2}:\d{2}:\d{2}/);
  const initial = await clock.textContent();
  await expect(clock).not.toHaveText(initial);
  await expect(page.locator(".landing-date")).toHaveText(/\d{1,2}(st|nd|rd|th) [A-Z][a-z]+ \d{4}/);
  const intro = await page.locator(".landing-intro").boundingBox();
  const dock = await page.locator(".mobile-dock").boundingBox();
  expect(intro.y + intro.height).toBeLessThan(dock.y);
  await page.getByRole("button", { name: "Open page menu" }).click();
  await expect.poll(async () => Math.round((await page.locator(".mobile-menu").boundingBox()).width)).toBe(335);
  await expect(page.locator(".mobile-menu-surface path")).toBeVisible();
});

test("the mobile dock exposes exactly the five portfolio destinations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dock = page.getByRole("navigation", { name: "Main navigation" });
  await expect(dock.getByRole("link")).toHaveText(["Home", "Work", "Projects", "Timeline", "Contact"]);
  await dock.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeVisible();
  await expect(page.locator(".landing-date")).toBeVisible();
});
test("holding the dock reveals labels, and holding and sliding the plus selects a page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dock = page.locator(".mobile-dock");
  const home = await dock.getByRole("link", { name: "Home", exact: true }).boundingBox();
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(700);
  await expect(page.locator(".mobile-navigation")).not.toHaveClass(/is-pressed/);
  await expect(page.locator(".mobile-navigation")).toHaveClass(/is-pressed/);
  await expect(dock.locator(".dock-label").first()).toHaveCSS("opacity", "1");
  await page.mouse.up();
  await expect(page.locator(".mobile-navigation")).not.toHaveClass(/is-pressed/);
  const plus = await page.getByRole("button", { name: "Open page menu" }).boundingBox();
  await page.mouse.move(plus.x + plus.width / 2, plus.y + plus.height / 2);
  await page.mouse.down();
  await expect(page.locator(".mobile-navigation")).toHaveClass(/is-expanded/);
  await page.mouse.move(plus.x + plus.width / 2, plus.y + plus.height / 2 - 16, { steps: 5 });
  await expect(page.locator(".gesture-selected")).toHaveText("Home");
  await page.mouse.move(plus.x + plus.width / 2 + 16, plus.y + plus.height / 2 - 16);
  await expect(page.locator(".gesture-selected")).toHaveText("Work");
  await page.mouse.up();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.locator(".mobile-navigation")).not.toHaveClass(/is-expanded/);
});

test("press immediately grows the circle and steers within all grid boundaries", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".mobile-menu-toggle");
  const plus = await toggle.boundingBox();
  let x = plus.x + plus.width / 2, y = plus.y + plus.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  // Pointer down activates steering without advancing a hold timer.
  await expect(page.locator(".mobile-navigation")).toHaveClass(/is-steering/);
  await expect(toggle).toHaveCSS("transform", "matrix(1.4, 0, 0, 1.4, 0, 0)");
  await expect(toggle.locator("svg")).toHaveCSS("opacity", "0");

  const move = async (dx, dy, label) => {
    x += dx; y += dy;
    await page.mouse.move(x, y);
    await expect(page.locator(".gesture-selected")).toHaveText(label);
  };
  await move(-32, 0, "Home");
  await move(16, 0, "Work");
  await move(32, 0, "Timeline");
  await move(32, 0, "Timeline");
  await move(-16, 0, "Projects");
  await move(0, 16, "Contact");
  await move(16, 0, "Contact"); // The last row has one cell.
  await move(0, 16, "Contact");
  await move(0, -16, "Home");
  await move(16, 16, "Contact"); // Diagonal movement follows both axes.
  await page.mouse.up();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(toggle.locator("svg")).toHaveCSS("opacity", "1");
  await expect(page.locator(".mobile-navigation")).not.toHaveClass(/is-steering/);
});

test("releasing without steering and cancellation restore the held button", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".mobile-menu-toggle");
  const box = await toggle.boundingBox();
  await page.mouse.move(box.x + 29, box.y + 29);
  await page.mouse.down();
  await expect(page.locator(".mobile-navigation")).toHaveClass(/is-steering/);
  await page.mouse.up();
  await expect(page).toHaveURL("http://127.0.0.1:5177/");
  await expect(toggle.locator("svg")).toHaveCSS("opacity", "1");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.mouse.down();
  await expect(page.locator(".mobile-navigation")).toHaveClass(/is-steering/);
  await toggle.dispatchEvent("pointercancel", { pointerId: 1 });
  await page.mouse.up();
  await expect(page.locator(".mobile-navigation")).not.toHaveClass(/is-steering/);
  await expect(toggle.locator("svg")).toHaveCSS("opacity", "1");
  await expect(page).toHaveURL("http://127.0.0.1:5177/");
});
test("quick dock taps never leave delayed expansion and repeated menu closing clears its surface", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const intro = page.locator(".landing-intro");
  await expect(intro).not.toContainText("🌱");
  await expect(intro).toHaveCSS("font-weight", "400");
  await expect(intro.locator("strong")).toHaveText("Ashutosh");
  const home = await page.locator(".mobile-dock a").first().boundingBox();
  await page.mouse.move(home.x + 20, home.y + 20);
  await page.mouse.down();
  await page.waitForTimeout(100);
  await page.mouse.up();
  await page.waitForTimeout(1100);
  await expect(page.locator(".mobile-navigation")).not.toHaveClass(/is-pressed/);
  for (let i = 0; i < 4; i++) {
    await page.getByRole("button", { name: "Open page menu" }).click();
    await page.getByRole("button", { name: "Close page menu", exact: true }).last().click();
  }
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator(".mobile-menu")).toHaveCSS("visibility", "hidden");
  await expect(page.locator(".mobile-menu")).toHaveCSS("opacity", "0");
  await expect(page.locator(".mobile-dock")).toHaveCSS("height", "58px");
  await expect(page.locator(".dock-label").first()).toHaveCSS("opacity", "0");
});

for (const theme of ["light", "dark"]) {
  test(`steering highlight is brighter in ${theme} mode`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    if (theme === "dark") await page.getByRole("button", { name: "Switch to dark mode" }).click();
    const toggle = page.locator(".mobile-menu-toggle");
    const box = await toggle.boundingBox();
    await page.mouse.move(box.x + 29, box.y + 29);
    await page.mouse.down();
    await expect(page.locator(".mobile-navigation")).toHaveClass(/is-steering/);
    await expect.poll(() => page.evaluate(() => {
      const context = document.createElement("canvas").getContext("2d");
      const brightness = (selector) => {
        context.fillStyle = getComputedStyle(document.querySelector(selector)).backgroundColor;
        context.fillRect(0, 0, 1, 1);
        return context.getImageData(0, 0, 1, 1).data[0];
      };
      return brightness(".gesture-selected > span") - brightness(".mobile-menu-grid a:not(.gesture-selected) > span");
    })).toBeGreaterThan(10);
    await page.mouse.up();
  });
}

test("navigation pulses for touch, hold, each new selection and release", async ({ page }) => {
  await page.addInitScript(() => {
    window.hapticCalls = [];
    Object.defineProperty(navigator, "vibrate", { configurable: true, value: (pattern) => {
      window.hapticCalls.push(pattern);
      return true;
    } });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".mobile-menu-toggle");
  const box = await toggle.boundingBox();
  const x = box.x + 29, y = box.y + 29;
  await page.mouse.move(x, y);
  await page.mouse.down();

  await expect(page.locator(".mobile-navigation")).toHaveClass(/is-steering/);
  expect(await page.evaluate(() => window.hapticCalls)).toEqual([[14, 24, 20], [8, 20, 12]]);
  await page.mouse.move(x + 16, y);
  await expect(page.locator(".gesture-selected")).toHaveText("Work");
  await page.mouse.move(x + 32, y);
  await expect(page.locator(".gesture-selected")).toHaveText("Projects");
  await page.mouse.move(x + 32, y - 16); // Clamped edge does not pulse.
  expect(await page.evaluate(() => window.hapticCalls)).toEqual([[14, 24, 20], [8, 20, 12], 10, 10]);
  await page.mouse.move(x + 16, y - 16);
  await expect(page.locator(".gesture-selected")).toHaveText("Work");
  await page.mouse.move(x, y - 16);
  await expect(page.locator(".gesture-selected")).toHaveText("Home");
  await page.mouse.up();
  expect(await page.evaluate(() => window.hapticCalls.at(-1))).toBe(12);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Home", exact: true }).click();
  expect(await page.evaluate(() => window.hapticCalls.at(-1))).toBe(8);
});

for (const mode of ["missing", "throws"]) {
  test(`navigation works when vibration ${mode}`, async ({ page }) => {
    await page.addInitScript((mode) => {
      Object.defineProperty(navigator, "vibrate", { configurable: true, value: mode === "missing" ? undefined : () => { throw new Error("Unavailable"); } });
    }, mode);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open page menu" }).click();
    await page.getByRole("navigation", { name: "All pages" }).getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/\/projects$/);
  });
}

for (const [width, height] of [[390, 844], [320, 568], [1440, 900]]) {
  test(`timeline scrolls around a central focus at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/timeline/");
    await page.locator(".life-window").evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
    await expect(page.getByRole("heading", { name: "A life, so far.", exact: true })).toBeVisible();
    const scroller = page.getByRole("region", { name: "Life timeline, scroll to explore" });
    const current = page.locator(".life-event[aria-current=step]");
    await expect(current).toContainText("Born on 6 October 2003");
    expect(await scroller.evaluate(el => el.scrollHeight > el.clientHeight)).toBe(true);
    const box = await scroller.boundingBox();
    const first = await current.boundingBox();
    expect(Math.abs(first.y + first.height / 2 - box.y - box.height / 2)).toBeLessThan(5);
    await scroller.focus();
    await page.keyboard.press("PageDown");
    await expect(current).not.toContainText("The beginning");
    await scroller.evaluate(el => { el.scrollTop = el.scrollHeight; });
    await expect(current).toContainText("Flurn");
    const last = await current.boundingBox();
    expect(Math.abs(last.y + last.height / 2 - box.y - box.height / 2)).toBeLessThan(5);
    expect(await page.evaluate(() => scrollY)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.goto("/");
    await page.mouse.wheel(0, 1000);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });
}
test("Timeline replaces Photos and the old personal photo route redirects", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open page menu" }).click();
  const menu = page.getByRole("navigation", { name: "All pages" });
  await expect(menu.getByRole("link", { name: "Photos", exact: true })).toHaveCount(0);
  await expect(menu.getByRole("link")).toHaveCount(5);
  await menu.getByRole("link", { name: "Timeline", exact: true }).click();
  await expect(page).toHaveURL(/\/timeline$/);
  await expect(page.locator(".life-event")).toHaveCount(11);
  await page.goto("/photography/");
  await expect(page).toHaveURL(/\/timeline$/);
});
test("timeline follows the dark theme and reduced-motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/timeline");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveClass(/personal-dark/);
  await expect(page.locator(".life-scroll")).toHaveCSS("scroll-snap-type", "none");
  await expect(page.locator(".life-copy p").first()).toHaveCSS("color", "rgb(232, 232, 232)");
  await expect(page.locator(".life-copy").first()).toHaveCSS("transform", "none");
  await expect(page.getByRole("heading", { name: "The beginning", exact: true })).toBeVisible();
});

for (const colorScheme of ["light", "dark"]) {
  test(`browser tab portrait follows ${colorScheme} browser theme and live changes`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    const icon = page.locator('#browser-tab-icon');
    await expect(icon).toHaveAttribute('href', `/images/ashutosh-tab-${colorScheme}.svg`);
    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(icon).toHaveAttribute('href', `/images/ashutosh-tab-${colorScheme}.svg`);
    const nextTheme = colorScheme === 'dark' ? 'light' : 'dark';
    await page.emulateMedia({ colorScheme: nextTheme });
    await expect(icon).toHaveAttribute('href', `/images/ashutosh-tab-${nextTheme}.svg`);
    expect(await page.evaluate(async () => {
      const image = new Image();
      image.src = document.querySelector('#browser-tab-icon').href;
      await image.decode();
      return image.naturalWidth > 0;
    })).toBe(true);
  });
}

for (const [width, height] of [[1240, 1000], [390, 844], [320, 568], [844, 390]]) {
  test(`portrait and editorial introduction fit ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.locator('.landing-profile').evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
    const portrait = await page.locator('.landing-portrait').boundingBox();
    const heading = await page.locator('.landing-content h1').boundingBox();
    const intro = await page.locator('.landing-intro').boundingBox();
    expect(portrait.width).toBeCloseTo(portrait.height, 0);
    expect(heading.x).toBeGreaterThanOrEqual(portrait.x + portrait.width);
    expect(intro.y).toBeGreaterThan(portrait.y + portrait.height);
    expect(intro.y + intro.height).toBeLessThan(height - (width <= 600 ? 90 : 10));
    await expect(page.locator('.landing-content h1')).toHaveCSS('font-style', 'italic');
    await expect(page.locator('.landing-portrait')).toHaveCSS('border-radius', '50%');
    await page.emulateMedia({ colorScheme: 'dark' });
    const corners = await page.evaluate(async () => {
      const img = new Image();
      img.src = document.querySelector('#browser-tab-icon').href;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      return { width: img.naturalWidth, height: img.naturalHeight, corner: ctx.getImageData(0, 0, 1, 1).data[3], center: ctx.getImageData(64, 64, 1, 1).data[3] };
    });
    expect(corners).toEqual({ width: 128, height: 128, corner: 0, center: 255 });
  });
}

test('life introduction links lead to pages and name uses Newsreader Italic', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.landing-content h1')).toHaveCSS('font-family', 'Newsreader, serif');
  expect(await page.evaluate(() => document.fonts.check('italic 40px Newsreader'))).toBe(true);
  const intro = page.locator('.landing-intro');
  await expect(intro).toContainText('VIT-AP graduate');
  await expect(intro).toContainText('press the round button to steer immediately');
  for (const [name, path] of [['timeline','/timeline'],['projects','/projects'],['certifications','/work#certifications'],['get in touch','/contact']]) {
    const link = intro.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href',path);
    await expect(link).toHaveCSS('font-weight','700');
    expect(await link.evaluate(el => getComputedStyle(el).textDecorationLine)).toContain('underline');
  }
  await intro.getByRole('link',{name:'get in touch', exact:true}).click();
  await expect(page).toHaveURL(/\/contact$/);
});

for (const width of [390]) {
  test(`inline plus opens full navbar at width ${width}`, async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto('/');
    await expect(page.locator('.mobile-navigation')).toBeVisible();
    await page.getByRole('button',{name:'Expand all pages'}).click();
    await expect(page.getByRole('navigation',{name:'All pages'})).toBeVisible();
    await page.getByRole('navigation',{name:'All pages'}).getByRole('link',{name:'Timeline',exact:true}).click();
    await expect(page).toHaveURL(/\/timeline$/);
  });
}

test('profile name stays on one line across phone and desktop widths', async ({page}) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const width of [280, 320, 360, 375, 390, 414, 430, 600, 768, 1440]) {
    await page.setViewportSize({width,height:900});
    const frame = await page.locator('.landing-profile').evaluate(el => {
      const title = el.querySelector('h1');
      const subtitle = el.querySelector('.landing-subtitle');
      const portrait = el.querySelector('.landing-portrait').getBoundingClientRect();
      const copy = el.querySelector('.landing-profile-copy').getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(title);
      return {lines:range.getClientRects().length, titleOverflow:title.scrollWidth-title.clientWidth, subtitleOverflow:subtitle.scrollWidth-subtitle.clientWidth, left:portrait.left, right:copy.right, portraitHeight:portrait.height, copyHeight:copy.height, topDifference:portrait.top-copy.top};
    });
    expect(frame.lines, `name at ${width}`).toBe(1);
    expect(frame.titleOverflow).toBeLessThanOrEqual(1);
    expect(frame.subtitleOverflow).toBeLessThanOrEqual(1);
    expect(frame.left).toBeGreaterThanOrEqual(0);
    expect(frame.right).toBeLessThanOrEqual(width);
    expect(frame.portraitHeight).toBeCloseTo(frame.copyHeight,0);
    expect(frame.topDifference).toBe(0);
  }
});

test('desktop introduction uses a centered narrow column and groups name with subtitle', async ({page}) => {
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const content = await page.locator('.landing-content').boundingBox();
  expect(content.width).toBeLessThanOrEqual(640);
  expect(content.x + content.width / 2).toBeCloseTo(720,0);
  for (const width of [1440,390]) {
    await page.setViewportSize({width,height:900});
    await expect(page.locator('.landing-profile-copy')).toHaveCSS('justify-content','flex-end');
    const gap = await page.locator('.landing-profile-copy').evaluate(el => {
      const title=el.querySelector('h1').getBoundingClientRect();
      const subtitle=el.querySelector('.landing-subtitle').getBoundingClientRect();
      return subtitle.top-title.bottom;
    });
    expect(gap).toBeLessThanOrEqual(1);
    expect(gap).toBeGreaterThanOrEqual(-1);
  }
});

for (const width of [601, 844, 1440]) {
  test(`desktop shows all labeled destinations in one row at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Desktop navigation' });
    await expect(nav).toBeVisible();
    await expect(nav.getByRole('link')).toHaveCount(5);
    await expect(page.locator('.mobile-menu-toggle')).toBeHidden();
    const boxes = await nav.getByRole('link').evaluateAll(links => links.map(link => {
      const box = link.getBoundingClientRect();
      const label = link.querySelector('span').getBoundingClientRect();
      const icon = link.querySelector('svg').getBoundingClientRect();
      return { y: box.y, right: box.right, below: label.top >= icon.bottom, text: link.textContent };
    }));
    expect(new Set(boxes.map(box => box.y)).size).toBe(1);
    expect(boxes.every(box => box.below && box.text && box.right <= width)).toBe(true);
    await nav.getByRole('link', { name: 'Timeline', exact: true }).click();
    await expect(page).toHaveURL(/\/timeline$/);
    await expect(nav).toBeVisible();
  });
}

for (const width of [390, 1440]) {
  test(`theme replays the reload entrance at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const finishEntrance = () => page.locator('.landing-intro > p').last().evaluate(async el => {
      await Promise.all(el.getAnimations().map(animation => animation.finished));
    });
    await finishEntrance();
    for (const mode of ['dark', 'light', 'dark', 'light']) {
      await page.getByRole('button', { name: `Switch to ${mode} mode` }).click();
      const state = await page.evaluate(() => ({
        background: getComputedStyle(document.body).backgroundColor,
        color: getComputedStyle(document.querySelector('.landing-intro p')).color,
        profile: document.querySelector('.landing-profile').getAnimations().map(a => a.animationName),
        paragraph: document.querySelector('.landing-intro p').getAnimations().map(a => a.animationName),
        navigation: document.querySelector(innerWidth > 600 ? '.desktop-navigation' : '.mobile-navigation').getAnimations().map(a => a.animationName),
      }));
      expect(state.background).toBe(mode === 'dark' ? 'rgb(4, 4, 4)' : 'rgb(252, 252, 252)');
      expect(state.color).toBe(mode === 'dark' ? 'rgb(232, 232, 232)' : 'rgb(34, 34, 34)');
      expect(state.profile).toContain('landing-text-enter');
      expect(state.paragraph).toContain('landing-text-enter');
      expect(state.navigation).toContain('landing-chrome-enter');
      await finishEntrance();
      await expect(page.locator('.landing-intro p').first()).toHaveCSS('opacity', '1');
    }
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(page.locator('.landing-profile')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('.landing-intro p').first()).toHaveCSS('animation-name', 'none');
  });
}

for (const [path, leadSelector, bodySelector] of [
  ["/work", ".portfolio-heading", ".work-page"],
  ["/projects", ".portfolio-heading", ".projects-page"],
  ["/timeline", ".life-heading", ".life-window"],
  ["/contact", ".portfolio-heading", ".contact-page"],
]) {
  test(`theme changes replay the staggered entrance on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const lead = page.locator(leadSelector);
    const body = page.locator(bodySelector);
    const finishEntrance = () => body.evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
    await finishEntrance();

    if (path === "/contact") {
      await page.getByText("Send a message", { exact: true }).click();
      await page.getByLabel("Your name").fill("Portfolio visitor");
    }
    if (path === "/projects") await page.locator(".portfolio-detail summary").first().click();
    if (path === "/timeline") {
      await page.locator(".life-scroll").evaluate(el => { el.scrollTop = el.scrollHeight; });
      await expect(page.locator(".life-event[aria-current=step]")).toContainText("Flurn");
    }

    for (const theme of ["dark", "light"]) {
      await page.getByRole("button", { name: `Switch to ${theme} mode` }).click();
      const animationState = await page.evaluate(([heading, content]) => [heading, content, ".mobile-navigation"].map(selector => {
        const element = document.querySelector(selector);
        return {
          running: element.getAnimations().map(animation => animation.animationName),
          delay: getComputedStyle(element).animationDelay,
        };
      }), [leadSelector, bodySelector]);
      expect(animationState).toEqual([
        { running: ["landing-text-enter"], delay: "0.12s" },
        { running: ["landing-text-enter"], delay: "0.35s" },
        { running: ["landing-chrome-enter"], delay: "0.12s" },
      ]);
      await expect(page.locator("body")).toHaveCSS("background-color", theme === "dark" ? "rgb(4, 4, 4)" : "rgb(252, 252, 252)");
      await finishEntrance();
    }

    if (path === "/contact") await expect(page.getByLabel("Your name")).toHaveValue("Portfolio visitor");
    if (path === "/projects") await expect(page.locator(".portfolio-detail").first()).toHaveAttribute("open", "");
    if (path === "/timeline") await expect(page.locator(".life-event[aria-current=step]")).toContainText("Flurn");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await expect(lead).toHaveCSS("animation-name", "none");
    await expect(body).toHaveCSS("animation-name", "none");
  });
}
