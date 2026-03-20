import * as vscode from 'vscode';
import { registerVerifyPolicy } from './commands/verify-policy';
import { registerTestAgent } from './commands/test-agent';
import { registerCreatePolicy } from './commands/create-policy';

const outputChannel = vscode.window.createOutputChannel('APort');

export function activate(context: vscode.ExtensionContext) {
    registerVerifyPolicy(context, outputChannel);
    registerTestAgent(context, outputChannel);
    registerCreatePolicy(context, outputChannel);
}

export function deactivate() {}
