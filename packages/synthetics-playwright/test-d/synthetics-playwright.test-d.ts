import { expectType } from 'tsd';
import { Browser, BrowserContext, LaunchOptions, Page } from 'playwright';
import { SyntheticsPlaywright } from '../lib/synthetics-playwright';

const syntheticsPlaywright = new SyntheticsPlaywright();

// Test launch method
expectType<Promise<Browser>>(syntheticsPlaywright.launch());
expectType<Promise<Browser>>(syntheticsPlaywright.launch({}));
expectType<Promise<Browser>>(syntheticsPlaywright.launch({ headless: true }));

// Test executeStep method
expectType<Promise<void>>(syntheticsPlaywright.executeStep('test', async () => {}));
expectType<Promise<void>>(syntheticsPlaywright.executeStep('test', async () => {}, {}));
expectType<Promise<void>>(syntheticsPlaywright.executeStep('test', async () => {}, {}, {} as Page));

// Test newPage method
declare const browser: Browser;
declare const browserContext: BrowserContext;
expectType<Promise<Page>>(syntheticsPlaywright.newPage(browser));
expectType<Promise<Page>>(syntheticsPlaywright.newPage(browserContext));

// Test close method
expectType<Promise<void>>(syntheticsPlaywright.close());

// Test getDefaultLaunchOptions method
expectType<Promise<LaunchOptions>>(syntheticsPlaywright.getDefaultLaunchOptions());