import { PendingEffectRegistry } from '@civ-clone/core-pending-effect';
import Unit from '@civ-clone/core-unit/Unit';
/** The pending effect a unit's goods are kept as. Written in saves, so never renamed. */
export declare const UNIT_GOODS = 'base-city-trade-route:unit-goods';
/** What `unit` was given to carry, or `null` with nothing kept: one built before its rule set kept any, say. */
export declare const unitGoods: (
  unit: Unit,
  pendingEffectRegistry?: PendingEffectRegistry
) => string | null;
/** Keeps `goods` as what `unit` carries, in place of any kept before. */
export declare const setUnitGoods: (
  unit: Unit,
  goods: string,
  pendingEffectRegistry?: PendingEffectRegistry
) => void;
/** Forgets what `unit` carries, when the unit is gone. */
export declare const forgetUnitGoods: (
  unit: Unit,
  pendingEffectRegistry?: PendingEffectRegistry
) => void;
export default unitGoods;
