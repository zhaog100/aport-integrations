const BASE_URL_KEY = 'aport.apiBaseUrl';
const API_KEY_KEY = 'aport.apiKey';

function getConfig(): { baseUrl: string; apiKey: string } {
    const cfg = vscode.workspace.getConfiguration();
    return {
        baseUrl: cfg.get<string>(BASE_URL_KEY, 'https://api.aport.io'),
        apiKey: cfg.get<string>(API_KEY_KEY, ''),
    };
}

function headers(): Record<string, string> {
    const h: Record<string, string> = { 'Content-Type': 'application/json' };
    const { apiKey } = getConfig();
    if (apiKey) { h['Authorization'] = `Bearer ${apiKey}`; }
    return h;
}

export async function verifyPolicy(policyJson: object): Promise<{ valid: boolean; errors?: string[] }> {
    const { baseUrl } = getConfig();
    const res = await fetch(`${baseUrl}/v1/policies/verify`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(policyJson),
    });
    if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
    return res.json();
}

export async function getPassportView(agentId: string): Promise<object> {
    const { baseUrl } = getConfig();
    const res = await fetch(`${baseUrl}/v1/agents/${encodeURIComponent(agentId)}/passport`, {
        method: 'GET',
        headers: headers(),
    });
    if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
    return res.json();
}
