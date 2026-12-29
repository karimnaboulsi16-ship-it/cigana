import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DIFFERENTIALS,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_ITEMS,
  PACKAGES,
  PLACEHOLDERS,
  QUICK_QA,
  TOPIC_GROUPS,
  toggleFaqIndex,
} from './ciganaLuna';

test('preserves all required placeholders verbatim', () => {
  assert.equal(PLACEHOLDERS.photoLuna, '[FOTO_LUNA]');
  assert.equal(PLACEHOLDERS.whatsappLink, '[LINK_WHATSAPP]');
  assert.equal(PLACEHOLDERS.checkout3, '[LINK_CHECKOUT_3]');
  assert.equal(PLACEHOLDERS.checkout5, '[LINK_CHECKOUT_5]');
  assert.equal(PLACEHOLDERS.checkout20, '[LINK_CHECKOUT_20]');
  assert.deepEqual(PLACEHOLDERS.prints, [
    '[PRINT_1]',
    '[PRINT_2]',
    '[PRINT_3]',
    '[PRINT_4]',
    '[PRINT_5]',
    '[PRINT_6]',
  ]);
});

test('packages are in exact requested order with middle card featured', () => {
  assert.equal(PACKAGES.length, 3);
  assert.equal(PACKAGES[0].title, '4 PERGUNTAS');
  assert.equal(PACKAGES[0].price, 'R$ 19,90');
  assert.equal(PACKAGES[0].href, 'https://pay.wiapy.com/UOtag9G2MiZ');
  assert.equal(PACKAGES[1].title, '20 PERGUNTAS');
  assert.equal(PACKAGES[1].price, 'R$ 49');
  assert.equal(PACKAGES[1].href, 'https://pay.wiapy.com/yqWM-hgeMkP');
  assert.equal(PACKAGES[1].featured, true);
  assert.equal(PACKAGES[2].title, '10 PERGUNTAS');
  assert.equal(PACKAGES[2].price, 'R$ 25');
  assert.equal(PACKAGES[2].href, 'https://pay.wiapy.com/vnIzuLFYvYC');
});

test('all section inventories match prompt specifications', () => {
  assert.equal(QUICK_QA.length, 3);
  assert.equal(TOPIC_GROUPS.length, 3);
  assert.equal(TOPIC_GROUPS[0].questions.length, 4);
  assert.equal(TOPIC_GROUPS[1].questions.length, 3);
  assert.equal(TOPIC_GROUPS[2].questions.length, 3);
  assert.equal(HOW_IT_WORKS_STEPS.length, 3);
  assert.equal(INCLUDED_ITEMS.length, 6);
  assert.equal(DIFFERENTIALS.length, 5);
  assert.equal(FAQ_ITEMS.length, 6);
});

test('toggleFaqIndex opens clicked item and closes when re-clicked', () => {
  assert.equal(toggleFaqIndex(null, 0), 0);
  assert.equal(toggleFaqIndex(0, 0), null);
  assert.equal(toggleFaqIndex(0, 2), 2);
});
