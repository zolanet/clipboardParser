import * as vscode from "vscode";

export async function getClipboard() {
	return await vscode.env.clipboard.readText();
}

export function writeToCurrentEditor(content: string[]) {
	const editor = vscode.window.activeTextEditor;
	if (editor) {
		editor.edit((editBuilder) => {
			content.forEach((line) => {
				editBuilder.insert(editor.selection.active, `${line}\n`);
			});
		});
	}
}