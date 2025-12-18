// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { Browser, BrowserContext, LaunchOptions, Page } from 'playwright';

/**
 * Class for CloudWatch Synthetics runtime using Node.js and Playwright to create and manage browser-based monitoring canaries.
 */
declare class SyntheticsPlaywright {
    /**
     * Launches a browser using Playwright with default options suitable for headless execution.
     * Decompresses browser binaries and sets up the browser environment.
     * If called again, closes any previously-opened browser before launching a new one.
     *
     * @param options - Optional Playwright launch options to override defaults
     * @returns Promise resolving to a Playwright Browser instance
     */
    launch(options?: LaunchOptions): Promise<Browser>;
    /**
     * Executes a step in a Synthetics canary script with automatic screenshot capture and metrics.
     * Steps allow breaking down canary scripts into monitored actions with individual pass/fail status.
     * Automatically captures screenshots before/after step execution and emits SuccessPercent and Duration metrics.
     *
     * @param stepName - Name of the step
     * @param functionToExecute - Async function containing the step logic to execute
     * @param stepConfig - Optional step-level configuration overrides
     * @param page - Optional Playwright Page object for screenshot and URL capture
     * @returns Promise that resolves when the step completes
     */
    executeStep(stepName: string, functionToExecute: () => Promise<void>, stepConfig?: StepConfiguration, page?: Page): Promise<void>;
    /**
     * Creates and returns a new Playwright page with automatic HAR recording setup.
     * Sets up Chrome DevTools Protocol (CDP) connection for network captures.
     *
     * @param browser - Playwright Browser or BrowserContext instance
     * @returns Promise resolving to a new Playwright Page
     */
    newPage(browser: Browser | BrowserContext): Promise<Page>;
    /**
     * Closes the currently-opened browser and cleans up HAR recording context.
     * Recommended to call in a finally block of your canary script.
     *
     * @returns Promise that resolves when the browser is closed
     */
    close(): Promise<void>;
    /**
     * Returns the default browser launch options used by CloudWatch Synthetics.
     * Includes browser-specific arguments, executable paths, and environment configuration.
     *
     * @returns Promise resolving to Playwright LaunchOptions
     */
    getDefaultLaunchOptions(): Promise<LaunchOptions>;
}

/**
 * Configuration options for individual steps in Synthetics canaries.
 * These options can override global Synthetics configuration at the step level.
 */
interface StepConfiguration {
    /** Whether to take a screenshot before starting a step. */
    screenshotOnStepStart?: boolean | undefined;
    /** Whether to take a screenshot after completing a step successfully. */
    screenshotOnStepSuccess?: boolean | undefined;
    /** Whether to take a screenshot after a step fails. */
    screenshotOnStepFailure?: boolean | undefined;
    /** Whether to emit the StepSuccess metric for this step. */
    stepSuccessMetric?: boolean | undefined;
    /** Whether to emit the Duration metric for this step. */
    stepDurationMetric?: boolean | undefined;
    /** Whether to continue with running the canary script after a step fails (executeStep function). */
    continueOnStepFailure?: boolean | undefined;
    /** Whether to continue with running the canary script after an HTTP step fails (executeHttpStep function). */
    continueOnHttpStepFailure?: boolean | undefined;
    /** Whether to include this step in the steps execution report. */
    stepsReport?: boolean | undefined;
}

declare const synthetics: SyntheticsPlaywright;
export { synthetics };