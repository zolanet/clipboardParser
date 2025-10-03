import * as vscode from 'vscode';
import { runTest } from './clipboardMock';
import { prettyPasteRequestIds } from "../prettyPasteRequestIds";

suite('Json To String Parser Test', () => {
  vscode.window.showInformationMessage('Start all tests.');

  const report = `"property-test-case-2025.09.25-06-00.31.496-C_3_4_101_test_name_functional_l3_testcaseC_10_12345678"
 property-test-case-2025.09.25-06-00.31.496-C_3_4_101_test_name_functional_l3_testcaseC_11_abcdefgh 
property-test-case-2025.09.25-06-00.31.496-C_3_4_101_test_name_functional_l3_testcaseC_12_1b3d5f7h
this-is-a-non-conforming-line
" property-test-case-2025.09.25-06-00.31.496-A_3_4_101_test_name_functional_l3_testcaseA_1_a2c4e6g8 "
property-test-case-2025.09.25-06-00.31.496-A_3_4_101_test_name_functional_l3_testcaseA2_20_abcd5678
property-e2e-test-case-2025.09.25-06-00.31.496-B_3_4_101_test_name_functional_l3_testcaseB_100_1234efgh
property-e2e-test-case-2025.09.25-06.00.31.496-L1Integrations_test_name_Intergration_validateSomething_315_12354678
property-test-case-2025.09.25-06.00.31.496-C_3_4_101_test_name_functional_testcaseC_Import_From_DataG_15_16_12345678
property-test-case-2025.09.25-06-31.31.496-C_3_4_101_test_name_functional_l3_testcaseC_12_1z365g7h
" property-test-case-2025.09.25-06-31.31.496-C_3_4_101_test_name_functional_l3_testcaseC_1_1z365g7h "
this-is-another-non-conforming-line`;

  const prettyPasteExpected = `## property-e2e-test-case
### B.3.4.101-test-name-functional-l3
#### testcaseB
- 100
### L1Integrations-test-name-Intergration
#### validateSomething
- 315
## property-test-case
### A.3.4.101-test-name-functional-l3
#### testcaseA2
- 20
#### testcaseA
- 1
### C.3.4.101-test-name-functional-l3
#### testcaseC
- 1
- 10
- 11
- 12
### C.3.4.101-test-name-functional
#### testcaseC
- Import-From-DataG-15-16

------ Non-Conforming Lines ------

this-is-a-non-comforming-line
this-is-another-non-comforming-line`;

  test('prettyPasteRequestIdsTest', async () => {
    await runTest(prettyPasteRequestIds, report, prettyPasteExpected);
  });
});