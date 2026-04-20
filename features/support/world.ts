// -----------------------------------------------------------------------------
// Custom Cucumber World: shared state + all Page Objects, injected into steps.
// In Java Cucumber this is typically a constructor-injected "Context" class
// managed by PicoContainer (the default Cucumber DI).
// -----------------------------------------------------------------------------

import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
// Java: import io.cucumber.java.en.*;   // step annotations
// Java: import io.cucumber.java.Scenario; // for hook/context info

import type { Browser, BrowserContext, Page } from "@playwright/test";
// Java: import com.microsoft.playwright.Browser;
// Java: import com.microsoft.playwright.BrowserContext;
// Java: import com.microsoft.playwright.Page;

import {
  AjaxDataPage,
  AlertsPage,
  ClassAttributePage,
  ClickPage,
  ClientSideDelayPage,
  DynamicIdPage,
  DynamicTablePage,
  HiddenLayersPage,
  HomePage,
  LoadDelayPage,
  MouseOverPage,
  NonBreakingSpacePage,
  OverlappedPage,
  ProgressBarPage,
  SampleAppPage,
  ScrollbarsPage,
  ShadowDomPage,
  TextInputPage,
  VerifyTextPage,
  VisibilityPage
} from "@pages/uitap";
// Java: import com.example.pages.uitap.*;   // same 20 page object classes

export class UitapWorld extends World {
  // Java: public class UitapWorld {           // just a POJO - no base class needed

  browser!: Browser;
  // Java: private Browser browser;

  context!: BrowserContext;
  // Java: private BrowserContext context;

  page!: Page;
  // Java: private Page page;

  homePage!: HomePage;
  // Java: private HomePage homePage;

  dynamicIdPage!: DynamicIdPage;
  // Java: private DynamicIdPage dynamicIdPage;

  classAttributePage!: ClassAttributePage;
  // Java: private ClassAttributePage classAttributePage;

  hiddenLayersPage!: HiddenLayersPage;
  // Java: private HiddenLayersPage hiddenLayersPage;

  loadDelayPage!: LoadDelayPage;
  // Java: private LoadDelayPage loadDelayPage;

  ajaxDataPage!: AjaxDataPage;
  // Java: private AjaxDataPage ajaxDataPage;

  clientSideDelayPage!: ClientSideDelayPage;
  // Java: private ClientSideDelayPage clientSideDelayPage;

  clickPage!: ClickPage;
  // Java: private ClickPage clickPage;

  textInputPage!: TextInputPage;
  // Java: private TextInputPage textInputPage;

  scrollbarsPage!: ScrollbarsPage;
  // Java: private ScrollbarsPage scrollbarsPage;

  dynamicTablePage!: DynamicTablePage;
  // Java: private DynamicTablePage dynamicTablePage;

  verifyTextPage!: VerifyTextPage;
  // Java: private VerifyTextPage verifyTextPage;

  progressBarPage!: ProgressBarPage;
  // Java: private ProgressBarPage progressBarPage;

  visibilityPage!: VisibilityPage;
  // Java: private VisibilityPage visibilityPage;

  sampleAppPage!: SampleAppPage;
  // Java: private SampleAppPage sampleAppPage;

  mouseOverPage!: MouseOverPage;
  // Java: private MouseOverPage mouseOverPage;

  nonBreakingSpacePage!: NonBreakingSpacePage;
  // Java: private NonBreakingSpacePage nonBreakingSpacePage;

  overlappedPage!: OverlappedPage;
  // Java: private OverlappedPage overlappedPage;

  shadowDomPage!: ShadowDomPage;
  // Java: private ShadowDomPage shadowDomPage;

  alertsPage!: AlertsPage;
  // Java: private AlertsPage alertsPage;

  // Arbitrary bag to carry values between steps (e.g., captured dialog message).
  scratch: Record<string, unknown> = {};
  // Java: private Map<String, Object> scratch = new HashMap<>();

  constructor(options: IWorldOptions) {
    // Java: public UitapWorld() { /* PicoContainer calls default ctor */ }
    super(options);
    // Java: (no super call needed - no parent class)
  }

  /**
   * Instantiate every Page Object against the current Playwright Page.
   * Called from the Before hook once browser/page are ready.
   */
  initPageObjects(): void {
    // Java: public void initPageObjects() {

    this.homePage = new HomePage(this.page);
    // Java: this.homePage = new HomePage(this.page);

    this.dynamicIdPage = new DynamicIdPage(this.page);
    // Java: this.dynamicIdPage = new DynamicIdPage(this.page);

    this.classAttributePage = new ClassAttributePage(this.page);
    // Java: this.classAttributePage = new ClassAttributePage(this.page);

    this.hiddenLayersPage = new HiddenLayersPage(this.page);
    // Java: this.hiddenLayersPage = new HiddenLayersPage(this.page);

    this.loadDelayPage = new LoadDelayPage(this.page);
    // Java: this.loadDelayPage = new LoadDelayPage(this.page);

    this.ajaxDataPage = new AjaxDataPage(this.page);
    // Java: this.ajaxDataPage = new AjaxDataPage(this.page);

    this.clientSideDelayPage = new ClientSideDelayPage(this.page);
    // Java: this.clientSideDelayPage = new ClientSideDelayPage(this.page);

    this.clickPage = new ClickPage(this.page);
    // Java: this.clickPage = new ClickPage(this.page);

    this.textInputPage = new TextInputPage(this.page);
    // Java: this.textInputPage = new TextInputPage(this.page);

    this.scrollbarsPage = new ScrollbarsPage(this.page);
    // Java: this.scrollbarsPage = new ScrollbarsPage(this.page);

    this.dynamicTablePage = new DynamicTablePage(this.page);
    // Java: this.dynamicTablePage = new DynamicTablePage(this.page);

    this.verifyTextPage = new VerifyTextPage(this.page);
    // Java: this.verifyTextPage = new VerifyTextPage(this.page);

    this.progressBarPage = new ProgressBarPage(this.page);
    // Java: this.progressBarPage = new ProgressBarPage(this.page);

    this.visibilityPage = new VisibilityPage(this.page);
    // Java: this.visibilityPage = new VisibilityPage(this.page);

    this.sampleAppPage = new SampleAppPage(this.page);
    // Java: this.sampleAppPage = new SampleAppPage(this.page);

    this.mouseOverPage = new MouseOverPage(this.page);
    // Java: this.mouseOverPage = new MouseOverPage(this.page);

    this.nonBreakingSpacePage = new NonBreakingSpacePage(this.page);
    // Java: this.nonBreakingSpacePage = new NonBreakingSpacePage(this.page);

    this.overlappedPage = new OverlappedPage(this.page);
    // Java: this.overlappedPage = new OverlappedPage(this.page);

    this.shadowDomPage = new ShadowDomPage(this.page);
    // Java: this.shadowDomPage = new ShadowDomPage(this.page);

    this.alertsPage = new AlertsPage(this.page);
    // Java: this.alertsPage = new AlertsPage(this.page);
  }
}

setWorldConstructor(UitapWorld);
// Java: (not needed - Cucumber-JVM auto-discovers the context class via PicoContainer)
