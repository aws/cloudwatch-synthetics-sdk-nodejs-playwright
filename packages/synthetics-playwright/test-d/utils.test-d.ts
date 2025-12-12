import { expectType, expectAssignable } from 'tsd';
import { StepConfiguration } from '../lib/utils';

// Test StepConfiguration interface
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