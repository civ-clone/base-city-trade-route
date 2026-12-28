import { forgetUnitGoods, setUnitGoods, unitGoods } from '../lib/unitGoods';
import { PendingEffectRegistry } from '@civ-clone/core-pending-effect';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';

const unit = (id: string): Unit => ({ id: () => id } as unknown as Unit);

describe('unitGoods', (): void => {
  it('keeps what a unit carries, one record a unit, until it is forgotten', (): void => {
    const registry = new PendingEffectRegistry(),
      caravan = unit('Caravan-1'),
      other = unit('Caravan-2');

    expect(unitGoods(caravan, registry)).to.equal(null);

    setUnitGoods(caravan, 'Wool', registry);
    setUnitGoods(other, 'Salt', registry);
    setUnitGoods(caravan, 'Silk', registry);

    expect(unitGoods(caravan, registry)).to.equal('Silk');
    expect(unitGoods(other, registry)).to.equal('Salt');
    expect(registry.length).to.equal(2);

    forgetUnitGoods(caravan, registry);
    forgetUnitGoods(caravan, registry);

    expect(unitGoods(caravan, registry)).to.equal(null);
    expect(unitGoods(other, registry)).to.equal('Salt');
  });
});
