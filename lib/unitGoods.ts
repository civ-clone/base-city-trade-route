import {
  PendingEffect,
  PendingEffectRegistry,
  instance as pendingEffectRegistryInstance,
} from '@civ-clone/core-pending-effect';
import Unit from '@civ-clone/core-unit/Unit';

/** The pending effect a unit's goods are kept as. Written in saves, so never renamed. */
export const UNIT_GOODS = 'base-city-trade-route:unit-goods';

const recordOf = (
  unit: Unit,
  pendingEffectRegistry: PendingEffectRegistry
): PendingEffect | null =>
  pendingEffectRegistry
    .getByTarget(unit)
    .find(
      (effect: PendingEffect): boolean => effect.handler() === UNIT_GOODS
    ) ?? null;

/** What `unit` was given to carry, or `null` with nothing kept: one built before its rule set kept any, say. */
export const unitGoods = (
  unit: Unit,
  pendingEffectRegistry: PendingEffectRegistry = pendingEffectRegistryInstance
): string | null => recordOf(unit, pendingEffectRegistry)?.data().goods ?? null;

/** Keeps `goods` as what `unit` carries, in place of any kept before. */
export const setUnitGoods = (
  unit: Unit,
  goods: string,
  pendingEffectRegistry: PendingEffectRegistry = pendingEffectRegistryInstance
): void => {
  const record = recordOf(unit, pendingEffectRegistry);

  if (record !== null) {
    record.setData({ goods });

    return;
  }

  pendingEffectRegistry.register(
    new PendingEffect(UNIT_GOODS, unit, { goods })
  );
};

/** Forgets what `unit` carries, when the unit is gone. */
export const forgetUnitGoods = (
  unit: Unit,
  pendingEffectRegistry: PendingEffectRegistry = pendingEffectRegistryInstance
): void => {
  const record = recordOf(unit, pendingEffectRegistry);

  if (record !== null) {
    pendingEffectRegistry.unregister(record);
  }
};

export default unitGoods;
