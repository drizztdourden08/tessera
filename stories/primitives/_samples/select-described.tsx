/* @layer stories @kind component */
import { useState } from 'react';
import { Box, Select, Text } from '../../../src/primitives';
import { ValueReadout } from '../../_template/ValueReadout';

const PRESETS = [
  { value: 'original', label: 'Original', description: 'Items, shops, ponds and upgrades are shuffled, and dungeon items stay in their own dungeon.' },
  { value: 'first', label: 'First time', description: 'A gentle seed: shops and ponds as in the original game, every hint on, and five crystals are enough.' },
  { value: 'keys', label: 'Keys anywhere', description: 'Keys, maps and compasses can lie anywhere in the world.' },
  { value: 'chaos', label: 'Chaos', description: 'Everything that can move does: keys lie anywhere, upgrades come in any order, and even the flute spot changes.' },
  { value: 'generous', label: 'Generous', description: 'Something good under every bush.' },
];

const DescribedOptions = () => {
  const [preset, setPreset] = useState('original');
  const shared = { options: PRESETS, value: preset, onChange: setPreset };
  return (
    <ValueReadout value={preset}>
      <Select {...shared} aria-label="Preset" />
      <Box className="picker-narrow">
        <Select {...shared} inline defaultOpen aria-label="Preset in a narrow list" />
      </Box>
      <Text className="story-label">Wide list: the description sits beside the name. Narrow list: it goes under the name.</Text>
    </ValueReadout>
  );
};

export { DescribedOptions };
