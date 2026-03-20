import * as vscode from 'vscode';

const TEMPLATE = JSON.stringify({
  "version": "1.0",
  "name": "my-policy",
  "description": "",
  "effect": "allow",
  "actions": ["read"],
  "resources": ["*"],
  "conditions": {
    "context": []
  }
}, null, 2);

export function registerCreatePolicy(context: vscode.ExtensionContext, output: vscode.OutputChannel) {
    const disposable = vscode.commands.registerCommand('aport.createPolicy', async () => {
        const doc = await vscode.workspace.openTextDocument({
            content: TEMPLATE,
            language: 'json',
        });
        const editor = await vscode.window.showTextDocument(doc);
        output.appendLine('Created new policy template');
        vscode.window.showInformationMessage('APort policy template created');
    });
    context.subscriptions.push(disposable);
}
