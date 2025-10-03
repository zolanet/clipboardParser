import * as vscode from 'vscode';
import * as assert from 'assert';
import { RequestIdProcessor } from '../RequestIdProcessor';

suite('RequestProcessor Test', () => {
	vscode.window.showInformationMessage('Start all tests.');

	const testCases = [
		[
			'property-test-case<->C_3_4_101_test_name_functional_l3_testcase_10',
			'## property-test-case\n### C_3_4_101_test_name_functional_l3_testcase_10'
		],
		[
			'property-e2e-test-case<->L1Integrations_test_name_Intergration_validateSomething_315',
			'## property-e2e-test-case\n### L1Integrations_test_name_Intergration_validateSomething_315'
		],
		[
			'property-test-case<->C_3_4_101_test_name_functional_testcase_Import_From_DataG_15_16',
			'## property-test-case\n### C_3_4_101_test_name_functional_testcase_Import_From_DataG_15_16'
		]
	];

	testCases.forEach(([input, expected]) => {
		test(`splitTestCase - ${input}`, () => {
			const requestIdProcessor = new RequestIdProcessor(input);
			assert.equal(requestIdProcessor.splitTestCase().getLine(), expected);
		});
	});

	test('formatComponentId', async () => {
		const line = 'C_3_4_101_test_name_functional_l3_testcase_10_12345678';
		const expected = 'C.3.4.101_test_name_functional_l3_testcase_10_12345678';
		const requestIdProcessor = new RequestIdProcessor(line);
		assert.equal(requestIdProcessor.formatComponentId().getLine(), expected);
	});

	test('replaceAllUnderscores', async () => {
		const line = 'C.3.4.101_test_name_functional_l3_testcase_10_12345678';
		const expected = 'C.3.4.101-test-name-functional-l3-testcase-10-12345678';
		const requestIdProcessor = new RequestIdProcessor(line);
		assert.equal(requestIdProcessor.replaceAllUnderscores().getLine(), expected);
	});

	const testCaseIds = [
		[
			'## property-test-case\n### C_3_4_101_test_name_functional_l3_testcase_10',
			'## property-test-case\n### C_3_4_101_test_name_functional_l3\n#### testcase\n- 10',
		],
		[
			'## property-e2e-test-case\n### L1Integrations_test_name_Intergration_validateSomething_315',
			'## property-e2e-test-case\n### L1Integrations_test_name_Intergration\n#### validateSomething\n- 315'
		],
		[
			'## property-test-case\n### C_3_4_101_test_name_functional_testcase_Import_From_DataG_15_16',
			'## property-test-case\n### C_3_4_101_test_name_functional\n#### testcase\n- Import_From_DataG_15_16'
		]
	];

	testCaseIds.forEach(([input, expected]) => {
			const sanitizedInput = input.replace(/\n/g, '\\n');
		test(`splitTestCaseIds - ${sanitizedInput}`, () => {
			const requestIdProcessor = new RequestIdProcessor(input);
			assert.equal(requestIdProcessor.splitTestCaseId().getLine(), expected);
		});
	});
});