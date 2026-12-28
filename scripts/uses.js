/**
 * How many uses of a Force power are left. The sheet has a box per use, stored as system.uses.<number from 0>.
 * @returns {{total: number, left: number, spentKeys: number[], next: number|null}} next is the first use that is left
 */
export function powerUses(item) {
    const total     = Math.max(1, Number(item.system?.quantity) || 1);
    const keys      = Array.from({ length: total }, (_, i) => i);
    const spentKeys = keys.filter(key => item.system?.uses?.[key]);
    return { total, left: total - spentKeys.length, spentKeys, next: keys.find(key => !spentKeys.includes(key)) ?? null };
}
