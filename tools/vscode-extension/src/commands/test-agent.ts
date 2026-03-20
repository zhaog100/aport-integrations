import * as vscode from 'vscode';
import { getPassportView } from '../services/aport-api';

export function registerTestAgent(context: vscode.ExtensionContext, output: vscode.OutputChannel) {
    const disposable = vscode.commands.registerCommand('aport.testAgent', async () => {
        const agentId = await vscode.window.showInputBox({
            prompt: 'Enter Agent ID',
            placeHolder: 'e.g. agent-1234',
        });
        if (!agentId) return;

        try {
            output.appendLine(`Fetching passport for: ${agentId}`);
            output.show(true);
            vscode.window.setStatusBarMessage('APort: Fetching passport…');

            const passport = await getPassportView(agentId);
            output.appendLine(JSON.stringify(passport, null, 2));
            vscode.window.showInformationMessage(`✅ Passport retrieved for ${agentId}`);
        } catch (err: any) {
            vscode.window.showErrorMessage(`Failed: ${err.message}`);
            output.appendLine(`Error: ${err.message}`);
        } finally {
            vscode.window.setStatusBarMessage('');
        }
    });
    context.subscriptions.push(disposable);
}
