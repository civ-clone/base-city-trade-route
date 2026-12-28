"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.forgetUnitGoods = exports.setUnitGoods = exports.unitGoods = exports.UNIT_GOODS = void 0;
const core_pending_effect_1 = require("@civ-clone/core-pending-effect");
/** The pending effect a unit's goods are kept as. Written in saves, so never renamed. */
exports.UNIT_GOODS = 'base-city-trade-route:unit-goods';
const recordOf = (unit, pendingEffectRegistry) => {
    var _a;
    return (_a = pendingEffectRegistry
        .getByTarget(unit)
        .find((effect) => effect.handler() === exports.UNIT_GOODS)) !== null && _a !== void 0 ? _a : null;
};
/** What `unit` was given to carry, or `null` with nothing kept: one built before its rule set kept any, say. */
const unitGoods = (unit, pendingEffectRegistry = core_pending_effect_1.instance) => { var _a, _b; return (_b = (_a = recordOf(unit, pendingEffectRegistry)) === null || _a === void 0 ? void 0 : _a.data().goods) !== null && _b !== void 0 ? _b : null; };
exports.unitGoods = unitGoods;
/** Keeps `goods` as what `unit` carries, in place of any kept before. */
const setUnitGoods = (unit, goods, pendingEffectRegistry = core_pending_effect_1.instance) => {
    const record = recordOf(unit, pendingEffectRegistry);
    if (record !== null) {
        record.setData({ goods });
        return;
    }
    pendingEffectRegistry.register(new core_pending_effect_1.PendingEffect(exports.UNIT_GOODS, unit, { goods }));
};
exports.setUnitGoods = setUnitGoods;
/** Forgets what `unit` carries, when the unit is gone. */
const forgetUnitGoods = (unit, pendingEffectRegistry = core_pending_effect_1.instance) => {
    const record = recordOf(unit, pendingEffectRegistry);
    if (record !== null) {
        pendingEffectRegistry.unregister(record);
    }
};
exports.forgetUnitGoods = forgetUnitGoods;
exports.default = exports.unitGoods;
//# sourceMappingURL=unitGoods.js.map