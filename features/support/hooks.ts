// -----------------------------------------------------------------------------
// Cucumber lifecycle hooks. Equivalent Java annotations live in a Hooks class.
// -----------------------------------------------------------------------------

import { AfterAll, Before, BeforeAll, After, setDefaultTimeout } from "@cucumber/cucumber";
// Java: import io.cucumber.java.Before;
// Java: import io.cucumber.java.After;
// Java: import io.cucumber.java.BeforeAll;
// Java: import io.cucumber.java.AfterAll;

import { chromium, type Browser } from "@playwright/test";
// Java: import com.microsoft.playwright.Playwright;
// Java: import com.microsoft.playwright.Browser;
// Java: import com.microsoft.playwright.BrowserType;

import { UitapWorld } from "@support/world";
// Java: import com.example.support.UitapWorld;

setDefaultTimeout(60_000);
// Java: (set via @io.cucumber.java.Before(timeout = 60_000) on each hook
// Java: or via cucumber.execution.timeout in cucumber.properties)

const BASE_URL = process.env.BASE_URL ?? "http://uitestingplayground.com";
// Java: private static final String BASE_URL =
// Java:     Optional.ofNullable(System.getenv("BASE_URL"))
// Java:             .orElse("http://uitestingplayground.com");

const HEADED = process.env.HEADED === "1";
// Java: private static final boolean HEADED = "1".equals(System.getenv("HEADED"));

let browser: Browser;
// Java: private static Browser browser;

BeforeAll(async function () {
  // Java: @BeforeAll public static void beforeAll() {

  browser = await chromium.launch({ headless: !HEADED });
  // Java: Playwright playwright = Playwright.create();
  // Java: browser = playwright.chromium().launch(
  // Java:     new BrowserType.LaunchOptions().setHeadless(!HEADED));
});

AfterAll(async function () {
  // Java: @AfterAll public static void afterAll() {

  await browser?.close();
  // Java: if (browser != null) browser.close();
});

Before(async function (this: UitapWorld) {
  // Java: @Before public void before(Scenario scenario) {

  this.browser = browser;
  // Java: this.browser = browser;   // passed in via DI

  this.context = await browser.newContext({ baseURL: BASE_URL, viewport: { width: 1366, height: 768 } });
  // Java: this.context = browser.newContext(
  // Java:     new Browser.NewContextOptions()
  // Java:         .setBaseURL(BASE_URL)
  // Java:         .setViewportSize(1366, 768));

  this.page = await this.context.newPage();
  // Java: this.page = this.context.newPage();

  this.initPageObjects();
  // Java: this.initPageObjects();
});

After(async function (this: UitapWorld, { result, pickle }) {
  // Java: @After public void after(Scenario scenario) {

  if (result?.status === "FAILED") {
    // Java: if (scenario.isFailed()) {

    const safeName = pickle.name.replace(/[^a-z0-9]+/gi, "_");
    // Java: String safeName = scenario.getName().replaceAll("[^a-zA-Z0-9]+", "_");

    await this.page.screenshot({ path: `reports/screenshots/${safeName}.png`, fullPage: true });
    // Java: byte[] bytes = this.page.screenshot(
    // Java:     new Page.ScreenshotOptions().setFullPage(true));
    // Java: scenario.attach(bytes, "image/png", safeName);
  }

  await this.page?.close();
  // Java: if (this.page != null) this.page.close();

  await this.context?.close();
  // Java: if (this.context != null) this.context.close();
});
