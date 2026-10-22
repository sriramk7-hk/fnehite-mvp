// Run with: node tests/investment-amount.test.cjs
/* global __dirname */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

function loadHelper(name) {
    const filename = path.resolve(__dirname, `../utils/${name}.ts`);
    const loaded = new Module(filename, module);
    loaded.filename = filename;
    loaded.paths = Module._nodeModulePaths(path.dirname(filename));
    loaded._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText, filename);
    return loaded.exports;
}
const { validateInvestmentAmount, hasInvestmentLimits } = loadHelper('investment-amount');
const { formatCartFailures } = loadHelper('cart-errors');
const limits = { amountMin: 500, amountMax: 10000 };

test('empty input is neutral and disabled; exact boundaries are valid', () => {
    assert.equal(validateInvestmentAmount('', limits).isValid, false);
    assert.equal(validateInvestmentAmount('', limits).error, null);
    for (const amount of ['500', '500.50', '5000', '10000']) {
        assert.equal(validateInvestmentAmount(amount, limits).isValid, true);
    }
});

test('typing and quick-add overshoots produce min/max messages until corrected', () => {
    assert.match(validateInvestmentAmount('499.99', limits).error, /Minimum.*₹500/);
    assert.match(validateInvestmentAmount('10000.01', limits).error, /Maximum.*₹10,000/);
    assert.equal(validateInvestmentAmount(String(5000 + 10000), limits).isValid, false);
    assert.equal(validateInvestmentAmount('1000', limits).error, null);
    for (const amount of ['0', '-1', 'NaN', 'Infinity', '500oops']) {
        assert.equal(validateInvestmentAmount(amount, limits).isValid, false);
    }
});

test('missing, nonfinite and contradictory thresholds block investing', () => {
    for (const threshold of [undefined, null, {}, { amountMin: 500 }, { amountMin: null, amountMax: 1000 },
        { amountMin: 1000, amountMax: 500 }, { amountMin: 500, amountMax: Infinity }, { amountMin: -1, amountMax: 1000 }]) {
        assert.equal(hasInvestmentLimits(threshold), false);
        assert.match(validateInvestmentAmount('1000', threshold).error, /limits are unavailable/);
    }
});

test('cart errors retain field details from provider batch failures', () => {
    assert.equal(formatCartFailures([{ isin: 'TESTISIN', errors: [{ field: 'amount', message: 'below minimum' }] }]), 'TESTISIN: amount: below minimum');
    assert.equal(formatCartFailures([{ errors: { error: { errors: [{ message: 'above maximum' }] } } }]), 'above maximum');
    assert.equal(formatCartFailures([{ errors: null }]), 'Unable to create investment');
});
