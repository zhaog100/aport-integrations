import * as vscode from 'vscode';
import { verifyPolicy } from '../services/aport-api';

export function registerVerifyPolicy(context: vscode.ExtensionContext, output: vscode.OutputChannel) {
    const disposable = vscode.commands.registerCommand('aport.verifyPolicy', async () => {
        const doc = vscode.window.activeTextEditor?.document;
        if (!doc) {
            vscode.window.showErrorMessage('No active editor. Open a policy JSON file first.');
            return;
        }

        try {
            const policy = JSON.parse(doc.getText());
            output.appendLine(`Verifying policy: ${doc.fileName}`);
            output.show(true);
            vscode.window.setStatusBarMessage('APort: Verifying policy…');

            const result = await verifyPolicy(policy);
            if (result.valid) {
                vscode.window.showInformationMessage('✅ Policy is valid!');
                output.appendLine('✅ Policy is valid.');
            } else {
                vscode.window.showErrorMessage('❌ Policy validation failed');
                output.appendLine('❌ Errors:');
                (result.errors || []).forEach(e => output.appendLine(`  - ${e}`));
            }
        } catch (err: any) {
            vscode.window.showErrorMessage(`Verification failed: ${err.message}`);
            output.appendLine(`Error: ${err.message}`);
        } finally {
            vscode.window.setStatusBarMessage('');
        }
    });
    context.subscriptions.push(disposable);
}
