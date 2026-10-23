/* global __dirname */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

function load(relativePath, overrides = {}) {
    const filename = path.resolve(__dirname, relativePath);
    const loaded = new Module(filename, module);
    loaded.filename = filename;
    loaded.paths = Module._nodeModulePaths(path.dirname(filename));
    const nativeRequire = loaded.require.bind(loaded);
    loaded.require = id => Object.hasOwn(overrides, id) ? overrides[id] : nativeRequire(id);
    loaded._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React, esModuleInterop: true },
    }).outputText, filename);
    return loaded.exports;
}
const allocation = load('../utils/purchase-allocation.ts');

test('scheduled date stays stable across device timezones', () => {
    const original = process.env.TZ;
    try {
        for (const zone of ['Asia/Kolkata', 'America/Los_Angeles', 'Pacific/Auckland']) {
            process.env.TZ = zone;
            assert.match(allocation.scheduledProcessingText('2026-10-26'), /26 Oct 2026/);
        }
    } finally { if (original === undefined) delete process.env.TZ; else process.env.TZ = original; }
});
test('unknown and invalid dates never fall back to placement date', () => {
    for (const date of [undefined, null, '', 'invalid', '2026-02-30']) {
        assert.equal(allocation.scheduledProcessingText(date), 'Scheduled processing date not yet available');
    }
});
test('checkout accepts allocation waiting and legacy completion, but not unconfirmed payment', () => {
    assert.equal(allocation.paymentAcknowledged({ isPaymentSuccess: true, isOrderComplete: false }), true);
    assert.equal(allocation.paymentAcknowledged({ isAwaitingUnitsAllocation: true }), true);
    assert.equal(allocation.paymentAcknowledged({ isOrderComplete: true }), true);
    assert.equal(allocation.paymentAcknowledged({ isPaymentSuccess: false }), false);
});

const ui = names => Object.fromEntries(names.map(name => [name, name]));
const drawer = load('../components/order/order-details-drawer.tsx', {
    'react-native': { View: 'View', StyleSheet: { create: value => value } },
    '@/utils/purchase-allocation': allocation,
    '@/components/ui/text': ui(['Text']),
    '@/components/ui/vstack': ui(['VStack']),
    '@/components/ui/hstack': ui(['HStack']),
    '@/components/ui/divider': ui(['Divider']),
    '@/components/ui/button': ui(['Button', 'ButtonText']),
    '@/constants/theme': { THEME_COLORS: {}, ACCENT_COLORS: {} },
    '@/utils/util': { formatDateWithTime: () => 'Placed date', getStatusColor: () => '', getStatusBg: () => '' },
    '@/constants/constants': { CURRENCY_SYMBOL: 'INR' },
    '../portfolio/individual-fund-header': ui(['IndividualFundHeader']),
});
function nodes(value) {
    if (Array.isArray(value)) return value.flatMap(nodes);
    if (!value || typeof value !== 'object') return [value];
    return [value, ...nodes(value.props?.children)];
}

test('paid waiting drawer shows schedule without payment or completion buttons', () => {
    const flat = nodes(drawer.OrderCardDetails({ order: {
        isPaymentCompleted: true, isAwaitingUnitsAllocation: true, scheduledOn: '2026-10-26', statusText: 'Submitted',
    } }));
    assert.ok(flat.includes('Waiting for units allocation'));
    assert.ok(flat.includes('Scheduled processing date: 26 Oct 2026'));
    assert.equal(flat.some(node => node?.type === 'Button'), false);
});
test('bundle drawer displays per-fund dates and settled status', () => {
    const flat = nodes(drawer.OrderCardDetails({ order: {
        isBundleOrder: true, isPaymentCompleted: true, isAwaitingUnitsAllocation: true,
        orders: [
            { fundName: 'First fund', status: 'Successful' },
            { fundName: 'Second fund', isAwaitingUnitsAllocation: true, scheduledOn: '2026-10-26' },
            { fundName: 'Third fund', isAwaitingUnitsAllocation: true, scheduledOn: '2026-10-27' },
        ],
    } }));
    assert.ok(flat.includes('Successful'));
    assert.ok(flat.includes('Scheduled processing date: 26 Oct 2026'));
    assert.ok(flat.includes('Scheduled processing date: 27 Oct 2026'));
});
