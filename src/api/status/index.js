// src/api/status/index.js
// システムステータス API (認証必要)
// feat: uptime 詳細情報を追加
module.exports = async function (context, req) {
    const prefix = process.env.APP_PREFIX || 'sampleapp542';
    const uptimeSec = process.uptime();
    const uptimeFormatted = `${Math.floor(uptimeSec / 3600)}h ${Math.floor((uptimeSec % 3600) / 60)}m ${Math.floor(uptimeSec % 60)}s`;
    context.res = {
        status: 200,
        headers: { "Content-Type": "application/json" },
        body: {
            service: "サンプル業務システム",
            version: "v1.1",
            environment: process.env.APP_ENV || "production",
            timestamp: new Date().toISOString(),
            uptime: uptimeSec,
            uptimeFormatted: uptimeFormatted,
            runtime: `Node.js ${process.version}`,
            components: {
                frontend: "Azure Static Web Apps (swa-" + prefix + ")",
                api: "Azure Functions (func-" + prefix + "-api)",
                database: "PostgreSQL Flexible Server (pg-" + prefix + ")",
                storage: "Storage Account GRS (" + prefix + "backup)",
                secrets: "Key Vault (kv-" + prefix + ")",
                gateway: "Application Gateway + WAF (agw-" + prefix + ")",
                monitoring: "Application Insights + Log Analytics"
            }
        }
    };
};
