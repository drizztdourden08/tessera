/* @layer stories @kind constants */

const BIT_SAMPLE_BASE = 0x0825;

const BIT_SAMPLE_EDITED = 0x4821;

const BIT_SAMPLE_NAMES: Readonly<Record<number, string>> = {
  0x0001: 'Door open',
  0x0004: 'Lamp lit',
  0x0020: 'Chest taken',
  0x0080: 'Bridge down',
  0x0800: 'Gate unlocked',
  0x4000: 'Water drained',
};

export { BIT_SAMPLE_BASE, BIT_SAMPLE_EDITED, BIT_SAMPLE_NAMES };
