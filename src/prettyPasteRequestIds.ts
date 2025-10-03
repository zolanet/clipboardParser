import { RequestIdProcessor } from './RequestIdProcessor.js';
import { getClipboard, writeToCurrentEditor } from './vsCodeHelper.js';

export async function prettyPasteRequestIds() {
	let text = await getClipboard();
	writeToCurrentEditor(generate(text));
}

/* --- "Private Functions here" --- */

function generate(text: string) {
	let cleanText = cleanUpAndSortLines(text)
		.map(line => new RequestIdProcessor(line)
			.splitTestCase()
			.formatComponentId()
			.splitTestCaseId()
			.replaceAllUnderscores()
			.getLine()
		)
		.join("\n");

	return removeDuplicates(cleanText);
}

function removeDuplicates(text: string) {
	let list = text.split("\n");
	const H2 = /^## /;
	const H3 = /^### /;
	const H4 = /^#### /;
	const LIST = /^- /;

	const seen = {
		testCase: new Set(),
		fileName: new Set(),
		testCaseId: new Set(),
		testStepId: new Set()
	};
	const newList: string[] = [];
	const nonConfirmingList: string[] = [];

	list.forEach(item => {
		if (H2.test(item)) {
			if (!seen.testCase.has(item)) {
				seen.testCase.add(item);
				newList.push(item);
				seen.fileName.clear();
				seen.testCaseId.clear();
				seen.testStepId.clear();
			}
		} else if (H3.test(item)) {
			if (!seen.fileName.has(item)) {
				seen.fileName.add(item);
				newList.push(item);
				seen.testCaseId.clear();
				seen.testStepId.clear();
			}
		} else if (H4.test(item)) {
			if (!seen.testCaseId.has(item)) {
				seen.testCaseId.add(item);
				newList.push(item);
				seen.testStepId.clear();
			}
		} else if (LIST.test(item)) {
			if (!seen.testStepId.has(item)) {
				seen.testStepId.add(item);
				newList.push(item);
			}
		} else {
			// make a separate list for everything else and append;
			nonConfirmingList.push(item);
		}
	});
	if (nonConfirmingList.length > 0) {
		nonConfirmingList.unshift('\n------ Non-Conforming Lines ------\n');
	}

	return newList.concat(nonConfirmingList);
}

function cleanUpAndSortLines(text: string) {
	return text
		.replaceAll(/[ "]/gm, '')
		.replaceAll(/-\d{4}\.\d{2}\.\d{2}-\d{2}.\d{2}\.\d{2}\.\d{3}-/g, '<->') //remove all dates
		.replaceAll(/_[a-z0-9]{8}$/gm, "") //remove all uuids
		.split(/\n/)
		.sort();
}