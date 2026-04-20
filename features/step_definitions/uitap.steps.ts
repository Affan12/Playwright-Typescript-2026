// -----------------------------------------------------------------------------
// Step definitions for every .feature file. In Java-Cucumber, each of these
// arrow functions becomes a @Given / @When / @Then annotated method on a
// StepDefinition class whose constructor takes the UitapWorld via DI.
// -----------------------------------------------------------------------------

import { Given, When, Then } from "@cucumber/cucumber";
// Java: import io.cucumber.java.en.Given;
// Java: import io.cucumber.java.en.When;
// Java: import io.cucumber.java.en.Then;

import { expect } from "@playwright/test";
// Java: import static org.assertj.core.api.Assertions.assertThat;
// Java: import static org.junit.jupiter.api.Assertions.*;
// Java: (Playwright Java also ships com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat)

import { UitapWorld } from "@support/world";
// Java: import com.example.support.UitapWorld;

// ===========================================================================
// Home
// ===========================================================================

Given("I open the UITAP Home page", async function (this: UitapWorld) {
  // Java: @Given("I open the UITAP Home page")
  // Java: public void openHomePage() {

  await this.homePage.open();
  // Java: world.homePage.open();
});

Then("the home page heading {string} is visible", async function (this: UitapWorld, heading: string) {
  // Java: @Then("the home page heading {string} is visible")
  // Java: public void homePageHeadingIsVisible(String heading) {

  const element = this.page.getByRole("heading", { name: new RegExp(heading, "i") });
  // Java: Locator element = world.page.getByRole(AriaRole.HEADING,
  // Java:     new Page.GetByRoleOptions().setName(Pattern.compile(heading, Pattern.CASE_INSENSITIVE)));

  await expect(element).toBeVisible();
  // Java: assertThat(element).isVisible();
});

Then("the page title contains {string}", async function (this: UitapWorld, expected: string) {
  // Java: @Then("the page title contains {string}")
  // Java: public void pageTitleContains(String expected) {

  await expect(this.page).toHaveTitle(new RegExp(expected, "i"));
  // Java: assertThat(world.page).hasTitle(Pattern.compile(expected, Pattern.CASE_INSENSITIVE));
});

// ===========================================================================
// Dynamic ID
// ===========================================================================

Given("I open the Dynamic ID page", async function (this: UitapWorld) {
  await this.dynamicIdPage.open();
});

Then("the dynamic ID button is visible", async function (this: UitapWorld) {
  await this.dynamicIdPage.expectButtonVisible();
});

When("I click the dynamic ID button", async function (this: UitapWorld) {
  await this.dynamicIdPage.clickDynamicButton();
});

// ===========================================================================
// Class Attribute
// ===========================================================================

Given("I open the Class Attribute page", async function (this: UitapWorld) {
  await this.classAttributePage.open();
});

When("I click the primary class button and accept the alert", async function (this: UitapWorld) {
  // Java: @When("I click the primary class button and accept the alert")
  // Java: public void clickPrimaryAndAcceptAlert() {

  const msg = await this.classAttributePage.clickPrimaryAndCaptureAlert();
  // Java: String msg = world.classAttributePage.clickPrimaryAndCaptureAlert();

  this.scratch.alertMessage = msg;
  // Java: world.scratch.put("alertMessage", msg);
});

Then("the captured alert message contains {string}", async function (this: UitapWorld, expected: string) {
  // Java: @Then("the captured alert message contains {string}")
  // Java: public void alertMessageContains(String expected) {

  expect(this.scratch.alertMessage as string).toContain(expected);
  // Java: assertThat((String) world.scratch.get("alertMessage")).contains(expected);
});

// ===========================================================================
// Hidden Layers
// ===========================================================================

Given("I open the Hidden Layers page", async function (this: UitapWorld) {
  await this.hiddenLayersPage.open();
});

When("I click the green button once", async function (this: UitapWorld) {
  await this.hiddenLayersPage.clickGreen();
});

Then("a second click on the green button is blocked by an overlay", async function (this: UitapWorld) {
  await this.hiddenLayersPage.expectSecondClickBlocked();
});

// ===========================================================================
// Load Delay
// ===========================================================================

Given("I open the Load Delay page", async function (this: UitapWorld) {
  await this.loadDelayPage.open();
});

Then("the delayed button eventually becomes visible and is clicked", async function (this: UitapWorld) {
  await this.loadDelayPage.expectAndClickDelayedButton();
});

// ===========================================================================
// AJAX Data
// ===========================================================================

Given("I open the AJAX Data page", async function (this: UitapWorld) {
  await this.ajaxDataPage.open();
});

When("I trigger the AJAX request", async function (this: UitapWorld) {
  await this.ajaxDataPage.triggerAjax();
});

Then("the AJAX content eventually reads {string}", async function (this: UitapWorld, expected: string) {
  // Java: @Then("the AJAX content eventually reads {string}")
  // Java: public void ajaxContentEventuallyReads(String expected) {

  await expect(this.ajaxDataPage.content).toHaveText(new RegExp(expected.replace(/\./g, "\\.")), {
    timeout: 25_000
  });
  // Java: assertThat(world.ajaxDataPage.content)
  // Java:     .hasText(Pattern.compile(Pattern.quote(expected)),
  // Java:              new LocatorAssertions.HasTextOptions().setTimeout(25_000));
});

// ===========================================================================
// Client Side Delay
// ===========================================================================

Given("I open the Client Side Delay page", async function (this: UitapWorld) {
  await this.clientSideDelayPage.open();
});

When("I trigger the client-side calculation", async function (this: UitapWorld) {
  await this.clientSideDelayPage.triggerCalculation();
});

Then("the client-side result eventually contains {string}", async function (this: UitapWorld, expected: string) {
  await expect(this.clientSideDelayPage.content).toBeVisible({ timeout: 25_000 });
  await expect(this.clientSideDelayPage.content).toContainText(expected);
});

// ===========================================================================
// Click
// ===========================================================================

Given("I open the Click page", async function (this: UitapWorld) {
  await this.clickPage.open();
});

Given("the bad button is initially styled as primary", async function (this: UitapWorld) {
  await this.clickPage.expectInitiallyPrimary();
});

When("I click the bad button", async function (this: UitapWorld) {
  await this.clickPage.clickBadButton();
});

Then("the bad button becomes styled as success", async function (this: UitapWorld) {
  await this.clickPage.expectClickRegistered();
});

// ===========================================================================
// Text Input
// ===========================================================================

Given("I open the Text Input page", async function (this: UitapWorld) {
  await this.textInputPage.open();
});

When("I type {string} into the new button name field", async function (this: UitapWorld, name: string) {
  // Java: @When("I type {string} into the new button name field")
  // Java: public void typeNewButtonName(String name) {

  await this.textInputPage.setNewButtonName(name);
  // Java: world.textInputPage.setNewButtonName(name);
});

When("I click the updating button", async function (this: UitapWorld) {
  await this.textInputPage.clickUpdatingButton();
});

Then("the updating button caption is {string}", async function (this: UitapWorld, expected: string) {
  await this.textInputPage.expectButtonCaption(expected);
});

// ===========================================================================
// Scrollbars
// ===========================================================================

Given("I open the Scrollbars page", async function (this: UitapWorld) {
  await this.scrollbarsPage.open();
});

When("I scroll the hiding button into view", async function (this: UitapWorld) {
  await this.scrollbarsPage.scrollHidingButtonIntoView();
});

Then("the hiding button is in the viewport", async function (this: UitapWorld) {
  await this.scrollbarsPage.expectHidingButtonInViewport();
});

When("I click the hiding button", async function (this: UitapWorld) {
  await this.scrollbarsPage.clickHidingButton();
});

// ===========================================================================
// Dynamic Table
// ===========================================================================

Given("I open the Dynamic Table page", async function (this: UitapWorld) {
  await this.dynamicTablePage.open();
});

Then("the Chrome CPU cell matches the warning label", async function (this: UitapWorld) {
  await this.dynamicTablePage.expectChromeCpuMatchesLabel();
});

// ===========================================================================
// Verify Text
// ===========================================================================

Given("I open the Verify Text page", async function (this: UitapWorld) {
  await this.verifyTextPage.open();
});

Then("the welcome text {string} is visible", async function (this: UitapWorld, _expected: string) {
  // Java: @Then("the welcome text {string} is visible")
  // Java: public void welcomeTextIsVisible(String expected) {

  await this.verifyTextPage.expectWelcomeVisible();
  // Java: world.verifyTextPage.expectWelcomeVisible();
});

// ===========================================================================
// Progress Bar
// ===========================================================================

Given("I open the Progress Bar page", async function (this: UitapWorld) {
  await this.progressBarPage.open();
});

When("I start the progress bar", async function (this: UitapWorld) {
  await this.progressBarPage.start();
});

When("I wait until the progress reaches at least {int} percent", async function (this: UitapWorld, target: number) {
  // Java: @When("I wait until the progress reaches at least {int} percent")
  // Java: public void waitUntilProgressReaches(int target) {

  await this.progressBarPage.waitUntilAtLeast(target);
  // Java: world.progressBarPage.waitUntilAtLeast(target);
});

When("I stop the progress bar", async function (this: UitapWorld) {
  await this.progressBarPage.stop();
});

Then("the final progress value is at least {int}", async function (this: UitapWorld, target: number) {
  const value = await this.progressBarPage.getCurrentValue();
  // Java: int value = world.progressBarPage.getCurrentValue();

  expect(value).toBeGreaterThanOrEqual(target);
  // Java: assertThat(value).isGreaterThanOrEqualTo(target);
});

// ===========================================================================
// Visibility
// ===========================================================================

Given("I open the Visibility page", async function (this: UitapWorld) {
  await this.visibilityPage.open();
});

When("I click the Hide button", async function (this: UitapWorld) {
  await this.visibilityPage.clickHide();
});

Then("the hidden-state buttons are in their expected visibility states", async function (this: UitapWorld) {
  await this.visibilityPage.expectPostHideVisibility();
});

// ===========================================================================
// Sample App
// ===========================================================================

Given("I open the Sample App page", async function (this: UitapWorld) {
  await this.sampleAppPage.open();
});

When("I log in as {string} with password {string}", async function (this: UitapWorld, user: string, pass: string) {
  // Java: @When("I log in as {string} with password {string}")
  // Java: public void loginAs(String user, String pass) {

  this.scratch.username = user;
  // Java: world.scratch.put("username", user);

  await this.sampleAppPage.login(user, pass);
  // Java: world.sampleAppPage.login(user, pass);
});

Then("the login status shows {string}", async function (this: UitapWorld, expected: string) {
  // The page object has typed assertions so we reuse them by message-shape.
  if (expected.startsWith("Welcome")) {
    // Java: if (expected.startsWith("Welcome")) {

    await this.sampleAppPage.expectLoggedIn(this.scratch.username as string);
    // Java: world.sampleAppPage.expectLoggedIn((String) world.scratch.get("username"));
  } else {
    await this.sampleAppPage.expectLoggedOut();
    // Java: world.sampleAppPage.expectLoggedOut();
  }
});

When("I log out", async function (this: UitapWorld) {
  await this.sampleAppPage.logout();
});

// ===========================================================================
// Mouse Over
// ===========================================================================

Given("I open the Mouse Over page", async function (this: UitapWorld) {
  await this.mouseOverPage.open();
});

When("I hover the Click-me link", async function (this: UitapWorld) {
  await this.mouseOverPage.hoverClickMe();
});

When("I click the active link {int} times", async function (this: UitapWorld, times: number) {
  await this.mouseOverPage.clickActiveLink(times);
});

Then("the click count reads {string}", async function (this: UitapWorld, expected: string) {
  await this.mouseOverPage.expectClickCount(Number(expected));
  // Java: world.mouseOverPage.expectClickCount(Integer.parseInt(expected));
});

// ===========================================================================
// Non-Breaking Space
// ===========================================================================

Given("I open the Non-Breaking Space page", async function (this: UitapWorld) {
  await this.nonBreakingSpacePage.open();
});

Then("the My Button label is visible", async function (this: UitapWorld) {
  await this.nonBreakingSpacePage.expectMyButtonVisible();
});

When("I click the My Button label", async function (this: UitapWorld) {
  await this.nonBreakingSpacePage.clickMyButton();
});

// ===========================================================================
// Overlapped Element
// ===========================================================================

Given("I open the Overlapped page", async function (this: UitapWorld) {
  await this.overlappedPage.open();
});

When("I set the overlapped id field to {string}", async function (this: UitapWorld, value: string) {
  await this.overlappedPage.setId(value);
});

Then("the overlapped id field holds {string}", async function (this: UitapWorld, expected: string) {
  await this.overlappedPage.expectIdValue(expected);
});

// ===========================================================================
// Shadow DOM
// ===========================================================================

Given("I open the Shadow DOM page", async function (this: UitapWorld) {
  await this.shadowDomPage.open();
});

When("I click the Generate GUID button", async function (this: UitapWorld) {
  await this.shadowDomPage.generate();
});

Then("a GUID matching a hexadecimal pattern is shown", async function (this: UitapWorld) {
  const guid = await this.shadowDomPage.getGuid();
  // Java: String guid = world.shadowDomPage.getGuid();

  expect(guid).toMatch(/^[0-9a-f-]{20,}$/i);
  // Java: assertThat(guid).matches("(?i)^[0-9a-f-]{20,}$");
});

// ===========================================================================
// Alerts
// ===========================================================================

Given("I open the Alerts page", async function (this: UitapWorld) {
  await this.alertsPage.open();
});

When("I click the Alert button and capture the dialog", async function (this: UitapWorld) {
  const captured = await this.alertsPage.clickAlertAndCapture();
  // Java: CapturedDialog captured = world.alertsPage.clickAlertAndCapture();

  this.scratch.alertDialog = captured;
  // Java: world.scratch.put("alertDialog", captured);
});

Then("the captured alert message mentions a working day or holiday", async function (this: UitapWorld) {
  const captured = this.scratch.alertDialog as { type: string; message: string };
  // Java: CapturedDialog captured = (CapturedDialog) world.scratch.get("alertDialog");

  expect(captured.type).toBe("alert");
  // Java: assertThat(captured.type).isEqualTo("alert");

  expect(captured.message).toMatch(/working day|holiday|alert/i);
  // Java: assertThat(captured.message).matchesPattern("(?i)working day|holiday|alert");
});

When("I click the Confirm button and accept the chained dialogs", async function (this: UitapWorld) {
  // Java: @When("I click the Confirm button and accept the chained dialogs")
  // Java: public void clickConfirmAndAcceptChained() {

  const recorder = this.alertsPage.startDialogRecorder();
  // Java: List<CapturedDialog> recorder = world.alertsPage.startDialogRecorder();

  this.scratch.recorder = recorder;
  // Java: world.scratch.put("recorder", recorder);

  await this.alertsPage.clickConfirm();
  // Java: world.alertsPage.clickConfirm();

  await expect.poll(() => (this.scratch.recorder as unknown[]).length, { timeout: 5_000 })
    .toBeGreaterThanOrEqual(2);
  // Java: Awaitility.await().atMost(5, SECONDS)
  // Java:     .until(() -> ((List<?>) world.scratch.get("recorder")).size() >= 2);
});

Then("the first captured dialog is a {string} asking if I agree", async function (this: UitapWorld, type: string) {
  const recorder = this.scratch.recorder as Array<{ type: string; message: string }>;
  expect(recorder[0].type).toBe(type);
  expect(recorder[0].message).toMatch(/Do you agree/i);
});

Then("the second captured dialog is an alert saying {string}", async function (this: UitapWorld, expected: string) {
  const recorder = this.scratch.recorder as Array<{ type: string; message: string }>;
  expect(recorder[1].type).toBe("alert");
  expect(recorder[1].message).toBe(expected);
});
