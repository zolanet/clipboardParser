// Requirements
// GIVEN : 
// "property-test-case-2025.09.25-06.00.31.496-C_3_4_101_test_name_functional_l3_testcase_10_12345678"
// " property-e2e-test-case-2025.09.25-06.00.31.496-L1Integrations_test_name_Integration_validateSomething_315_123545678 "
// property-test-case-2025.09.25-06.00.31.496-C_3_4_101_test_name_functional_testcase_Import_From_DataG_15_16_12345678
// Receives:
// property-e2e-test-case<->L1Integrations_test_name_Intergration_validateSomething_315
// property-test-case<->C_3_4_101_test_name_functional_l3_testcase_10
// property-test-case<->C_3_4_101_test_name_functional_testcase_Import_From_DataG_15_16
//1. split test-case 
//2. split right part
//3. replace functional id _ with .
//4. replace all _ with -
//8- split stepid

export class RequestIdProcessor {
    private line: string;

    constructor(line: string) {
        this.line = line.trim(); // Trim whitespace during initialization
    }

    splitTestCase() {
        const pattern = /(?<testCase>^.+)(?<diamond><->)(?<rightPart>.+)/;
        this.line = this.line.replace(pattern, "## $<testCase>\n### $<rightPart>");
        return this;
    }

    formatComponentId() {
        this.line = this.line.replace(/(\w)_(\d)_(\d)_(\d{3})/, "$1.$2.$3.$4");
        return this;
    }

    replaceAllUnderscores() {
        this.line = this.line.replaceAll("_", "-");
        return this;
    }

    splitTestCaseId() {
        const IMPORT = /(?<leftPart>.+\n.+)_(?<testCaseId>.+)_(?<step>Import.+$)/;
        const STEP = /(?<leftPart>.+\n.+)_(?<testCaseId>.+)_(?<step>.+$)/;

        const match = IMPORT.exec(this.line) || STEP.exec(this.line);

        if (match?.groups) {
            const { leftPart, testCaseId, step } = match.groups;
            this.line = `${leftPart}\n#### ${testCaseId}\n- ${step}`;
        }

        return this;
    }

    getLine() {
        return this.line;
    }
}
