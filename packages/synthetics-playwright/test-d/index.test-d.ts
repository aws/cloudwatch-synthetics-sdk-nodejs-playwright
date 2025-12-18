import { expectType, expectAssignable } from 'tsd';
import { Browser, BrowserContext, LaunchOptions, Page } from 'playwright';
import { synthetics } from '../lib/index';

// Test launch method
expectType<Promise<Browser>>(synthetics.launch());
expectType<Promise<Browser>>(synthetics.launch({}));
expectType<Promise<Browser>>(synthetics.launch({ headless: true }));

// Test executeStep method
expectType<Promise<void>>(synthetics.executeStep('test', async () => {}));
expectType<Promise<void>>(synthetics.executeStep('test', async () => {}, {}));
expectType<Promise<void>>(synthetics.executeStep('test', async () => {}, {}, {} as Page));

// Test newPage method
declare const browser: Browser;
declare const browserContext: BrowserContext;
expectType<Promise<Page>>(synthetics.newPage(browser));
expectType<Promise<Page>>(synthetics.newPage(browserContext));

// Test close method
expectType<Promise<void>>(synthetics.close());

// Test getDefaultLaunchOptions method
expectType<Promise<LaunchOptions>>(synthetics.getDefaultLaunchOptions());

// Test StepConfiguration interface
type StepConfiguration = Parameters<typeof synthetics.executeStep>[2];
const stepConfig: StepConfiguration = {};
expectAssignable<StepConfiguration>(stepConfig);

// Test all optional properties
expectAssignable<StepConfiguration>({
  screenshotOnStepStart: true,
  screenshotOnStepSuccess: false,
  screenshotOnStepFailure: true,
  stepSuccessMetric: false,
  stepDurationMetric: true,
  continueOnStepFailure: false,
  continueOnHttpStepFailure: true,
  stepsReport: false
});

// Test individual property types
expectType<boolean | undefined>(stepConfig.screenshotOnStepStart);
expectType<boolean | undefined>(stepConfig.screenshotOnStepSuccess);
expectType<boolean | undefined>(stepConfig.screenshotOnStepFailure);
expectType<boolean | undefined>(stepConfig.stepSuccessMetric);
expectType<boolean | undefined>(stepConfig.stepDurationMetric);
expectType<boolean | undefined>(stepConfig.continueOnStepFailure);
expectType<boolean | undefined>(stepConfig.continueOnHttpStepFailure);
expectType<boolean | undefined>(stepConfig.stepsReport);