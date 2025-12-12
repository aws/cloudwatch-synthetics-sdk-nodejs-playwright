import { expectType } from 'tsd';
import { synthetics } from '../lib/index';
import { SyntheticsPlaywright } from '../lib/synthetics-playwright';

// Test exported synthetics constant
expectType<SyntheticsPlaywright>(synthetics);